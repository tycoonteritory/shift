import type { Transaction, SpendingCategory, SavingsGoal, UserData, WidgetConfig } from '../types';

export const userData: UserData = {
  firstName: 'Lucas',
  lastName: 'Martin',
  balance: 2847.53,
  accountNumber: 'FR76 **** **** **** 4892',
};

export const transactions: Transaction[] = [
  {
    id: '1',
    label: 'Spotify Premium',
    amount: -9.99,
    category: 'Abonnements',
    date: '2024-01-15',
    icon: '🎵',
  },
  {
    id: '2',
    label: 'Carrefour',
    amount: -45.67,
    category: 'Courses',
    date: '2024-01-14',
    icon: '🛒',
  },
  {
    id: '3',
    label: 'Virement - Stage',
    amount: 950.0,
    category: 'Revenus',
    date: '2024-01-13',
    icon: '💼',
  },
  {
    id: '4',
    label: 'Netflix',
    amount: -13.49,
    category: 'Abonnements',
    date: '2024-01-12',
    icon: '🎬',
  },
  {
    id: '5',
    label: 'SNCF - Train',
    amount: -35.0,
    category: 'Transport',
    date: '2024-01-11',
    icon: '🚄',
  },
  {
    id: '6',
    label: 'McDonald\'s',
    amount: -12.50,
    category: 'Restaurants',
    date: '2024-01-10',
    icon: '🍔',
  },
  {
    id: '7',
    label: 'Amazon',
    amount: -29.99,
    category: 'Shopping',
    date: '2024-01-09',
    icon: '📦',
  },
  {
    id: '8',
    label: 'Navigo - Métro',
    amount: -84.10,
    category: 'Transport',
    date: '2024-01-05',
    icon: '🚇',
  },
];

export const spendingCategories: SpendingCategory[] = [
  { name: 'Courses', amount: 245.67, color: '#22c55e', icon: '🛒' },
  { name: 'Transport', amount: 119.10, color: '#3b82f6', icon: '🚄' },
  { name: 'Abonnements', amount: 45.48, color: '#8b5cf6', icon: '📱' },
  { name: 'Restaurants', amount: 89.50, color: '#f97316', icon: '🍔' },
  { name: 'Shopping', amount: 156.99, color: '#ec4899', icon: '🛍️' },
  { name: 'Loisirs', amount: 67.00, color: '#06b6d4', icon: '🎮' },
];

export const savingsGoals: SavingsGoal[] = [
  {
    id: '1',
    name: 'Vacances été',
    target: 1500,
    current: 890,
    icon: '🏖️',
    color: '#f97316',
  },
  {
    id: '2',
    name: 'Nouveau PC',
    target: 1200,
    current: 450,
    icon: '💻',
    color: '#8b5cf6',
  },
  {
    id: '3',
    name: 'Épargne de précaution',
    target: 3000,
    current: 1250,
    icon: '🏦',
    color: '#22c55e',
  },
];

export const monthlyData = [
  { month: 'Août', revenus: 950, depenses: 720 },
  { month: 'Sept', revenus: 950, depenses: 845 },
  { month: 'Oct', revenus: 1100, depenses: 690 },
  { month: 'Nov', revenus: 950, depenses: 780 },
  { month: 'Déc', revenus: 1200, depenses: 920 },
  { month: 'Jan', revenus: 950, depenses: 723 },
];

export const tips = [
  {
    id: '1',
    title: 'Astuce du jour',
    content: 'Tu as dépensé 15% de moins en restaurants ce mois-ci. Continue comme ça ! 🎉',
    type: 'success',
  },
  {
    id: '2',
    title: 'Alerte budget',
    content: 'Attention, tu approches de ta limite shopping mensuelle (80% atteint)',
    type: 'warning',
  },
  {
    id: '3',
    title: 'Objectif proche',
    content: 'Plus que 110€ pour atteindre ton objectif "Vacances été" !',
    type: 'info',
  },
];

export const defaultWidgets: WidgetConfig[] = [
  { i: 'balance', x: 0, y: 0, w: 2, h: 3, minW: 2, minH: 2, type: 'balance', visible: true },
  { i: 'quick-actions', x: 2, y: 0, w: 2, h: 3, minW: 2, minH: 2, type: 'quick-actions', visible: true },
  { i: 'transactions', x: 0, y: 3, w: 4, h: 4, minW: 2, minH: 3, type: 'transactions', visible: true },
  { i: 'spending-chart', x: 0, y: 7, w: 4, h: 4, minW: 2, minH: 3, type: 'spending-chart', visible: true },
  { i: 'savings-goals', x: 0, y: 11, w: 4, h: 3, minW: 2, minH: 2, type: 'savings-goals', visible: true },
  { i: 'monthly-overview', x: 0, y: 14, w: 4, h: 4, minW: 2, minH: 3, type: 'monthly-overview', visible: true },
  { i: 'tips', x: 0, y: 18, w: 4, h: 2, minW: 2, minH: 2, type: 'tips', visible: true },
];
