import { useState } from 'react';
import { AUDIT_LOG } from '../../data/adminData';
import styles from './AdminSubPage.module.css';

export default function AuditLog() {
  const [search, setSearch] = useState('');
  const filtered = AUDIT_LOG.filter(l => l.user.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Search logs..." value={search} onChange={e=>setSearch(e.target.value)} className={styles.searchInput} />
        </div>
        <button className={styles.exportBtn}>⬇ Export Log</button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Status</th>
              <th>Action</th>
              <th>User</th>
              <th>Detail</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(l => (
              <tr key={l.id} className={styles.tableRow}>
                <td className={styles.mono}>#{l.id}</td>
                <td>
                  <span className={`${styles.auditBadge} ${styles[`audit_${l.level}`]}`}>
                    {l.level.toUpperCase()}
                  </span>
                </td>
                <td><span className={styles.actionName}>{l.action}</span></td>
                <td><span className={styles.userName}>{l.user}</span></td>
                <td><span className={styles.actionDetail}>{l.detail}</span></td>
                <td className={styles.mono}>{l.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
