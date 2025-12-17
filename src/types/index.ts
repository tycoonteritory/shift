export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  success: string;
  warning: string;
  error: string;
}

export interface Transaction {
  id: string;
  label: string;
  amount: number;
  category: string;
  date: string;
  icon: string;
}

export interface SpendingCategory {
  name: string;
  amount: number;
  color: string;
  icon: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  icon: string;
  color: string;
}

export interface WidgetConfig {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  type: WidgetType;
  visible: boolean;
}

export type WidgetType =
  | 'balance'
  | 'transactions'
  | 'spending-chart'
  | 'savings-goals'
  | 'quick-actions'
  | 'monthly-overview'
  | 'tips';

export interface UserData {
  firstName: string;
  lastName: string;
  balance: number;
  accountNumber: string;
  avatar?: string;
}
