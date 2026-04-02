import { useState } from 'react';
import { MONTHLY_SALES, RECENT_TRANSACTIONS, SALES_BY_CATEGORY } from '../../data/mockData';
import styles from './SalesReports.module.css';

function LineChart({ data }) {
  const W = 600, H = 180;
  const PAD = { top: 16, right: 16, bottom: 32, left: 44 };
  const iW = W - PAD.left - PAD.right;
  const iH = H - PAD.top - PAD.bottom;
  const max = Math.max(...data.map(d => d.revenue));
  const pts = data.map((d, i) => ({
    x: PAD.left + (i / (data.length - 1)) * iW,
    y: PAD.top + iH - (d.revenue / max) * iH,
    ...d
  }));
  const polyline = pts.map(p => `${p.x},${p.y}`).join(' ');
  const area = `M${pts[0].x},${PAD.top + iH} ` + pts.map(p => `L${p.x},${p.y}`).join(' ') + ` L${pts[pts.length - 1].x},${PAD.top + iH} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={styles.chart} preserveAspectRatio="none">
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5c842" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f5c842" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid */}
      {[0, 0.25, 0.5, 0.75, 1].map(t => (
        <g key={t}>
          <line x1={PAD.left} x2={W - PAD.right}
            y1={PAD.top + iH - t * iH} y2={PAD.top + iH - t * iH}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <text x={PAD.left - 6} y={PAD.top + iH - t * iH + 4}
            textAnchor="end" fill="rgba(255,255,255,0.25)" fontSize="10">
            {Math.round(max * t)}
          </text>
        </g>
      ))}
      {/* Area fill */}
      <path d={area} fill="url(#lineGrad)" />
      {/* Line */}
      <polyline points={polyline} fill="none" stroke="#f5c842" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* Dots */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#f5c842" stroke="var(--bg-surface)" strokeWidth="2" />
          <text x={p.x} y={H - 8} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10">{p.month}</text>
        </g>
      ))}
    </svg>
  );
}

const RANGE_OPTIONS = ['Today', 'This Week', 'This Month', 'Last 30 Days', 'Custom'];

export default function SalesReports() {
  const [range, setRange] = useState('This Month');

  const totalRevenue = RECENT_TRANSACTIONS.reduce((s, t) => s + t.amount, 0);
  const avgTxn = totalRevenue / RECENT_TRANSACTIONS.length;

  return (
    <div className={styles.page}>
      {/* Range pills */}
      <div className={styles.rangeRow}>
        {RANGE_OPTIONS.map(r => (
          <button key={r}
            className={`${styles.rangeBtn} ${range === r ? styles.rangeActive : ''}`}
            onClick={() => setRange(r)}>
            {r}
          </button>
        ))}
        <button id="export-report-btn" className={styles.exportBtn}>⬇ Export CSV</button>
      </div>

      {/* KPI row */}
      <div className={styles.kpiRow}>
        {[
          { label: 'Total Revenue', val: `GH¢${totalRevenue.toFixed(2)}`, icon: '💰', color: 'var(--accent-gold)' },
          { label: 'Transactions', val: RECENT_TRANSACTIONS.length, icon: '🧾', color: '#3b82f6' },
          { label: 'Avg. Transaction', val: `GH¢${avgTxn.toFixed(2)}`, icon: '📊', color: '#22c55e' },
          { label: 'Top Category', val: 'Beverages', icon: '🥤', color: '#a855f7' },
          { label: 'Top Cashier', val: 'Cashier One', icon: '👤', color: '#f97316' },
        ].map(k => (
          <div key={k.label} className={styles.kpiCard}>
            <span className={styles.kpiIcon}>{k.icon}</span>
            <div>
              <p className={styles.kpiVal} style={{ color: k.color }}>{k.val}</p>
              <p className={styles.kpiLabel}>{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Revenue Trend</h2>
          <span className={styles.cardMeta}>Monthly</span>
        </div>
        <LineChart data={MONTHLY_SALES} />
      </div>

      {/* Bottom: breakdown table + category bars */}
      <div className={styles.row2}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Transaction Breakdown</h2>
          </div>
          <table className={styles.txnTable}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cashier</th>
                <th>Time</th>
                <th>Method</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_TRANSACTIONS.map(t => (
                <tr key={t.id} className={styles.txnRow}>
                  <td className={styles.txnId}>{t.id}</td>
                  <td>{t.cashier}</td>
                  <td className={styles.muted}>{t.time}</td>
                  <td>
                    <span className={`${styles.methodBadge} ${styles[`method_${t.method}`]}`}>
                      {t.method === 'card' ? '💳' : t.method === 'mobile' ? '📱' : '💵'} {t.method}
                    </span>
                  </td>
                  <td className={styles.amount}>GH¢{t.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Revenue by Category</h2>
          </div>
          <div className={styles.catList}>
            {SALES_BY_CATEGORY.map(c => (
              <div key={c.name} className={styles.catRow}>
                <div className={styles.catInfo}>
                  <span className={styles.catName}>{c.name}</span>
                  <span className={styles.catPct}>{c.pct}%</span>
                </div>
                <div className={styles.catBar}>
                  <div className={styles.catFill} style={{ width: `${c.pct}%`, background: c.color }}/>
                </div>
                <span className={styles.catAmt}>GH¢{c.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
