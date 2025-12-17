import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Theme } from '../types';

export const themes: Theme[] = [
  {
    id: 'indigo-dream',
    name: 'Indigo Dream',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#22d3ee',
    background: '#0f0f23',
    surface: '#1a1a2e',
    text: '#ffffff',
    textSecondary: '#a1a1aa',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    primary: '#0ea5e9',
    secondary: '#06b6d4',
    accent: '#10b981',
    background: '#0c1222',
    surface: '#162032',
    text: '#ffffff',
    textSecondary: '#94a3b8',
    success: '#22c55e',
    warning: '#eab308',
    error: '#f43f5e',
  },
  {
    id: 'sunset-vibes',
    name: 'Sunset Vibes',
    primary: '#f97316',
    secondary: '#fb923c',
    accent: '#fbbf24',
    background: '#1c1412',
    surface: '#2d2420',
    text: '#ffffff',
    textSecondary: '#d4c5bd',
    success: '#84cc16',
    warning: '#facc15',
    error: '#dc2626',
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    primary: '#22c55e',
    secondary: '#16a34a',
    accent: '#84cc16',
    background: '#0d1512',
    surface: '#162419',
    text: '#ffffff',
    textSecondary: '#a3b8a8',
    success: '#4ade80',
    warning: '#fbbf24',
    error: '#f87171',
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    primary: '#f43f5e',
    secondary: '#ec4899',
    accent: '#fbbf24',
    background: '#1a1018',
    surface: '#2a1f28',
    text: '#ffffff',
    textSecondary: '#c4b5c0',
    success: '#34d399',
    warning: '#fcd34d',
    error: '#fb7185',
  },
  {
    id: 'light-minimal',
    name: 'Light Minimal',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#06b6d4',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#1e293b',
    textSecondary: '#64748b',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
];

interface ThemeContextType {
  theme: Theme;
  setTheme: (themeId: string) => void;
  themes: Theme[];
  customizeColor: (key: keyof Theme, value: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('maze-theme');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return themes[0];
      }
    }
    return themes[0];
  });

  useEffect(() => {
    localStorage.setItem('maze-theme', JSON.stringify(theme));

    // Apply CSS variables
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-secondary', theme.secondary);
    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--color-background', theme.background);
    root.style.setProperty('--color-surface', theme.surface);
    root.style.setProperty('--color-text', theme.text);
    root.style.setProperty('--color-text-secondary', theme.textSecondary);
    root.style.setProperty('--color-success', theme.success);
    root.style.setProperty('--color-warning', theme.warning);
    root.style.setProperty('--color-error', theme.error);
  }, [theme]);

  const setTheme = (themeId: string) => {
    const newTheme = themes.find((t) => t.id === themeId);
    if (newTheme) {
      setThemeState(newTheme);
    }
  };

  const customizeColor = (key: keyof Theme, value: string) => {
    setThemeState((prev) => ({
      ...prev,
      id: 'custom',
      name: 'Custom',
      [key]: value,
    }));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes, customizeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
