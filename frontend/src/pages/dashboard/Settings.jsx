import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { IconEdit, IconSun, IconMoon } from '../../components/Icons';

export default function Settings() {
  const { profile } = useOutletContext();
  const [theme, setTheme] = useState(() => localStorage.getItem('fs_theme') || 'light');

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('fs_theme', newTheme);
  };

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '1.5rem' }}>
        <div className="db-page-title">Settings</div>
        <div className="db-page-sub">Customize your experience</div>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <IconEdit style={{ color: 'var(--accent)', width: 24, height: 24 }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Appearance</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem', display: 'block' }}>Theme</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => handleThemeChange('light')}
                className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <IconSun /> Light
              </button>
              <button
                onClick={() => handleThemeChange('dark')}
                className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <IconMoon /> Dark
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}