import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersDB } from '../data/usersDb'; // Use simulated DB
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulated login verification
    setTimeout(() => {
      const user = UsersDB.authenticate(username, password);
      setIsLoading(false);

      if (user) {
        // Redirection based on user role
        if (user.role === 'admin') navigate('/admin');
        else if (user.role === 'manager') navigate('/manager');
        else navigate('/cashier');
      } else {
        setError('Invalid username or password');
      }
    }, 800);
  };

  const ROLES = [
    { id: 'admin', label: 'Admin', icon: '👑' },
    { id: 'manager', label: 'Manager', icon: '🏬' },
    { id: 'cashier', label: 'Cashier', icon: '💳' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <span className={styles.brandIcon}>⚡</span>
            <h1 className={styles.brandName}>SwiftPOS</h1>
          </div>
          <p className={styles.brandTagline}>Sign in to continue</p>
        </div>

        {/* Role Tabs */}
        <div className={styles.roleTabs}>
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              className={`${styles.roleTab} ${activeRole === role.id ? styles.roleActive : ''}`}
              onClick={() => setActiveRole(role.id)}
            >
              <span className={styles.roleIcon}>{role.icon}</span>
              <span className={styles.roleLabel}>{role.label}</span>
            </button>
          ))}
        </div>

        {/* Login Form */}
        <form className={styles.form} onSubmit={handleLogin}>
          {error && <div className={styles.errorBanner}>⚠️ {error}</div>}
          <div className={styles.inputGroup}>
            <label className={styles.label}>USERNAME</label>
            <input
              id="username-input"
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>PASSWORD</label>
            <input
              id="password-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className={`${styles.loginBtn} ${isLoading ? styles.loading : ''}`}
            disabled={isLoading}
          >
            {isLoading ? <span className={styles.spinner}></span> : 'Sign In →'}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className={styles.demoCredits}>
          <span className={styles.demoItem}>admin/<span className={styles.demoCode}>admin123</span></span>
          <span className={styles.demoSep}>·</span>
          <span className={styles.demoItem}>manager/<span className={styles.demoCode}>mgr123</span></span>
          <span className={styles.demoSep}>·</span>
          <span className={styles.demoItem}>cashier/<span className={styles.demoCode}>cash123</span></span>
        </div>
      </div>
    </div>
  );
}
