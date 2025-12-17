import { transactions } from '../../data/mockData';
import styles from './widgets.module.css';

export function TransactionsWidget() {
  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Dernières Transactions</h3>
        <button className={styles.linkButton}>Voir tout</button>
      </div>

      <div className={styles.transactionsList}>
        {transactions.slice(0, 5).map((tx) => (
          <div key={tx.id} className={styles.transactionItem}>
            <div className={styles.transactionIcon}>{tx.icon}</div>
            <div className={styles.transactionInfo}>
              <span className={styles.transactionLabel}>{tx.label}</span>
              <span className={styles.transactionCategory}>{tx.category}</span>
            </div>
            <span
              className={`${styles.transactionAmount} ${
                tx.amount > 0 ? styles.positive : styles.negative
              }`}
            >
              {tx.amount > 0 ? '+' : ''}
              {tx.amount.toLocaleString('fr-FR', {
                minimumFractionDigits: 2,
              })}{' '}
              €
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
