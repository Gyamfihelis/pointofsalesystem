import styles from './ProductCard.module.css';

export default function ProductCard({ product, onAdd, inCart }) {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div
      id={`product-${product.id}`}
      className={`${styles.card} ${isOutOfStock ? styles.outOfStock : ''} ${inCart ? styles.inCart : ''}`}
      onClick={() => !isOutOfStock && onAdd(product)}
      role="button"
      tabIndex={isOutOfStock ? -1 : 0}
      onKeyDown={(e) => e.key === 'Enter' && !isOutOfStock && onAdd(product)}
    >
      {inCart && !isOutOfStock && (
        <div className={styles.inCartBadge}>
          <span>+</span>
        </div>
      )}

      <div className={styles.emoji}>{product.emoji}</div>

      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={`${styles.price} ${isOutOfStock ? styles.priceDim : ''}`}>
          GH¢{product.price.toFixed(2)}
        </p>

        <div className={styles.stockRow}>
          {isOutOfStock ? (
            <span className={styles.stockOut}>✕ Out of stock</span>
          ) : isLowStock ? (
            <span className={styles.stockLow}>⚠ Only {product.stock} left</span>
          ) : (
            <span className={styles.stockOk}>Stock: {product.stock}</span>
          )}
        </div>
      </div>
    </div>
  );
}
