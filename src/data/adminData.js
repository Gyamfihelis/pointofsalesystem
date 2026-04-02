import { WEEKLY_SALES, RECENT_TRANSACTIONS, SALES_BY_CATEGORY } from './mockData';

// ── Admin Stats ────────────────────────────────────────────────────────────
export const ADMIN_STATS = {
  totalRevenue: 77.58,
  revenueChange: 12.4,
  totalTransactions: 8,
  activeUsers: 3,
  productsListed: 15,
  lowStock: 2,
  outOfStock: 1,
};

// ── System Health ──────────────────────────────────────────────────────────
export const SYSTEM_HEALTH = [
  { id: 'db', label: 'Database', status: 'connected', icon: '🗄️', detail: 'PostgreSQL 15.2', statusColor: '#22c55e' },
  { id: 'server', label: 'Apache Server', status: 'running', icon: '🔧', detail: 'v2.4.57 · 99.9% uptime', statusColor: '#22c55e' },
  { id: 'disk', label: 'Disk Usage', status: '24% (2.4GB)', icon: '💾', detail: 'of 10GB total', statusColor: '#f5c842', isBar: true, pct: 24 },
  { id: 'ssl', label: 'SSL Certificate', status: 'valid', icon: '🔒', detail: 'Expires Dec 2026', statusColor: '#22c55e' },
  { id: 'backup', label: 'Last Backup', status: 'success', icon: '📦', detail: 'Today at 02:00 AM', statusColor: '#22c55e' },
  { id: 'api', label: 'Payment API', status: 'connected', icon: '🔗', detail: 'Paystack · Latency 42ms', statusColor: '#22c55e' },
];

// ── Activity Feed ──────────────────────────────────────────────────────────
export const ACTIVITY_FEED = [
  { id: 1, type: 'auth', msg: 'Store Manager logged in', time: '13:00', color: '#3b82f6' },
  { id: 2, type: 'sale', msg: 'Sale TXN-0000005 completed', time: '12:20', color: '#22c55e' },
  { id: 3, type: 'system', msg: 'Database backup completed', time: '12:10', color: '#a855f7' },
  { id: 4, type: 'warning', msg: 'Product "Energy Drink" out of stock', time: '12:00', color: '#f97316' },
  { id: 5, type: 'sale', msg: 'Sale TXN-0000004 completed', time: '11:45', color: '#22c55e' },
  { id: 6, type: 'auth', msg: 'Admin User logged in', time: '11:30', color: '#3b82f6' },
  { id: 7, type: 'system', msg: 'System settings updated', time: '10:55', color: '#a855f7' },
  { id: 8, type: 'warning', msg: 'Chocolate Bar low stock (6 left)', time: '09:40', color: '#f97316' },
];

// ── Users ──────────────────────────────────────────────────────────────────
export const USERS = [
  { id: 1, name: 'Admin User', email: 'admin@swiftpos.gh', role: 'Admin', status: 'active', lastLogin: '2026-04-02 13:00', perms: ['all'], avatar: 'A', color: '#a855f7', created: '2023-01-01' },
  { id: 2, name: 'Store Manager', email: 'manager@swiftpos.gh', role: 'Manager', status: 'active', lastLogin: '2026-04-02 08:15', perms: ['reports','inventory','staff','products','customers'], avatar: 'M', color: '#22c55e', created: '2023-01-15' },
  { id: 3, name: 'Cashier One', email: 'cashier1@swiftpos.gh', role: 'Cashier', status: 'active', lastLogin: '2026-04-02 07:50', perms: ['pos','customers'], avatar: 'C', color: '#3b82f6', created: '2023-06-10' },
  { id: 4, name: 'Kofi Mensah', email: 'kofi@swiftpos.gh', role: 'Cashier', status: 'inactive', lastLogin: '2026-03-30 17:45', perms: ['pos'], avatar: 'K', color: '#f97316', created: '2024-08-01' },
  { id: 5, name: 'Ama Asante', email: 'ama@swiftpos.gh', role: 'Cashier', status: 'active', lastLogin: '2026-04-01 22:05', perms: ['pos','customers'], avatar: 'A', color: '#ec4899', created: '2025-01-05' },
  { id: 6, name: 'Audit Bot', email: 'bot@swiftpos.gh', role: 'System', status: 'active', lastLogin: '2026-04-02 14:30', perms: ['logs'], avatar: '⚙', color: '#64748b', created: '2023-01-01' },
];

