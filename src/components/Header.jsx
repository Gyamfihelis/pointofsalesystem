import { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header({ cashierName, onEndShift, onManagerClick, onSignOut }) {
  const [time, setTime] = useState(new Date());
  const [shiftActive, setShiftActive] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (n) => String(n).padStart(2, '0');
  const timeStr = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>⚡</span>
        <span className={styles.brandName}>SwiftPOS</span>
      </div>

      <div className={styles.center}>
        <div className={styles.clock}>
          <span className={styles.clockIcon}>🕐</span>
          <span className={styles.clockTime}>{timeStr}</span>
        </div>
        <div className={`${styles.shiftBadge} ${shiftActive ? styles.active : styles.inactive}`}>
          <span className={styles.shiftDot} />
          {shiftActive ? 'Shift Active' : 'Shift Ended'}
        </div>
      </div>

      <div className={styles.right}>
        {onManagerClick && (
          <button
            id="manager-portal-btn"
            className={styles.managerBtn}
            onClick={onManagerClick}
          >
            🛡️ Manager
          </button>
        )}
        <div className={styles.cashierInfo}>
          <div className={styles.cashierAvatar}>
            {cashierName?.charAt(0) ?? 'C'}
          </div>
          <div className={styles.cashierDetails}>
            <span className={styles.cashierName}>{cashierName}</span>
            <span className={styles.cashierRole}>Cashier</span>
          </div>
        </div>
        {onSignOut && (
          <button
            id="header-sign-out-btn"
            className={styles.signOutBtn}
            onClick={onSignOut}
          >
            🚪 Sign Out
          </button>
        )}
        <button
          id="end-shift-btn"
          className={styles.endShiftBtn}
          onClick={onEndShift}
        >
          End Shift
        </button>
      </div>
    </header>
  );
}
