import { useState } from 'react';
import { STAFF_MEMBERS } from '../../data/mockData';
import styles from './SubPage.module.css';

const SHIFT_COLORS = { Morning: '#f5c842', Evening: '#3b82f6', Night: '#a855f7' };
const ROLE_COLORS = { Manager: '#22c55e', Cashier: '#3b82f6', Admin: '#a855f7' };

export default function Staff() {
  const [search, setSearch] = useState('');
  const filtered = STAFF_MEMBERS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      {/* Summary */}
      <div className={styles.summaryRow}>
        {[
          { label: 'Total Staff', value: STAFF_MEMBERS.length, color: 'var(--accent-gold)', icon: '👥' },
          { label: 'On Shift', value: STAFF_MEMBERS.filter(s => s.status === 'active').length, color: '#22c55e', icon: '✅' },
          { label: 'Off Duty', value: STAFF_MEMBERS.filter(s => s.status === 'off').length, color: 'var(--text-muted)', icon: '🌙' },
          { label: "Today's Sales", value: `GH¢${STAFF_MEMBERS.reduce((s,m)=>s+m.revenueToday,0)}`, color: '#f97316', icon: '💰' },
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
          <input id="staff-search" type="text" placeholder="Search staff..."
            value={search} onChange={e => setSearch(e.target.value)}
            className={styles.searchInput} />
        </div>
        <button id="add-staff-btn" className={styles.addBtn}>+ Add Staff</button>
      </div>

      {/* Cards grid */}
      <div className={styles.staffGrid}>
        {filtered.map(s => (
          <div key={s.id} className={`${styles.staffCard} ${s.status === 'off' ? styles.staffOff : ''}`}>
            <div className={styles.staffCardTop}>
              <div className={styles.staffAvatar} style={{ background: s.color }}>
                {s.avatar}
              </div>
              <div className={styles.staffStatus}>
                <span className={`${styles.statusDot} ${s.status === 'active' ? styles.dotActive : styles.dotOff}`} />
                <span className={styles.statusText}>{s.status === 'active' ? 'Active' : 'Off Duty'}</span>
              </div>
            </div>
            <h3 className={styles.staffName}>{s.name}</h3>
            <span className={styles.staffRoleBadge} style={{ color: ROLE_COLORS[s.role], borderColor: `${ROLE_COLORS[s.role]}40`, background: `${ROLE_COLORS[s.role]}12` }}>
              {s.role}
            </span>
            <div className={styles.staffMeta}>
              <p>📧 {s.email}</p>
              <p>📞 {s.phone}</p>
              <p>🕐 <span style={{ color: SHIFT_COLORS[s.shift] }}>{s.shift} Shift</span></p>
              <p>📅 Joined: {s.joined}</p>
            </div>
            <div className={styles.staffStats}>
              <div className={styles.staffStat}>
                <p className={styles.staffStatVal}>{s.txnsToday}</p>
                <p className={styles.staffStatLabel}>Txns Today</p>
              </div>
              <div className={styles.staffStatDivider} />
              <div className={styles.staffStat}>
                <p className={styles.staffStatVal} style={{ color: 'var(--accent-gold)' }}>GH¢{s.revenueToday}</p>
                <p className={styles.staffStatLabel}>Revenue</p>
              </div>
            </div>
            <div className={styles.staffActions}>
              <button className={styles.staffActionBtn}>✏️ Edit</button>
              <button className={styles.staffActionBtn}>📊 Report</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
