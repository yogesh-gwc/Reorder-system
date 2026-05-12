import domo from "ryuu.js"
import { mockDatasets } from "./mockData";

// Generic fetcher for Domo Data API
const fetchData = async (alias, queryParams = {}) => {
  if (window.location.hostname === 'localhost' && window.location.port === '3000') {
    console.log(`[Local Mock] Fetching from Domo: ${alias}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        if (alias === 'predictions') resolve(mockDatasets.predictions || []);
        else if (alias === 'products') resolve(mockDatasets.products || []);
        else if (alias === 'customers') resolve(mockDatasets.customers || []);
        else if (alias === 'notifications') {
          resolve([
             { status: 'sent' }, { status: 'clicked' }, { status: 'purchased' }, { status: 'purchased' }
          ]);
        }
        else resolve([]);
      }, 500);
    });
  }

  try {
    const queryString = Object.entries(queryParams)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&');

    const url = `/data/v1/${alias}${queryString ? `?${queryString}` : ''}`;

    console.log(`Fetching from Domo: ${url}`);
    const data = await domo.get(url);
    return data;
  } catch (error) {
    console.error(`Error fetching data for ${alias}:`, error);
    throw error;
  }
};

/**
 * Fetch all products
 */
export const fetchProducts = (limit = 100) => {
  return fetchData('products', { limit });
};

/**
 * Fetch all customers
 */
export const fetchCustomers = (limit = 100) => {
  return fetchData('customers', { limit });
};

/**
 * Fetch reorder predictions from AI dataset
 */
export const fetchPredictions = (limit = 100) => {
  return fetchData('predictions', { limit });
};

/**
 * Fetch notification logs (AppDB / Dataset mapping)
 */
export const fetchNotifications = (limit = 100) => {
  return fetchData('notifications', { limit });
};

/**
 * Aggregated sales summary
 */
export const fetchSalesSummary = () => {
  return fetchData('purchaseEvents', {
    sum: 'amount',
    groupby: 'productId'
  });
};

/**
 * Complex query for Dashboard KPIs
 */
export const fetchDashboardKPIs = async () => {
  try {
    const notifications = await fetchNotifications(1000);
    const total = notifications.length;
    const sent = notifications.filter(n => n.status !== 'pending').length;
    const purchased = notifications.filter(n => n.status === 'purchased').length;
    const clicked = notifications.filter(n => n.status === 'clicked').length;
    
    return {
      totalReminders: total,
      sentReminders: sent,
      purchasedCount: purchased,
      clickedCount: clicked,
      conversionRate: sent > 0 ? ((purchased / sent) * 100).toFixed(1) : 0,
      clickRate: sent > 0 ? ((clicked / sent) * 100).toFixed(1) : 0
    };
  } catch (err) {
    console.error("Error calculating KPIs:", err);
    return null;
  }
};
