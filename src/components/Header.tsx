import { useState } from 'react';
import { Settings, Palette, Edit3, Check, Bell } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { userData } from '../data/mockData';
import logoSvg from '../assets/logo.svg';
import styles from './Header.module.css';

interface HeaderProps {
  editMode: boolean;
  setEditMode: (mode: boolean) => void;
}

export function Header({ editMode, setEditMode }: HeaderProps) {
  const { theme, setTheme, themes, customizeColor } = useTheme();
  const [showThemePanel, setShowThemePanel] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.brand}>
          <img src={logoSvg} alt="Maze Bank" className={styles.logo} />
          <div className={styles.brandText}>
            <span className={styles.brandName}>Maze Bank</span>
            <span className={styles.tagline}>Simple comme bonjour</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.notifButton}>
            <Bell size={20} />
            <span className={styles.notifBadge}>3</span>
          </button>
          <button
            className={`${styles.actionButton} ${editMode ? styles.active : ''}`}
            onClick={() => setEditMode(!editMode)}
            title="Mode édition"
          >
            {editMode ? <Check size={20} /> : <Edit3 size={20} />}
          </button>
          <button
            className={`${styles.actionButton} ${showThemePanel ? styles.active : ''}`}
            onClick={() => setShowThemePanel(!showThemePanel)}
            title="Personnaliser"
          >
            <Palette size={20} />
          </button>
          <div className={styles.avatar}>
            {userData.firstName[0]}
            {userData.lastName[0]}
          </div>
        </div>
      </div>

      <div className={styles.greeting}>
        <h1 className={styles.greetingText}>
          Salut {userData.firstName} ! 👋
        </h1>
        <p className={styles.greetingSubtext}>
          Voici ton tableau de bord personnalisé
        </p>
      </div>

      {showThemePanel && (
        <div className={styles.themePanel}>
          <div className={styles.themePanelHeader}>
            <Settings size={18} />
            <span>Personnalisation</span>
          </div>

          <div className={styles.themeSection}>
            <span className={styles.sectionTitle}>Thèmes prédéfinis</span>
            <div className={styles.themeGrid}>
              {themes.map((t) => (
                <button
                  key={t.id}
                  className={`${styles.themeButton} ${
                    theme.id === t.id ? styles.selected : ''
                  }`}
                  onClick={() => setTheme(t.id)}
                  style={{
                    background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                  }}
                  title={t.name}
                >
                  {theme.id === t.id && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.themeSection}>
            <button
              className={styles.customizeToggle}
              onClick={() => setShowColorPicker(!showColorPicker)}
            >
              <Palette size={16} />
              <span>Couleurs personnalisées</span>
              <span className={styles.chevron}>
                {showColorPicker ? '▲' : '▼'}
              </span>
            </button>

            {showColorPicker && (
              <div className={styles.colorPickers}>
                <div className={styles.colorPickerItem}>
                  <label>Couleur principale</label>
                  <input
                    type="color"
                    value={theme.primary}
                    onChange={(e) => customizeColor('primary', e.target.value)}
                  />
                </div>
                <div className={styles.colorPickerItem}>
                  <label>Couleur secondaire</label>
                  <input
                    type="color"
                    value={theme.secondary}
                    onChange={(e) => customizeColor('secondary', e.target.value)}
                  />
                </div>
                <div className={styles.colorPickerItem}>
                  <label>Accent</label>
                  <input
                    type="color"
                    value={theme.accent}
                    onChange={(e) => customizeColor('accent', e.target.value)}
                  />
                </div>
                <div className={styles.colorPickerItem}>
                  <label>Fond</label>
                  <input
                    type="color"
                    value={theme.background}
                    onChange={(e) => customizeColor('background', e.target.value)}
                  />
                </div>
                <div className={styles.colorPickerItem}>
                  <label>Surface</label>
                  <input
                    type="color"
                    value={theme.surface}
                    onChange={(e) => customizeColor('surface', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
