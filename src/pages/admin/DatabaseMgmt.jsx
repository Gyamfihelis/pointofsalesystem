import { DB_TABLES, DB_STATS } from '../../data/adminData';
import styles from './AdminSubPage.module.css';

export default function DatabaseMgmt() {
  return (
    <div className={styles.page}>
      {/* DB stats row */}
      <div className={styles.statsRow}>
        {[
          { label: 'Total Size', val: DB_STATS.totalSize, icon: '💾', color: '#f5c842' },
          { label: 'Tables', val: DB_STATS.tables, icon: '🗄️', color: '#3b82f6' },
          { label: 'Uptime', val: DB_STATS.uptime, icon: '📈', color: '#22c55e' },
          { label: 'Active Connections', val: `${DB_STATS.connections}/${DB_STATS.maxConnections}`, icon: '🔗', color: '#a855f7' },
        ].map(s => (
          <div key={s.label} className={styles.summaryCard}>
            <span className={styles.summaryIcon}>{s.icon}</span>
            <div>
              <p className={styles.summaryValue} style={{ color: s.color }}>{s.val}</p>
              <p className={styles.summaryLabel}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.row2}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
             <h3 className={styles.cardTitle}>Managed Database Tables</h3>
             <span className={styles.cardMeta}>{DB_STATS.version}</span>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Table Name</th>
                <th>Rows</th>
                <th>Disk Size</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {DB_TABLES.map(t => (
                <tr key={t.name} className={styles.tableRow}>
                  <td><span className={styles.tableName}>{t.name}</span></td>
                  <td className={styles.mono}>{t.rows.toLocaleString()}</td>
                  <td className={styles.mono}>{t.sizeKB} KB</td>
                  <td><span className={styles.muted}>{t.lastUpdated}</span></td>
                  <td>
                    <div className={styles.actions}>
                       <button className={styles.actionBtn} title="Browse">👁️</button>
                       <button className={styles.actionBtn} title="Optimize">⚡</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.card}>
           <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Advanced Database Tools</h3>
           </div>
           <div className={styles.toolList}>
              <div className={styles.toolItem}>
                 <div className={styles.toolIcon}>📦</div>
                 <div className={styles.toolInfo}>
                    <p className={styles.toolName}>Full Backup</p>
                    <p className={styles.toolDesc}>Compress and export a binary database backup.</p>
                 </div>
                 <button className={styles.runBtn}>Run</button>
              </div>
              <div className={styles.toolItem}>
                 <div className={styles.toolIcon}>🧹</div>
                 <div className={styles.toolInfo}>
                    <p className={styles.toolName}>VACUUM ANALYZE</p>
                    <p className={styles.toolDesc}>Clear deleted data and optimize query indexes.</p>
                 </div>
                 <button className={styles.runBtn}>Run</button>
              </div>
              <div className={styles.toolItem}>
                 <div className={styles.toolIcon}>📜</div>
                 <div className={styles.toolInfo}>
                    <p className={styles.toolName}>SQL Query Console</p>
                    <p className={styles.toolDesc}>Execute raw SQL scripts directly on the server.</p>
                 </div>
                 <button className={styles.runBtn}>Open</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
