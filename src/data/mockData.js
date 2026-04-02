// ── Stats ──────────────────────────────────────────────────────────────────
export const STATS = {
  todayRevenue: 77.58,
  revenueChange: 6.7,
  transactions: 8,
  avgSaleValue: 9.70,
  lowStockItems: 3,
  lowCount: 2,
  outCount: 1,
};

// ── Weekly Sales ───────────────────────────────────────────────────────────
export const WEEKLY_SALES = [
  { day: 'Mon', amount: 42.3 },
  { day: 'Tue', amount: 58.1 },
  { day: 'Wed', amount: 51.6 },
  { day: 'Thu', amount: 63.4 },
  { day: 'Fri', amount: 70.2 },
  { day: 'Sat', amount: 55.8 },
  { day: 'Sun', amount: 77.58 },
];

// ── Recent Transactions ────────────────────────────────────────────────────
export const RECENT_TRANSACTIONS = [
  { id: 'TXN-0000008', cashier: 'Cashier One', time: '03:15 PM', amount: 5.83, method: 'card' },
  { id: 'TXN-0000007', cashier: 'Admin User', time: '02:30 PM', amount: 6.15, method: 'mobile' },
  { id: 'TXN-0000006', cashier: 'Cashier One', time: '01:05 PM', amount: 4.07, method: 'cash' },
  { id: 'TXN-0000005', cashier: 'Cashier One', time: '12:20 PM', amount: 24.75, method: 'card' },
  { id: 'TXN-0000004', cashier: 'Store Manager', time: '11:45 AM', amount: 4.49, method: 'mobile' },
  { id: 'TXN-0000003', cashier: 'Cashier One', time: '10:30 AM', amount: 12.60, method: 'cash' },
  { id: 'TXN-0000002', cashier: 'Admin User', time: '09:15 AM', amount: 8.90, method: 'card' },
  { id: 'TXN-0000001', cashier: 'Store Manager', time: '08:05 AM', amount: 10.79, method: 'cash' },
];

// ── Sales by Category ──────────────────────────────────────────────────────
export const SALES_BY_CATEGORY = [
  { name: 'Beverages', amount: 148, color: '#3b82f6', pct: 85 },
  { name: 'Snacks',    amount: 95,  color: '#f5c842', pct: 55 },
  { name: 'Electronics', amount: 83, color: '#a855f7', pct: 48 },
  { name: 'Dairy',    amount: 64,  color: '#22c55e', pct: 37 },
  { name: 'Clothing', amount: 52,  color: '#f97316', pct: 30 },
  { name: 'Food',     amount: 38,  color: '#ec4899', pct: 22 },
];

// ── Cashier Performance ────────────────────────────────────────────────────
export const CASHIER_PERFORMANCE = [
  { name: 'Store',   role: 'Manager', txns: 8,  revenue: 97,  color: '#22c55e' },
  { name: 'Cashier', role: 'Cashier', txns: 24, revenue: 216, color: '#3b82f6' },
  { name: 'Admin',   role: 'Admin',   txns: 5,  revenue: 63,  color: '#a855f7' },
];

// ── Alerts ─────────────────────────────────────────────────────────────────
export const ALERTS = [
  { id: 1, type: 'error', title: '1 product out of stock', desc: 'Needs immediate restocking' },
  { id: 2, type: 'warning', title: '2 products low stock', desc: 'Restock soon' },
  { id: 3, type: 'info', title: 'End of day report ready', desc: 'View sales summary' },
];

// ── Inventory ──────────────────────────────────────────────────────────────
export const INVENTORY_ITEMS = [
  { id: 1, sku: 'BEV-001', name: 'Coca-Cola 500ml', category: 'Beverages', cost: 0.90, price: 1.50, stock: 48, reorderAt: 10, emoji: '🥤' },
  { id: 2, sku: 'SNK-001', name: 'Lays Chips Original', category: 'Snacks', cost: 1.20, price: 2.00, stock: 30, reorderAt: 8, emoji: '🍟' },
  { id: 3, sku: 'DAI-001', name: 'Whole Milk 1L', category: 'Dairy', cost: 0.75, price: 1.20, stock: 20, reorderAt: 5, emoji: '🥛' },
  { id: 4, sku: 'BEV-002', name: 'Orange Juice 1L', category: 'Beverages', cost: 1.50, price: 2.50, stock: 15, reorderAt: 5, emoji: '🍊' },
  { id: 5, sku: 'SNK-002', name: 'Chocolate Bar', category: 'Snacks', cost: 1.00, price: 1.80, stock: 6, reorderAt: 10, emoji: '🍫' },
  { id: 6, sku: 'BEV-003', name: 'Bottled Water 500ml', category: 'Beverages', cost: 0.40, price: 0.80, stock: 3, reorderAt: 20, emoji: '💧' },
  { id: 7, sku: 'DAI-002', name: 'Greek Yogurt 200g', category: 'Dairy', cost: 1.10, price: 1.90, stock: 12, reorderAt: 5, emoji: '🫙' },
  { id: 8, sku: 'BEV-004', name: 'Energy Drink 250ml', category: 'Beverages', cost: 1.80, price: 3.00, stock: 0, reorderAt: 10, emoji: '⚡' },
  { id: 9, sku: 'SNK-003', name: 'Granola Bar', category: 'Snacks', cost: 0.75, price: 1.30, stock: 22, reorderAt: 8, emoji: '🌾' },
  { id: 10, sku: 'DAI-003', name: 'Cheddar Cheese 250g', category: 'Dairy', cost: 2.10, price: 3.50, stock: 10, reorderAt: 5, emoji: '🧀' },
  { id: 11, sku: 'ELC-001', name: 'USB-C Cable 1m', category: 'Electronics', cost: 3.50, price: 8.99, stock: 14, reorderAt: 5, emoji: '🔌' },
  { id: 12, sku: 'CLO-001', name: 'Plain T-Shirt (M)', category: 'Clothing', cost: 5.00, price: 12.00, stock: 25, reorderAt: 5, emoji: '👕' },
  { id: 13, sku: 'ELC-002', name: 'Notebook A5', category: 'Electronics', cost: 1.50, price: 3.25, stock: 40, reorderAt: 10, emoji: '📓' },
  { id: 14, sku: 'ELC-003', name: 'AA Batteries x4', category: 'Electronics', cost: 2.00, price: 4.50, stock: 33, reorderAt: 8, emoji: '🔋' },
];