// ── Audit Log ──────────────────────────────────────────────────────────────
export const AUDIT_LOG = [
  { id: 1, user: 'Admin User', action: 'LOGIN', detail: 'Logged in from 192.168.1.10', level: 'info', time: '2026-04-02 13:00:12' },
  { id: 2, user: 'Cashier One', action: 'SALE', detail: 'Completed TXN-0000008 · GH¢5.83', level: 'success', time: '2026-04-02 12:45:33' },
  { id: 3, user: 'System', action: 'BACKUP', detail: 'Automatic backup completed · Size: 2.4GB', level: 'success', time: '2026-04-02 12:10:00' },
  { id: 4, user: 'Cashier One', action: 'VOID', detail: 'Voided transaction TXN-0000003', level: 'warning', time: '2026-04-02 11:55:20' },
  { id: 5, user: 'Store Manager', action: 'STOCK_UPDATE', detail: 'Updated Bottled Water stock: 5 → 3', level: 'warning', time: '2026-04-02 11:40:09' },
  { id: 6, user: 'Admin User', action: 'USER_CREATE', detail: 'Created user: Ama Asante (Cashier)', level: 'info', time: '2026-04-02 10:30:44' },
  { id: 7, user: 'System', action: 'LOW_STOCK', detail: 'Energy Drink 250ml reached 0 units', level: 'error', time: '2026-04-02 10:05:17' },
  { id: 8, user: 'Admin User', action: 'SETTINGS', detail: 'Tax rate updated: 8% → 10%', level: 'info', time: '2026-04-02 09:50:31' },
  { id: 9, user: 'Store Manager', action: 'LOGIN', detail: 'Logged in from 192.168.1.14', level: 'info', time: '2026-04-02 08:15:07' },
  { id: 10, user: 'Cashier One', action: 'LOGIN', detail: 'Logged in from 192.168.1.22', level: 'info', time: '2026-04-02 07:50:55' },
  { id: 11, user: 'Admin User', action: 'PRODUCT_DELETE', detail: 'Deleted product: Old Item SKU-099', level: 'warning', time: '2026-04-01 17:20:14' },
  { id: 12, user: 'System', action: 'CERT_CHECK', detail: 'SSL certificate valid · 236 days remaining', level: 'success', time: '2026-04-01 00:00:02' },
];

// ── System Settings ────────────────────────────────────────────────────────
export const SETTINGS_CONFIG = {
  store: {
    name: 'SwiftPOS Store',
    address: '14 Independence Ave, Accra, Ghana',
    phone: '+233 30 222 3456',
    email: 'store@swiftpos.gh',
    currency: 'GHS (GH¢)',
    timezone: 'Africa/Accra (GMT+0)',
  },
  tax: {
    enabled: true,
    rate: 10,
    inclusive: false,
    label: 'VAT',
  },
  receipt: {
    printAutomatically: true,
    showLogo: true,
    footerText: 'Thank you for shopping with us!',
    paperSize: '80mm',
  },
  notifications: {
    lowStockAlert: true,
    lowStockThreshold: 5,
    dailyReport: true,
    emailAlerts: true,
  },
  security: {
    sessionTimeout: 30,
    requirePinForVoid: true,
    maxLoginAttempts: 5,
    twoFactor: false,
  },
};

// ── Database Info ──────────────────────────────────────────────────────────
export const DB_TABLES = [
  { name: 'transactions', rows: 8, sizeKB: 124, lastUpdated: '2 minutes ago' },
  { name: 'products', rows: 24, sizeKB: 48, lastUpdated: '1 hour ago' },
  { name: 'customers', rows: 6, sizeKB: 20, lastUpdated: '3 hours ago' },
  { name: 'staff', rows: 5, sizeKB: 16, lastUpdated: '5 hours ago' },
  { name: 'audit_logs', rows: 1420, sizeKB: 890, lastUpdated: '2 minutes ago' },
  { name: 'categories', rows: 7, sizeKB: 8, lastUpdated: '2 days ago' },
  { name: 'settings', rows: 1, sizeKB: 4, lastUpdated: '5 hours ago' },
  { name: 'backups', rows: 30, sizeKB: 210, lastUpdated: '2 hours ago' },
];

export const DB_STATS = {
  totalSize: '2.4 GB',
  tables: 8,
  version: 'PostgreSQL 15.2',
  uptime: '14 days, 3 hrs',
  connections: 4,
  maxConnections: 100,
};

export { WEEKLY_SALES, RECENT_TRANSACTIONS, SALES_BY_CATEGORY };
