import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { monthlyData } from '../../data/mockData';
import styles from './widgets.module.css';

export function MonthlyOverviewWidget() {
  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Vue Mensuelle</h3>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={monthlyData}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: 'var(--color-surface)',
                border: 'none',
                borderRadius: '8px',
                color: 'var(--color-text)',
              }}
              formatter={(value) => [
                `${Number(value).toLocaleString('fr-FR')} €`,
              ]}
            />
            <Bar
              dataKey="revenus"
              fill="var(--color-success)"
              radius={[4, 4, 0, 0]}
              name="Revenus"
            />
            <Bar
              dataKey="depenses"
              fill="var(--color-error)"
              radius={[4, 4, 0, 0]}
              name="Dépenses"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.legendContainer}>
        <div className={styles.legendItem}>
          <div
            className={styles.legendDot}
            style={{ backgroundColor: 'var(--color-success)' }}
          />
          <span>Revenus</span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={styles.legendDot}
            style={{ backgroundColor: 'var(--color-error)' }}
          />
          <span>Dépenses</span>
        </div>
      </div>
    </div>
  );
}