// ── Staff ──────────────────────────────────────────────────────────────────
export const STAFF_MEMBERS = [
  { id: 1, name: 'Store Manager', role: 'Manager', email: 'manager@swiftpos.gh', phone: '+233 20 111 2222', shift: 'Morning', status: 'active', joined: '2023-01-15', txnsToday: 8, revenueToday: 97, avatar: 'M', color: '#22c55e' },
  { id: 2, name: 'Cashier One', role: 'Cashier', email: 'cashier1@swiftpos.gh', phone: '+233 24 333 4444', shift: 'Morning', status: 'active', joined: '2023-06-10', txnsToday: 24, revenueToday: 216, avatar: 'C', color: '#3b82f6' },
  { id: 3, name: 'Admin User', role: 'Admin', email: 'admin@swiftpos.gh', phone: '+233 27 555 6666', shift: 'Evening', status: 'active', joined: '2024-02-20', txnsToday: 5, revenueToday: 63, avatar: 'A', color: '#a855f7' },
  { id: 4, name: 'Kofi Mensah', role: 'Cashier', email: 'kofi@swiftpos.gh', phone: '+233 55 777 8888', shift: 'Evening', status: 'off', joined: '2024-08-01', txnsToday: 0, revenueToday: 0, avatar: 'K', color: '#f97316' },
  { id: 5, name: 'Ama Asante', role: 'Cashier', email: 'ama@swiftpos.gh', phone: '+233 26 999 0000', shift: 'Night', status: 'off', joined: '2025-01-05', txnsToday: 0, revenueToday: 0, avatar: 'A', color: '#ec4899' },
];

// ── Customers ──────────────────────────────────────────────────────────────
export const CUSTOMERS = [
  { id: 1, name: 'Kwame Boateng', email: 'kwame@email.com', phone: '+233 20 123 4567', totalSpend: 287.40, visits: 24, lastVisit: '2026-04-02', loyaltyPts: 287, tier: 'Gold' },
  { id: 2, name: 'Abena Osei', email: 'abena@email.com', phone: '+233 24 234 5678', totalSpend: 142.80, visits: 11, lastVisit: '2026-04-01', loyaltyPts: 142, tier: 'Silver' },
  { id: 3, name: 'Fiifi Amponsah', email: 'fiifi@email.com', phone: '+233 27 345 6789', totalSpend: 89.60, visits: 7, lastVisit: '2026-03-28', loyaltyPts: 89, tier: 'Bronze' },
  { id: 4, name: 'Maame Serwaa', email: 'maame@email.com', phone: '+233 55 456 7890', totalSpend: 412.10, visits: 38, lastVisit: '2026-04-02', loyaltyPts: 412, tier: 'Platinum' },
  { id: 5, name: 'Yaw Darko', email: 'yaw@email.com', phone: '+233 26 567 8901', totalSpend: 54.20, visits: 4, lastVisit: '2026-03-15', loyaltyPts: 54, tier: 'Bronze' },
  { id: 6, name: 'Akosua Barimah', email: 'akosua@email.com', phone: '+233 20 678 9012', totalSpend: 198.90, visits: 17, lastVisit: '2026-03-30', loyaltyPts: 198, tier: 'Silver' },
];

// ── Monthly Sales (for reports) ────────────────────────────────────────────
export const MONTHLY_SALES = [
  { month: 'Oct', revenue: 1820 },
  { month: 'Nov', revenue: 2140 },
  { month: 'Dec', revenue: 3280 },
  { month: 'Jan', revenue: 1960 },
  { month: 'Feb', revenue: 2340 },
  { month: 'Mar', revenue: 2710 },
  { month: 'Apr', revenue: 810 },
];
