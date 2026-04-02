import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import OrderPanel from '../components/OrderPanel';
import { PRODUCTS, CATEGORIES } from '../data/products';
import styles from './CashierPage.module.css';

let orderCounter = 1;
const newOrderNumber = () => `ORD-${String(orderCounter++).padStart(3, '0')}`;

export default function CashierPage() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [orderNumber, setOrderNumber] = useState(newOrderNumber);
  const [customerName, setCustomerName] = useState('');
  const navigate = useNavigate();

  const filtered = useMemo(() => PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }), [search, activeCategory]);

  const cartIds = useMemo(() => new Set(cart.map((i) => i.id)), [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) setCart((prev) => prev.filter((i) => i.id !== id));
    else setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => {
    setCart([]);
    setOrderNumber(newOrderNumber());
    setCustomerName('');
  };

  return (
    <div className={styles.layout}>
      <Header
        cashierName="Cashier One"
        onEndShift={() => alert('Shift ended!')}
        onManagerClick={() => navigate('/manager')}
        onSignOut={() => navigate('/')}
      />

      <div className={styles.body}>
        <main className={styles.main}>
          <div className={styles.toolbar}>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                id="product-search"
                type="text"
                placeholder="Search products or scan barcode..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              {search && (
                <button className={styles.clearSearch} onClick={() => setSearch('')}>✕</button>
              )}
            </div>
            <button
              id="add-customer-btn"
              className={styles.customerBtn}
              onClick={() => {
                const name = prompt('Enter customer name:');
                if (name) setCustomerName(name);
              }}
            >
              <span>👤</span>
              <span>{customerName || 'Add Customer'}</span>
            </button>
          </div>

          <div className={styles.categories}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                id={`cat-${cat.id}`}
                className={`${styles.catPill} ${activeCategory === cat.id ? styles.catActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filtered.length > 0 ? (
              filtered.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} inCart={cartIds.has(p.id)} />
              ))
            ) : (
              <div className={styles.noResults}>
                <span>🔍</span>
                <p>No products found</p>
                <button onClick={() => { setSearch(''); setActiveCategory('all'); }}>Clear filters</button>
              </div>
            )}
          </div>
        </main>

        <OrderPanel
          items={cart}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onClear={clearCart}
          orderNumber={orderNumber}
        />
      </div>
    </div>
  );
}
