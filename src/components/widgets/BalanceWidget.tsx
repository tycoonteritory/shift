import { Eye, EyeOff, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { userData } from '../../data/mockData';
import styles from './widgets.module.css';

export function BalanceWidget() {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Mon Solde</h3>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className={styles.iconButton}
        >
          {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      </div>

      <div className={styles.balanceContainer}>
        <span className={styles.balanceAmount}>
          {showBalance
            ? `${userData.balance.toLocaleString('fr-FR', {
                minimumFractionDigits: 2,
              })} €`
            : '••••••'}
        </span>
        <div className={styles.balanceTrend}>
          <TrendingUp size={16} className={styles.trendIconUp} />
          <span className={styles.trendText}>+2.4% ce mois</span>
        </div>
      </div>

      <p className={styles.accountNumber}>{userData.accountNumber}</p>
    </div>
  );
}
