import { useState } from 'react';
import { INVENTORY_ITEMS } from '../../data/mockData';
import styles from './SubPage.module.css';

const CATEGORIES = ['All', 'Beverages', 'Snacks', 'Dairy', 'Electronics', 'Clothing', 'Food'];

export default function Products() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const filtered = INVENTORY_ITEMS.filter(p =>
    (cat === 'All' || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const margin = (p) => (((p.price - p.cost) / p.price) * 100).toFixed(0);

  return (
    <div className={styles.page}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input id="products-search" type="text" placeholder="Search products..."
            value={search} onChange={e => setSearch(e.target.value)}
            className={styles.searchInput} />
        </div>
        <div className={styles.filterRow}>
          {CATEGORIES.map(c => (
            <button key={c}
              className={`${styles.filterBtn} ${cat === c ? styles.filterActive : ''}`}
              onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <button id="new-product-btn" className={styles.addBtn}
          onClick={() => setShowForm(!showForm)}>
          + New Product
        </button>
      </div>

      {/* Quick add form */}
      {showForm && (
        <div className={styles.formCard}>
          <h3 className={styles.formTitle}>Add New Product</h3>
          <div className={styles.formGrid}>
            {['Product Name', 'SKU', 'Category', 'Cost Price (GH¢)', 'Selling Price (GH¢)', 'Initial Stock'].map(f => (
              <div key={f} className={styles.formField}>
                <label className={styles.formLabel}>{f}</label>
                <input type="text" className={styles.formInput} placeholder={`Enter ${f.toLowerCase()}`} />
              </div>
            ))}
          </div>
          <div className={styles.formActions}>
            <button className={styles.saveBtn}>Save Product</button>
            <button className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Product grid */}
      <div className={styles.productGrid}>
        {filtered.map(p => (
          <div key={p.id} className={styles.prodCard}>
            <div className={styles.prodCardTop}>
              <span className={styles.prodEmoji}>{p.emoji}</span>
              <div className={styles.prodCardMenu}>
                <button className={styles.menuDot} title="Edit">✏️</button>
                <button className={styles.menuDot} title="Delete">🗑️</button>
              </div>
            </div>
            <h3 className={styles.prodName}>{p.name}</h3>
            <span className={styles.prodSku}>{p.sku}</span>
            <div className={styles.prodPricing}>
              <div className={styles.prodPrice}>
                <span className={styles.priceLabel}>Cost</span>
                <span className={styles.priceVal}>GH¢{p.cost.toFixed(2)}</span>
              </div>
              <div className={styles.prodPrice}>
                <span className={styles.priceLabel}>Price</span>
                <span className={styles.priceValGold}>GH¢{p.price.toFixed(2)}</span>
              </div>
              <div className={styles.prodPrice}>
                <span className={styles.priceLabel}>Margin</span>
                <span className={styles.priceMargin}>{margin(p)}%</span>
              </div>
            </div>
            <div className={styles.prodFooter}>
              <span className={styles.prodCatBadge}>{p.category}</span>
              <span className={styles.prodStock}>Stock: {p.stock}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
