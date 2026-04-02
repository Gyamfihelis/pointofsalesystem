import { useState } from 'react';
import { CUSTOMERS } from '../../data/mockData';
import styles from './SubPage.module.css';

const TIER_COLORS = { Platinum: '#e2e8f0', Gold: '#f5c842', Silver: '#94a3b8', Bronze: '#f97316' };
const TIER_BG    = { Platinum: 'rgba(226,232,240,0.1)', Gold: 'rgba(245,200,66,0.1)', Silver: 'rgba(148,163,184,0.1)', Bronze: 'rgba(249,115,22,0.1)' };

export default function Customers() {
  const [search, setSearch] = useState('');
  const [tier, setTier] = useState('All');

  const filtered = CUSTOMERS.filter(c =>
    (tier === 'All' || c.tier === tier) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) ||
     c.email.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = CUSTOMERS.reduce((s, c) => s + c.totalSpend, 0);

  return (
    <div className={styles.page}>
      {/* Summary */}
      <div className={styles.summaryRow}>
        {[
          { label: 'Total Customers', value: CUSTOMERS.length, color: 'var(--accent-gold)', icon: '👥' },
          { label: 'Total Revenue', value: `GH¢${totalRevenue.toFixed(0)}`, color: '#22c55e', icon: '💰' },
          { label: 'Avg. Spend', value: `GH¢${(totalRevenue / CUSTOMERS.length).toFixed(0)}`, color: '#3b82f6', icon: '📊' },
          { label: 'Loyalty Members', value: CUSTOMERS.length, color: '#f97316', icon: '⭐' },
        ].map(c => (
          <div key={c.label} className={styles.summaryCard}>
            <span className={styles.summaryIcon}>{c.icon}</span>
            <div>
              <p className={styles.summaryValue} style={{ color: c.color }}>{c.value}</p>
              <p className={styles.summaryLabel}>{c.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input id="customer-search" type="text" placeholder="Search customers..."
            value={search} onChange={e => setSearch(e.target.value)}
            className={styles.searchInput} />
        </div>
        <div className={styles.filterRow}>
          {['All', 'Platinum', 'Gold', 'Silver', 'Bronze'].map(t => (
            <button key={t}
              className={`${styles.filterBtn} ${tier === t ? styles.filterActive : ''}`}
              onClick={() => setTier(t)}
              style={tier === t && t !== 'All' ? { color: TIER_COLORS[t], borderColor: `${TIER_COLORS[t]}60`, background: TIER_BG[t] } : {}}>
              {t}
            </button>
          ))}
        </div>
        <button id="add-customer-btn" className={styles.addBtn}>+ Add Customer</button>
      </div>

      {/* Customer table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Visits</th>
              <th>Total Spend</th>
              <th>Loyalty Pts</th>
              <th>Tier</th>
              <th>Last Visit</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} className={styles.tableRow}>
                <td>
                  <div className={styles.customerCell}>
                    <div className={styles.custAvatar} style={{ background: TIER_COLORS[c.tier] }}>
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className={styles.custName}>{c.name}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <div className={styles.contactCell}>
                    <p>{c.email}</p>
                    <p className={styles.muted}>{c.phone}</p>
                  </div>
                </td>
                <td className={styles.mono}>{c.visits}</td>
                <td className={`${styles.mono} ${styles.priceCol}`}>GH¢{c.totalSpend.toFixed(2)}</td>
                <td className={styles.mono}>{c.loyaltyPts} pts</td>
                <td>
                  <span className={styles.tierBadge} style={{ color: TIER_COLORS[c.tier], background: TIER_BG[c.tier], borderColor: `${TIER_COLORS[c.tier]}40` }}>
                    {c.tier}
                  </span>
                </td>
                <td className={styles.muted}>{c.lastVisit}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.editBtn} title="View">👁️</button>
                    <button className={styles.reorderBtn} title="Edit">✏️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
