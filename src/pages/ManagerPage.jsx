import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from './manager/Dashboard';
import Inventory from './manager/Inventory';
import SalesReports from './manager/SalesReports';
import Staff from './manager/Staff';
import Products from './manager/Products';
import Customers from './manager/Customers';
import styles from './ManagerPage.module.css';

const NAV = [
  { section: 'OVERVIEW', items: [
    { id: 'dashboard', label: 'Dashboard', icon: '▦', badge: null },
  ]},
  { section: 'OPERATIONS', items: [
    { id: 'inventory', label: 'Inventory', icon: '📦', badge: 3 },
    { id: 'reports', label: 'Sales Reports', icon: '📊', badge: null },
    { id: 'staff', label: 'Staff', icon: '👥', badge: null },
  ]},
  { section: 'SETTINGS', items: [
    { id: 'products', label: 'Products', icon: '🏷️', badge: null },
    { id: 'customers', label: 'Customers', icon: '🛡️', badge: null },
  ]},
];

const PAGE_MAP = {
  dashboard: Dashboard,
  inventory: Inventory,
  reports: SalesReports,
  staff: Staff,
  products: Products,
  customers: Customers,
};

export default function ManagerPage() {
  const [activePage, setActivePage] = useState('dashboard');
  const navigate = useNavigate();

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className={styles.layout}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <span className={styles.brandIcon}>⚡</span>
            <span className={styles.brandName}>SwiftPOS</span>
          </div>
          <p className={styles.brandSub}>MANAGER PORTAL</p>
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          {NAV.map((group) => (
            <div key={group.section} className={styles.navGroup}>
              <p className={styles.navSection}>{group.section}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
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

        {/* User profile */}
        <div className={styles.sidebarFooter}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>M</div>
            <div className={styles.userInfo}>
              <p className={styles.userName}>Store Manager</p>
              <p className={styles.userRole}>Manager</p>
            </div>
          </div>
          <button
            id="sign-out-btn"
            className={styles.signOutBtn}
            onClick={() => navigate('/')}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className={styles.main}>
        {/* Top bar */}
        <header className={styles.topbar}>
          <h1 className={styles.pageTitle}>
            {NAV.flatMap(g => g.items).find(i => i.id === activePage)?.label ?? 'Dashboard'}
          </h1>
          <div className={styles.topbarRight}>
            <div className={styles.dateChip}>
              <span>📅</span>
              <span>{dateStr}</span>
            </div>
            <button
              id="open-cashier-btn"
              className={styles.cashierBtn}
              onClick={() => navigate('/')}
            >
              <span>⚡</span>
              Open Cashier
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className={styles.content}>
          <PageComponent />
        </div>
      </div>
    </div>
  );
}
