import { useState, useMemo } from 'react';
import { INVENTORY_ITEMS } from '../../data/mockData';
import styles from './SubPage.module.css';

const STATUS = (stock, reorderAt) =>
  stock === 0 ? 'out' : stock <= reorderAt ? 'low' : 'ok';

const STATUS_LABEL = { out: 'Out of Stock', low: 'Low Stock', ok: 'In Stock' };
const STATUS_COLOR = { out: '#ef4444', low: '#f97316', ok: '#22c55e' };

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => INVENTORY_ITEMS.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());
    const status = STATUS(item.stock, item.reorderAt);
    const matchFilter = filter === 'all' || filter === status;
    return matchSearch && matchFilter;
  }), [search, filter]);

  const counts = useMemo(() => ({
    out: INVENTORY_ITEMS.filter(i => STATUS(i.stock, i.reorderAt) === 'out').length,
    low: INVENTORY_ITEMS.filter(i => STATUS(i.stock, i.reorderAt) === 'low').length,
    ok:  INVENTORY_ITEMS.filter(i => STATUS(i.stock, i.reorderAt) === 'ok').length,
  }), []);

  return (
    <div className={styles.page}>
      {/* Summary cards */}
      <div className={styles.summaryRow}>
        {[
          { label: 'Total SKUs', value: INVENTORY_ITEMS.length, color: 'var(--accent-gold)', icon: '📦' },
          { label: 'In Stock', value: counts.ok, color: '#22c55e', icon: '✅' },
          { label: 'Low Stock', value: counts.low, color: '#f97316', icon: '⚠️' },
          { label: 'Out of Stock', value: counts.out, color: '#ef4444', icon: '🚨' },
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
          <input
            id="inventory-search"
            type="text"
            placeholder="Search by name or SKU..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filterRow}>
          {['all','ok','low','out'].map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : STATUS_LABEL[f]}
            </button>
          ))}
        </div>
        <button id="add-product-btn" className={styles.addBtn}>+ Add Product</button>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Cost</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => {
              const st = STATUS(item.stock, item.reorderAt);
              return (
                <tr key={item.id} className={styles.tableRow}>
                  <td>
                    <div className={styles.productCell}>
                      <span className={styles.productEmoji}>{item.emoji}</span>
                      <span className={styles.productName}>{item.name}</span>
                    </div>
                  </td>
                  <td><span className={styles.sku}>{item.sku}</span></td>
                  <td><span className={styles.category}>{item.category}</span></td>
                  <td className={styles.mono}>GH¢{item.cost.toFixed(2)}</td>
                  <td className={`${styles.mono} ${styles.priceCol}`}>GH¢{item.price.toFixed(2)}</td>
                  <td>
                    <div className={styles.stockCell}>
                      <span className={styles.stockNum} style={{ color: STATUS_COLOR[st] }}>{item.stock}</span>
                      <div className={styles.stockBar}>
                        <div className={styles.stockBarFill}
                          style={{ width: `${Math.min(100, (item.stock / 50) * 100)}%`, background: STATUS_COLOR[st] }} />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.statusBadge} style={{
                      background: `${STATUS_COLOR[st]}18`,
                      color: STATUS_COLOR[st],
                      borderColor: `${STATUS_COLOR[st]}40`
                    }}>
                      {STATUS_LABEL[st]}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.editBtn} title="Edit">✏️</button>
                      <button className={styles.reorderBtn} title="Reorder">📋</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>No results found</div>
        )}
      </div>
    </div>
  );
}
