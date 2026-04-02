import { STATS, WEEKLY_SALES, RECENT_TRANSACTIONS, SALES_BY_CATEGORY, CASHIER_PERFORMANCE, ALERTS } from '../../data/mockData';
import styles from './Dashboard.module.css';

// ── Small stat card ──────────────────────────────────────────────────────────
function StatCard({ label, value, sub, subColor, icon }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statHeader}>
        <p className={styles.statLabel}>{label}</p>
        <span className={styles.statIcon}>{icon}</span>
      </div>
      <p className={styles.statValue}>{value}</p>
      <p className={styles.statSub} style={{ color: subColor }}>{sub}</p>
    </div>
  );
}

// ── SVG Bar Chart ─────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const W = 520, H = 160, PADDING = { top: 10, right: 10, bottom: 28, left: 38 };
  const innerW = W - PADDING.left - PADDING.right;
  const innerH = H - PADDING.top - PADDING.bottom;
  const max = Math.max(...data.map(d => d.amount));
  const barW = (innerW / data.length) * 0.55;
  const gap = innerW / data.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={styles.chart} preserveAspectRatio="none">
      {/* Y-axis gridlines */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const y = PADDING.top + innerH - t * innerH;
        return (
          <g key={t}>
            <line x1={PADDING.left} x2={W - PADDING.right} y1={y} y2={y}
              stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <text x={PADDING.left - 6} y={y + 4} textAnchor="end"
              fill="rgba(255,255,255,0.25)" fontSize="10">
              {Math.round(max * t)}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {data.map((d, i) => {
        const x = PADDING.left + i * gap + (gap - barW) / 2;
        const barH = (d.amount / max) * innerH;
        const y = PADDING.top + innerH - barH;
        const isToday = i === data.length - 1;
        return (
          <g key={d.day}>
            <rect
              x={x} y={y} width={barW} height={barH}
              rx="5" ry="5"
              fill={isToday ? 'url(#goldGrad)' : 'rgba(124,92,252,0.35)'}
              className={styles.bar}
            />
            <text x={x + barW / 2} y={H - 8} textAnchor="middle"
              fill={isToday ? '#f5c842' : 'rgba(255,255,255,0.35)'} fontSize="11"
              fontWeight={isToday ? '700' : '400'}>
              {d.day}
            </text>
            {isToday && (
              <text x={x + barW / 2} y={y - 6} textAnchor="middle"
                fill="#f5c842" fontSize="11" fontWeight="700">
                GH¢{d.amount}
              </text>
            )}
          </g>
        );
      })}

      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5c842" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ── Payment icon ─────────────────────────────────────────────────────────────
const PM_ICONS = { card: '💳', mobile: '📱', cash: '💵' };
const PM_COLORS = { card: '#3b82f6', mobile: '#a855f7', cash: '#22c55e' };

export default function Dashboard() {
  return (
    <div className={styles.page}>
      {/* ── Stat cards ── */}
      <div className={styles.statsRow}>
        <StatCard
          label="TODAY'S REVENUE"
          value={`GH¢${STATS.todayRevenue.toFixed(2)}`}
          sub={`↑ ${STATS.revenueChange}% vs yesterday`}
          subColor="var(--accent-green)"
          icon="💰"
        />
        <StatCard
          label="TRANSACTIONS"
          value={STATS.transactions}
          sub={`${STATS.transactions} today`}
          subColor="var(--text-muted)"
          icon="🧾"
        />
        <StatCard
          label="AVG. SALE VALUE"
          value={`GH¢${STATS.avgSaleValue.toFixed(2)}`}
          sub="Per transaction"
          subColor="var(--text-muted)"
          icon="📈"
        />
        <StatCard
          label="LOW STOCK ITEMS"
          value={STATS.lowStockItems}
          sub={`${STATS.lowCount} low · ${STATS.outCount} out`}
          subColor="var(--accent-orange)"
          icon="⚠️"
        />
      </div>

      {/* ── Row 2: Chart + Recent txns ── */}
      <div className={styles.row2}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Weekly Sales Trend</h2>
            <span className={styles.cardMeta}>Last 7 days</span>
          </div>
          <BarChart data={WEEKLY_SALES} />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Recent Transactions</h2>
            <span className={styles.cardMeta}>Today</span>
          </div>
          <div className={styles.txnList}>
            {RECENT_TRANSACTIONS.map((t) => (
              <div key={t.id} className={styles.txnRow}>
                <div className={styles.txnPmDot} style={{ background: PM_COLORS[t.method] }}>
                  {PM_ICONS[t.method]}
                </div>
                <div className={styles.txnInfo}>
                  <p className={styles.txnId}>{t.id}</p>
                  <p className={styles.txnMeta}>{t.cashier} · {t.time}</p>
                </div>
                <span className={styles.txnAmt}>GH¢{t.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 3: Category + Performance + Alerts ── */}
      <div className={styles.row3}>
        {/* Sales by Category */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Sales by Category</h2>
          </div>
          <div className={styles.catList}>
            {SALES_BY_CATEGORY.map((c) => (
              <div key={c.name} className={styles.catRow}>
                <span className={styles.catName}>{c.name}</span>
                <div className={styles.catBar}>
                  <div className={styles.catBarFill} style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
                <span className={styles.catAmt}>GH¢{c.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cashier Performance */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Cashier Performance</h2>
            <span className={styles.cardMeta}>Today</span>
          </div>
          <div className={styles.perfList}>
            {CASHIER_PERFORMANCE.map((c) => (
              <div key={c.name} className={styles.perfRow}>
                <div className={styles.perfAvatar} style={{ background: c.color }}>
                  {c.name.charAt(0)}
                </div>
                <div className={styles.perfInfo}>
                  <p className={styles.perfName}>{c.name}</p>
                  <p className={styles.perfRole}>{c.txns} txns</p>
                </div>
                <div className={styles.perfRevenue}>
                  <span className={styles.perfAmt}>GH¢{c.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Alerts</h2>
            <span className={styles.alertCount}>{ALERTS.length}</span>
          </div>
          <div className={styles.alertList}>
            {ALERTS.map((a) => (
              <div key={a.id} className={`${styles.alertItem} ${styles[`alert_${a.type}`]}`}>
                <div className={styles.alertDot} />
                <div>
                  <p className={styles.alertTitle}>{a.title}</p>
                  <p className={styles.alertDesc}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
