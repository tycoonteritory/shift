import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { spendingCategories } from '../../data/mockData';
import styles from './widgets.module.css';

export function SpendingChartWidget() {
  const total = spendingCategories.reduce((sum, cat) => sum + cat.amount, 0);

  const chartData = spendingCategories.map((cat) => ({
    name: cat.name,
    amount: cat.amount,
    color: cat.color,
  }));

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Répartition Dépenses</h3>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={140}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              dataKey="amount"
              nameKey="name"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [
                `${Number(value).toLocaleString('fr-FR')} €`,
                'Montant',
              ]}
              contentStyle={{
                background: 'var(--color-surface)',
                border: 'none',
                borderRadius: '8px',
                color: 'var(--color-text)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className={styles.chartTotal}>
          <span className={styles.chartTotalLabel}>Total</span>
          <span className={styles.chartTotalAmount}>
            {total.toLocaleString('fr-FR')} €
          </span>
        </div>
      </div>

      <div className={styles.categoryList}>
        {spendingCategories.slice(0, 4).map((cat) => (
          <div key={cat.name} className={styles.categoryItem}>
            <div
              className={styles.categoryDot}
              style={{ backgroundColor: cat.color }}
            />
            <span className={styles.categoryName}>
              {cat.icon} {cat.name}
            </span>
            <span className={styles.categoryAmount}>
              {cat.amount.toLocaleString('fr-FR')} €
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
