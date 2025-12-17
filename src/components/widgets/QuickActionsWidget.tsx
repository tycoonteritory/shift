import { Send, QrCode, CreditCard, PiggyBank } from 'lucide-react';
import styles from './widgets.module.css';

const actions = [
  { icon: Send, label: 'Envoyer', color: '#6366f1' },
  { icon: QrCode, label: 'Scanner', color: '#22c55e' },
  { icon: CreditCard, label: 'Carte', color: '#f97316' },
  { icon: PiggyBank, label: 'Épargner', color: '#ec4899' },
];

export function QuickActionsWidget() {
  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Actions Rapides</h3>
      </div>

      <div className={styles.actionsGrid}>
        {actions.map(({ icon: Icon, label, color }) => (
          <button key={label} className={styles.actionButton}>
            <div
              className={styles.actionIconWrapper}
              style={{ backgroundColor: `${color}20`, color }}
            >
              <Icon size={22} />
            </div>
            <span className={styles.actionLabel}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
