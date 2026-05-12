export const mockDatasets = {
  customers: [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", status: "Active" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", status: "Inactive" },
  ],
  products: [
    { id: 101, name: "Coffee Beans (1kg)", category: "Groceries", stock: 45, reorder_point: 10 },
    { id: 102, name: "Eco-Friendly Soap", category: "Bath", stock: 12, reorder_point: 15 },
  ],
  predictions: [
    { id: 501, customer: "Alice Johnson", product: "Coffee Beans", date: "2026-04-20", confidence: "92%" },
    { id: 502, customer: "Bob Smith", product: "Eco-Friendly Soap", date: "2026-04-18", confidence: "85%" },
  ],
};

export const mockCollections = {
  reorder_tracker: [
    { id: 1, customer_id: 1, action: "Email Sent", status: "Pending", timestamp: "2026-04-14 10:00 AM" },
  ],
  customer_profile_ext: [
    { customer_id: 1, risk_score: 12, is_subscriber: true },
  ]
};