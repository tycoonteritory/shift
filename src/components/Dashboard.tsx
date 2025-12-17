import { useState, useEffect } from 'react';
import GridLayout from 'react-grid-layout';
import {
  BalanceWidget,
  TransactionsWidget,
  SpendingChartWidget,
  SavingsGoalsWidget,
  QuickActionsWidget,
  MonthlyOverviewWidget,
  TipsWidget,
} from './widgets';
import type { WidgetConfig, WidgetType } from '../types';
import { defaultWidgets } from '../data/mockData';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import styles from './Dashboard.module.css';

interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
}

const widgetComponents: Record<WidgetType, React.ComponentType> = {
  balance: BalanceWidget,
  transactions: TransactionsWidget,
  'spending-chart': SpendingChartWidget,
  'savings-goals': SavingsGoalsWidget,
  'quick-actions': QuickActionsWidget,
  'monthly-overview': MonthlyOverviewWidget,
  tips: TipsWidget,
};

interface DashboardProps {
  editMode: boolean;
}

export function Dashboard({ editMode }: DashboardProps) {
  const [widgets, setWidgets] = useState<WidgetConfig[]>(() => {
    const saved = localStorage.getItem('maze-widgets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultWidgets;
      }
    }
    return defaultWidgets;
  });

  const [containerWidth, setContainerWidth] = useState(400);

  useEffect(() => {
    const updateWidth = () => {
      const container = document.querySelector(`.${styles.dashboardContainer}`);
      if (container) {
        setContainerWidth(container.clientWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    localStorage.setItem('maze-widgets', JSON.stringify(widgets));
  }, [widgets]);

  const handleLayoutChange = (newLayout: LayoutItem[]) => {
    setWidgets((prev) =>
      prev.map((widget) => {
        const updatedLayout = newLayout.find((l) => l.i === widget.i);
        if (updatedLayout) {
          return {
            ...widget,
            x: updatedLayout.x,
            y: updatedLayout.y,
            w: updatedLayout.w,
            h: updatedLayout.h,
          };
        }
        return widget;
      })
    );
  };

  const toggleWidgetVisibility = (widgetId: string) => {
    setWidgets((prev) =>
      prev.map((widget) =>
        widget.i === widgetId ? { ...widget, visible: !widget.visible } : widget
      )
    );
  };

  const resetLayout = () => {
    setWidgets(defaultWidgets);
  };

  const visibleWidgets = widgets.filter((w) => w.visible);
  const layout: LayoutItem[] = visibleWidgets.map((w) => ({
    i: w.i,
    x: w.x,
    y: w.y,
    w: w.w,
    h: w.h,
    minW: w.minW,
    minH: w.minH,
    maxW: w.maxW,
    maxH: w.maxH,
  }));

  // Cast to bypass outdated type definitions for react-grid-layout v2
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const GridLayoutAny = GridLayout as any;

  return (
    <div className={styles.dashboardContainer}>
      {editMode && (
        <div className={styles.editToolbar}>
          <span className={styles.editTitle}>Mode édition</span>
          <div className={styles.widgetToggles}>
            {widgets.map((widget) => (
              <button
                key={widget.i}
                className={`${styles.toggleButton} ${
                  widget.visible ? styles.active : ''
                }`}
                onClick={() => toggleWidgetVisibility(widget.i)}
              >
                {widget.type.replace('-', ' ')}
              </button>
            ))}
          </div>
          <button className={styles.resetButton} onClick={resetLayout}>
            Réinitialiser
          </button>
        </div>
      )}

      <GridLayoutAny
        className={styles.grid}
        layout={layout}
        cols={4}
        rowHeight={100}
        width={containerWidth}
        onLayoutChange={handleLayoutChange}
        isDraggable={editMode}
        isResizable={editMode}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        compactType="vertical"
        preventCollision={false}
      >
        {visibleWidgets.map((widget) => {
          const WidgetComponent = widgetComponents[widget.type];
          return (
            <div
              key={widget.i}
              className={`${styles.widgetWrapper} ${
                editMode ? styles.editable : ''
              }`}
            >
              <WidgetComponent />
              {editMode && (
                <div className={styles.dragHandle}>
                  <span>⋮⋮</span>
                </div>
              )}
            </div>
          );
        })}
      </GridLayoutAny>
    </div>
  );
}
