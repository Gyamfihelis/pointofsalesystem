import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminDashboard from './admin/AdminDashboard';
import UserManagement from './admin/UserManagement';
import AuditLog from './admin/AuditLog';
import SystemSettings from './admin/SystemSettings';
import DatabaseMgmt from './admin/DatabaseMgmt';
// Reuse some manager sub-pages if relevant (Inventory, Customers)
import Inventory from './manager/Inventory';
import Customers from './manager/Customers';
import styles from './AdminPage.module.css';

const ADMIN_NAV = [
  { section: 'OVERVIEW', items: [
    { id: 'dashboard', label: 'Dashboard', icon: '▦', badge: null },
  ]},
  { section: 'BUSINESS', items: [
    { id: 'inventory', label: 'Inventory', icon: '📦', badge: 3 },
    { id: 'customers', label: 'Customers', icon: '🛡️', badge: null },
  ]},
  { section: 'ADMINISTRATION', items: [
    { id: 'users', label: 'User Management', icon: '👥', badge: null },
    { id: 'audit', label: 'Audit Log', icon: '🔍', badge: 12 },
    { id: 'settings', label: 'System Settings', icon: '⚙️', badge: null },
    { id: 'database', label: 'Database', icon: '🗄️', badge: null },
  ]},
];

const ADMIN_PAGE_MAP = {
  dashboard: AdminDashboard,
  inventory: Inventory,
  customers: Customers,
  users: UserManagement,
  audit: AuditLog,
  settings: SystemSettings,
  database: DatabaseMgmt,
};

export default function AdminPage() {
  const [activePage, setActivePage] = useState('dashboard');
  const navigate = useNavigate();

  const PageComponent = ADMIN_PAGE_MAP[activePage] || AdminDashboard;

  const today = new Date();
  const dateStr = today.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className={styles.layout}>
      {/* ── Admin Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <span className={styles.brandIcon}>⚡</span>
            <span className={styles.brandName}>SwiftPOS</span>
            <span className={styles.adminBadge}>ADMIN</span>
          </div>
          <p className={styles.brandSub}>CONTROL PANEL</p>
        </div>

        <nav className={styles.nav}>
          {ADMIN_NAV.map((group) => (
            <div key={group.section} className={styles.navGroup}>
              <p className={styles.navSection}>{group.section}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  id={`admin-nav-${item.id}`}
                  className={`${styles.navItem} ${activePage === item.id ? styles.navActive : ''}`}
                  onClick={() => setActivePage(item.id)}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span className={styles.navLabel}>{item.label}</span>
                  {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>A</div>
            <div className={styles.userInfo}>
              <p className={styles.userName}>Admin User</p>
              <p className={styles.userRole}>SYSTEM ADMINISTRATOR</p>
            </div>
          </div>
          <button
            id="admin-sign-out-btn"
            className={styles.signOutBtn}
            onClick={() => navigate('/')}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Admin Main ── */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}>
            <h1 className={styles.pageTitle}>Dashboard</h1>
            <span className={styles.bcSep}>SwiftPOS › Overview</span>
          </div>
          
          <div className={styles.topbarRight}>
            <div className={styles.statusChip}>
              <span className={styles.clockTime}>{dateStr}</span>
              <div className={styles.onlineStatus}>
                <span className={styles.statusDot}></span>
                <span>System Online</span>
              </div>
            </div>
            
            <div className={styles.navShortcuts}>
              <button className={styles.cashierBtn} onClick={() => navigate('/cashier')}>
                🛒 Cashier
              </button>
              <button className={styles.managerBtn} onClick={() => navigate('/manager')}>
                📊 Manager
              </button>
            </div>
          </div>
        </header>

        <div className={styles.content}>
          <PageComponent />
        </div>
      </div>
    </div>
  );
}
