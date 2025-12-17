import { Plus } from 'lucide-react';
import { savingsGoals } from '../../data/mockData';
import styles from './widgets.module.css';

export function SavingsGoalsWidget() {
  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Objectifs d'Épargne</h3>
        <button className={styles.iconButton}>
          <Plus size={18} />
        </button>
      </div>

      <div className={styles.goalsList}>
        {savingsGoals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;

          return (
            <div key={goal.id} className={styles.goalItem}>
              <div className={styles.goalHeader}>
                <span className={styles.goalIcon}>{goal.icon}</span>
                <span className={styles.goalName}>{goal.name}</span>
                <span className={styles.goalProgress}>
                  {progress.toFixed(0)}%
                </span>
              </div>

              <div className={styles.progressBarBg}>
                <div
                  className={styles.progressBarFill}
                  style={{
                    width: `${progress}%`,
                    backgroundColor: goal.color,
                  }}
                />
              </div>

              <div className={styles.goalAmounts}>
                <span>
                  {goal.current.toLocaleString('fr-FR')} €
                </span>
                <span className={styles.goalTarget}>
                  / {goal.target.toLocaleString('fr-FR')} €
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
