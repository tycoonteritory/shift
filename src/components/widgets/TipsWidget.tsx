import { Lightbulb, AlertTriangle, Info, X } from 'lucide-react';
import { useState } from 'react';
import { tips } from '../../data/mockData';
import styles from './widgets.module.css';

const iconMap = {
  success: Lightbulb,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  info: 'var(--color-accent)',
};

export function TipsWidget() {
  const [visibleTips, setVisibleTips] = useState(tips);

  const dismissTip = (id: string) => {
    setVisibleTips((prev) => prev.filter((tip) => tip.id !== id));
  };

  if (visibleTips.length === 0) {
    return (
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h3 className={styles.widgetTitle}>Conseils & Alertes</h3>
        </div>
        <p className={styles.emptyState}>Aucun conseil pour le moment 👍</p>
      </div>
    );
  }

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Conseils & Alertes</h3>
      </div>

      <div className={styles.tipsContainer}>
        {visibleTips.map((tip) => {
          const Icon = iconMap[tip.type as keyof typeof iconMap];
          const color = colorMap[tip.type as keyof typeof colorMap];

          return (
            <div key={tip.id} className={styles.tipCard}>
              <div
                className={styles.tipIconWrapper}
                style={{ backgroundColor: `${color}20`, color }}
              >
                <Icon size={18} />
              </div>
              <div className={styles.tipContent}>
                <span className={styles.tipTitle}>{tip.title}</span>
                <p className={styles.tipText}>{tip.content}</p>
              </div>
              <button
                className={styles.dismissButton}
                onClick={() => dismissTip(tip.id)}
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
