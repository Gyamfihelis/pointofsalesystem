import { useState } from 'react';
import { USERS } from '../../data/adminData';
import styles from './AdminSubPage.module.css';

export default function UserManagement() {
  const [search, setSearch] = useState('');
  const filtered = USERS.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Search accounts..." value={search} onChange={e=>setSearch(e.target.value)} className={styles.searchInput} />
        </div>
        <button className={styles.addBtn}>+ New Account</button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Permissions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} className={styles.tableRow}>
                <td>
                  <div className={styles.userCell}>
                    <div className={styles.userAvatar} style={{ background: u.color }}>{u.avatar}</div>
                    <div className={styles.userInfo}>
                      <p className={styles.userName}>{u.name}</p>
                      <p className={styles.userEmail}>{u.email}</p>
                    </div>
                  </div>
                </td>
                <td><span className={styles.roleBadge}>{u.role}</span></td>
                <td>
                  <span className={`${styles.statusBadge} ${u.status === 'active' ? styles.active : styles.inactive}`}>
                    {u.status}
                  </span>
                </td>
                <td className={styles.mono}>{u.lastLogin}</td>
                <td>
                  <div className={styles.permsList}>
                    {u.perms.map(p => <span key={p} className={styles.permChip}>{p}</span>)}
                  </div>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn}>✏️</button>
                    <button className={styles.actionBtn}>🔒</button>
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
