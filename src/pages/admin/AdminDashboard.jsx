import { ADMIN_STATS, WEEKLY_SALES, RECENT_TRANSACTIONS, SALES_BY_CATEGORY, SYSTEM_HEALTH, ACTIVITY_FEED } from '../../data/adminData';
import styles from './AdminDashboard.module.css';

// ── Admin Stat Card ──────────────────────────────────────────────────────────
function AdminStat({ label, value, subText, subColor, icon }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statInfo}>
        <p className={styles.statLabel}>{label}</p>
        <p className={styles.statValue}>{value}</p>
        <p className={styles.statSub} style={{ color: subColor }}>{subText}</p>
      </div>
      <span className={styles.statIcon}>{icon}</span>
    </div>
  );
}

// ── SVG Bar Chart ─────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const W = 500, H = 140, P = { top: 10, right: 10, bottom: 25, left: 35 };
  const max = Math.max(...data.map(d => d.amount));
  const innerW = W - P.left - P.right;
  const innerH = H - P.top - P.bottom;
  const gap = innerW / data.length;
  const barW = gap * 0.5;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={styles.chart} preserveAspectRatio="none">
      {/* Grid */}
      {[0, 0.5, 1].map(t => (
        <g key={t}>
          <line x1={P.left} x2={W - P.right} y1={P.top + innerH - t * innerH} y2={P.top + innerH - t * innerH}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <text x={P.left - 6} y={P.top + innerH - t * innerH + 4} textAnchor="end"
            fill="rgba(255,255,255,0.2)" fontSize="10">{Math.round(max * t)}</text>
        </g>
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        const x = P.left + i * gap + (gap - barW) / 2;
        const bH = (d.amount / max) * innerH;
        const y = P.top + innerH - bH;
        const isToday = i === data.length - 1;
        return (
          <g key={d.day}>
            <rect x={x} y={y} width={barW} height={bH} rx="4"
              fill={isToday ? '#f5c842' : 'rgba(124, 92, 252, 0.3)'} />
            <text x={x + barW/2} y={H - 5} textAnchor="middle"
              fill="rgba(255,255,255,0.4)" fontSize="11">{d.day}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function AdminDashboard() {
  return (
    <div className={styles.page}>
      {/* ── Stat row ── */}
      <div className={styles.statsRow}>
        <AdminStat
          label="TOTAL REVENUE (ALL TIME)"
          value={`GH¢${ADMIN_STATS.totalRevenue.toFixed(2)}`}
          subText={`↑ ${ADMIN_STATS.revenueChange}% vs last week`}
          subColor="var(--accent-green)"
          icon="💰"
        />
        <AdminStat
          label="TOTAL TRANSACTIONS"
          value={ADMIN_STATS.totalTransactions}
          subText={`${ADMIN_STATS.totalTransactions} transactions today`}
          subColor="var(--text-disabled)"
          icon="🧾"
        />
        <AdminStat
          label="ACTIVE USERS"
          value={ADMIN_STATS.activeUsers}
          subText="Staff accounts"
          subColor="var(--text-disabled)"
          icon="👥"
        />
        <AdminStat
          label="PRODUCTS LISTED"
          value={ADMIN_STATS.productsListed}
          subText={`${ADMIN_STATS.lowStock} low · ${ADMIN_STATS.outOfStock} out of stock`}
          subColor="var(--accent-orange)"
          icon="📦"
        />
      </div>

      <div className={styles.row2}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Revenue — Last 7 Days</h2>
            <span className={styles.cardMeta}>Daily breakdown</span>
          </div>
          <BarChart data={WEEKLY_SALES} />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Recent Transactions</h2>
          </div>
          <div className={styles.txnList}>
            {RECENT_TRANSACTIONS.slice(0, 5).map((t) => (
              <div key={t.id} className={styles.txnRow}>
                <div className={styles.txnIconWrap}>
                   {t.method === 'card' ? '💳' : t.method === 'mobile' ? '📱' : '💵'}
                </div>
                <div className={styles.txnItems}>
                  <p className={styles.txnId}>{t.id}</p>
                  <p className={styles.txnMeta}>{t.cashier} · {t.time.replace(' PM','')}</p>
                </div>
                <span className={styles.txnAmt}>GH¢{t.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.row3}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Sales by Category</h2>
          </div>
          <div className={styles.catList}>
            {SALES_BY_CATEGORY.map((c) => (
              <div key={c.name} className={styles.catRow}>
                <span className={styles.catLabel}>{c.name}</span>
                <div className={styles.catBar}>
                  <div className={styles.catFill} style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
                <span className={styles.catVal}>GH¢{c.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>System Health</h2>
          </div>
          <div className={styles.healthList}>
            {SYSTEM_HEALTH.slice(0, 4).map((h) => (
              <div key={h.id} className={styles.healthRow}>
                <span className={styles.healthIcon}>{h.icon}</span>
                <div className={styles.healthInfo}>
                  <p className={styles.healthLabel}>{h.label}</p>
                </div>
                {h.isBar ? (
                  <div className={styles.healthBarWrap}>
                    <p className={styles.healthStatus} style={{ color: h.statusColor }}>{h.status}</p>
                    <div className={styles.healthMiniBar}>
                      <div className={styles.healthMiniFill} style={{ width: `${h.pct}%`, background: h.statusColor }} />
                    </div>
                  </div>
                ) : (
                  <span className={styles.healthStatus} style={{ color: h.statusColor }}>
                    {h.status.charAt(0).toUpperCase() + h.status.slice(1)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Activity Feed</h2>
            <span className={styles.cardMeta}>Last 5 events</span>
          </div>
          <div className={styles.feedList}>
            {ACTIVITY_FEED.slice(0, 5).map((a) => (
              <div key={a.id} className={styles.feedItem}>
                <div className={styles.feedDot} style={{ background: a.color }} />
                <p className={styles.feedMsg}>{a.msg}</p>
                <span className={styles.feedTime}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
