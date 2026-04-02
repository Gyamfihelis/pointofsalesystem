import { useState } from 'react';
import { SETTINGS_CONFIG } from '../../data/adminData';
import styles from './AdminSubPage.module.css';

export default function SystemSettings() {
  const [settings, setSettings] = useState(SETTINGS_CONFIG);

  const handleToggle = (group, field) => {
    setSettings(prev => ({
      ...prev,
      [group]: { ...prev[group], [field]: !prev[group][field] }
    }));
  };

  return (
    <div className={styles.page}>
      <div className={styles.settingsGrid}>
        {/* Store settings */}
        <div className={styles.settingsCard}>
          <div className={styles.cardHeader}>
             <h3 className={styles.cardTitle}>Store Identity</h3>
             <span className={styles.cardIcon}>🏷️</span>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Store Name</label>
            <input type="text" value={settings.store.name} readOnly className={styles.input} />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input type="email" value={settings.store.email} readOnly className={styles.input} />
          </div>
          <div className={styles.formRow}>
             <div className={styles.formGroup}>
               <label className={styles.label}>Currency</label>
               <input type="text" value={settings.store.currency} readOnly className={styles.input} />
             </div>
             <div className={styles.formGroup}>
               <label className={styles.label}>Timezone</label>
               <input type="text" value={settings.store.timezone} readOnly className={styles.input} />
             </div>
          </div>
        </div>

        {/* Tax configuration */}
        <div className={styles.settingsCard}>
          <div className={styles.cardHeader}>
             <h3 className={styles.cardTitle}>Tax configuration</h3>
             <span className={styles.cardIcon}>📊</span>
          </div>
          <div className={styles.formRow}>
             <div className={styles.formGroup}>
                 <label className={styles.label}>Tax Label</label>
                 <input type="text" value={settings.tax.label} readOnly className={styles.input} />
             </div>
             <div className={styles.formGroup}>
                 <label className={styles.label}>Tax Rate (%)</label>
                 <input type="number" value={settings.tax.rate} readOnly className={styles.input} />
             </div>
          </div>
          <div className={styles.toggleRow}>
            <span>Enabled</span>
            <button className={`${styles.toggle} ${settings.tax.enabled ? styles.toggleOn : ''}`} onClick={()=>handleToggle('tax','enabled')}></button>
          </div>
          <div className={styles.toggleRow}>
             <span>Tax Inclusive Pricing</span>
             <button className={`${styles.toggle} ${settings.tax.inclusive ? styles.toggleOn : ''}`} onClick={()=>handleToggle('tax','inclusive')}></button>
          </div>
        </div>

        {/* Security configuration */}
         <div className={styles.settingsCard}>
           <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Security configuration</h3>
              <span className={styles.cardIcon}>🛡️</span>
           </div>
           <div className={styles.formGroup}>
              <label className={styles.label}>Session Timeout (min)</label>
              <input type="number" value={settings.security.sessionTimeout} readOnly className={styles.input} />
           </div>
           <div className={styles.toggleRow}>
             <span>Two Factor Auth (2FA)</span>
             <button className={`${styles.toggle} ${settings.security.twoFactor ? styles.toggleOn : ''}`} onClick={()=>handleToggle('security','twoFactor')}></button>
           </div>
           <div className={styles.toggleRow}>
             <span>Require PIN for Voids</span>
             <button className={`${styles.toggle} ${settings.security.requirePinForVoid ? styles.toggleOn : ''}`} onClick={()=>handleToggle('security','requirePinForVoid')}></button>
           </div>
         </div>

         {/* Notifications */}
         <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
               <h3 className={styles.cardTitle}>Notifications</h3>
               <span className={styles.cardIcon}>🔔</span>
            </div>
            <div className={styles.toggleRow}>
              <span>Low Stock Alerts</span>
              <button className={`${styles.toggle} ${settings.notifications.lowStockAlert ? styles.toggleOn : ''}`} onClick={()=>handleToggle('notifications','lowStockAlert')}></button>
            </div>
            <div className={styles.toggleRow}>
              <span>Daily Report Summaries</span>
              <button className={`${styles.toggle} ${settings.notifications.dailyReport ? styles.toggleOn : ''}`} onClick={()=>handleToggle('notifications','dailyReport')}></button>
            </div>
            <div className={styles.formGroup}>
               <label className={styles.label}>Low Stock Threshold</label>
               <input type="number" value={settings.notifications.lowStockThreshold} readOnly className={styles.input} />
            </div>
         </div>

         {/* Payment Gateway (Paystack) */}
         <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
               <h3 className={styles.cardTitle}>Payment Gateway</h3>
               <span className={styles.cardIcon}>💳</span>
            </div>
            <div className={styles.formGroup}>
               <label className={styles.label}>Paystack Public Key (VITE_PAYSTACK_PUBLIC_KEY)</label>
               <input type="text" placeholder="pk_test_..." className={styles.input} />
            </div>
            <div className={styles.formGroup}>
               <label className={styles.label}>Paystack Secret Key</label>
               <input type="password" placeholder="sk_test_..." className={styles.input} />
               <p className={styles.inputHint}>🔒 Secret keys should only be handled via backend services.</p>
            </div>
            <div className={styles.toggleRow}>
               <span>Live Mode</span>
               <button className={styles.toggle}></button>
            </div>
         </div>
      </div>
      <div className={styles.pageFooter}>
         <button className={styles.saveBtn}>Save All Settings</button>
      </div>
    </div>
  );
}
