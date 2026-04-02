import { useState } from 'react';
import { PaymentService } from '../services/paymentService';
import styles from './OrderPanel.module.css';

const TAX_RATE = 0.10;

const PAYMENT_METHODS = [
  { id: 'cash', label: 'Cash', icon: '💵' },
  { id: 'mobile', label: 'Mobile Money', icon: '📱' },
  { id: 'card', label: 'Card', icon: '💳' },
  { id: 'split', label: 'Split', icon: '✂️' },
];

export default function OrderPanel({ items, onUpdateQty, onRemove, onClear, orderNumber, customerEmail }) {
  const [discount, setDiscount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [checkoutState, setCheckoutState] = useState('idle'); // idle | processing | success

  const itemCount = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = Math.min(subtotal, (parseFloat(discount) || 0) / 100 * subtotal);
  const taxable = subtotal - discountAmt;
  const tax = taxable * TAX_RATE;
  const total = taxable + tax;

  const finalizeOrder = () => {
    setCheckoutState('success');
    setTimeout(() => {
      onClear();
      setDiscount('');
      setCheckoutState('idle');
    }, 1800);
  };

  const handleCharge = () => {
    if (items.length === 0) return;
    setCheckoutState('processing');

    if (paymentMethod === 'card' || paymentMethod === 'mobile') {
      // Use real payment API
      PaymentService.initializePaystack(
        total,
        customerEmail || 'customer@swiftpos.gh',
        (response) => {
          console.log('Payment Success:', response);
          finalizeOrder();
        },
        () => {
          setCheckoutState('idle');
          console.log('Payment Cancelled');
        }
      );
    } else {
      // Simulated Cash logic
      setTimeout(() => {
        finalizeOrder();
      }, 1200);
    }
  };

  return (
    <aside className={styles.panel}>
      {/* Header */}
      <div className={styles.panelHeader}>
        <div>
          <h2 className={styles.panelTitle}>Current Order</h2>
          <p className={styles.panelMeta}>
            {itemCount} item{itemCount !== 1 ? 's' : ''} · GH¢{subtotal.toFixed(2)}
          </p>
        </div>
        <span className={styles.orderNum}>{orderNumber}</span>
      </div>

      {/* Items */}
      <div className={styles.itemsList}>
        {items.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🛒</div>
            <p>No items added yet</p>
            <span>Click a product to add it to the order</span>
          </div>
        ) : (
          items.map((item) => (
            <OrderItem
              key={item.id}
              item={item}
              onInc={() => onUpdateQty(item.id, item.qty + 1)}
              onDec={() => onUpdateQty(item.id, item.qty - 1)}
              onRemove={() => onRemove(item.id)}
            />
          ))
        )}
      </div>

      {/* Totals */}
      <div className={styles.totalsSection}>
        <div className={styles.totalRow}>
          <span>Subtotal</span>
          <span>GH¢{subtotal.toFixed(2)}</span>
        </div>
        {discountAmt > 0 && (
          <div className={`${styles.totalRow} ${styles.discountRow}`}>
            <span>Discount ({discount}%)</span>
            <span>-GH¢{discountAmt.toFixed(2)}</span>
          </div>
        )}
        <div className={styles.totalRow}>
          <span>Tax (10%)</span>
          <span>GH¢{tax.toFixed(2)}</span>
        </div>
        <div className={styles.grandTotal}>
          <span>TOTAL</span>
          <span className={styles.grandAmount}>GH¢{total.toFixed(2)}</span>
        </div>

        {/* Discount input */}
        <div className={styles.discountBox}>
          <label className={styles.discountLabel}>Discount</label>
          <div className={styles.discountRow2}>
            <input
              id="discount-input"
              type="number"
              min="0"
              max="100"
              placeholder="0"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className={styles.discountInput}
            />
            <span className={styles.discountPercent}>%</span>
            <button
              id="apply-discount-btn"
              className={styles.applyBtn}
              onClick={() => {/* already reactive */ }}
            >
              Apply
            </button>
          </div>
        </div>

        {/* Payment methods */}
        <div className={styles.paymentSection}>
          <p className={styles.paymentLabel}>PAYMENT METHOD</p>
          <div className={styles.paymentGrid}>
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                id={`pm-${m.id}`}
                className={`${styles.pmBtn} ${paymentMethod === m.id ? styles.pmActive : ''}`}
                onClick={() => setPaymentMethod(m.id)}
              >
                <span>{m.icon}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Charge & Void */}
        <div className={styles.actionRow}>
          <button
            id="charge-btn"
            className={`${styles.chargeBtn} ${checkoutState === 'success' ? styles.chargeSuccess : ''} ${checkoutState === 'processing' ? styles.chargeProcessing : ''}`}
            onClick={handleCharge}
            disabled={items.length === 0 || checkoutState !== 'idle'}
          >
            {checkoutState === 'processing' && <span className={styles.spinner} />}
            {checkoutState === 'success' ? '✓ Payment Complete!' : checkoutState === 'processing' ? 'Processing…' : `Charge GH¢${total.toFixed(2)}`}
          </button>
          <button
            id="void-btn"
            className={styles.voidBtn}
            onClick={onClear}
            disabled={items.length === 0}
          >
            🗑 Void
          </button>
        </div>
      </div>
    </aside>
  );
}

function OrderItem({ item, onInc, onDec, onRemove }) {
  return (
    <div className={styles.orderItem}>
      <div className={styles.itemEmoji}>{item.emoji}</div>
      <div className={styles.itemDetails}>
        <p className={styles.itemName}>{item.name}</p>
        <p className={styles.itemUnit}>GH¢{item.price.toFixed(2)} each</p>
      </div>
      <div className={styles.itemControls}>
        <button className={styles.removeBtn} onClick={onRemove} title="Remove">✕</button>
        <button className={styles.qtyBtn} onClick={onDec}>−</button>
        <span className={styles.qtyValue}>{item.qty}</span>
        <button className={styles.qtyBtn} onClick={onInc}>+</button>
        <span className={styles.itemTotal}>GH¢{(item.price * item.qty).toFixed(2)}</span>
      </div>
    </div>
  );
}
