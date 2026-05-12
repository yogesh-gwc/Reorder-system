import React, { useEffect, useState } from 'react';
import { fetchCustomers } from '../services/domoApi';

const Customers = () => {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState([]);

  useEffect(() => { 
    fetchCustomers(50)
      .then(data => {
        setCustomers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Customers: Fetch Error:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Customer Management</h1>
        <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
          Domo Live Data
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-500">Fetching customers from Domo...</p>
          </div>
        ) : customers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {Object.keys(customers[0]).map((key) => (
                    <th key={key} className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {customers.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    {Object.values(item).map((val, i) => (
                      <td key={i} className="px-6 py-4 text-sm text-gray-600">
                        {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-gray-500">
            No customers found in the mapped dataset.
            <p className="text-sm mt-2">Check console logs for details.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Customers;
