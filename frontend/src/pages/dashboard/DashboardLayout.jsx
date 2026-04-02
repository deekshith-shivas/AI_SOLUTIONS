import { useState, useEffect, useRef } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { predictCareer, getProfile, getRecommendations } from '../../utils/api';
import { motion } from 'framer-motion';
import { 
  IconTarget, IconTrendingUp, IconZap, IconCode, 
  IconSearch, IconBriefcase, IconCpu, IconRocket, 
  IconShield, IconTrendingDown, IconLayout 
} from '../../components/Icons';

const NAV_ITEMS = [
  { path: '',            label: 'Home',             icon: <IconLayout style={{ width: '18px' }} />, end: true },
  { path: 'overview',   label: 'Overview',         icon: <IconCpu style={{ width: '18px' }} /> },
  { path: 'careers',    label: 'Career Matches',   icon: <IconTarget style={{ width: '18px' }} /> },
  { path: 'skills',     label: 'Skill Gaps',       icon: <IconSearch style={{ width: '18px' }} /> },
  { path: 'roadmap',    label: 'Gamified Roadmap', icon: <IconRocket style={{ width: '18px' }} /> },
  { path: 'growth',     label: 'Growth Chart',     icon: <IconTrendingUp style={{ width: '18px' }} /> },
  { path: 'trends',     label: 'Market Trends',    icon: <IconZap style={{ width: '18px' }} /> },
  { path: 'simulator',  label: 'Simulator',        icon: <IconBriefcase style={{ width: '18px' }} /> },
  { path: 'recommendations', label: 'Recommendations', icon: <IconShield style={{ width: '18px' }} /> },
  { path: 'mentor',     label: 'AI Advisor',       icon: <IconTrendingDown style={{ width: '18px' }} /> },
  { path: 'insights',   label: 'Smart Insights',   icon: <IconCode style={{ width: '18px' }} /> },
];

export default function DashboardLayout() {
  const { profile, setProfile, predictions, setPredictions, recommendations, setRecommendations } = useData();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setLoadError('');
    try {
      let prof = profile;
      if (!prof) {
        const { data } = await getProfile();
        prof = data.profile;
        setProfile(prof);
      }
      if (!predictions) {
        const { data } = await predictCareer();
        setPredictions(data);
      }
      if (!recommendations) {
        const { data } = await getRecommendations();
        setRecommendations(data);
      }
    } catch (err) {
      if (err.response?.status === 404) {
        // No profile yet — redirect to wizard
        navigate('/profile');
      } else {
        setLoadError(err.response?.data?.error || 'Cannot connect to server. Make sure the backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  const initials = (profile?.name || 'S').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.25rem', background: 'var(--bg)' }}>
        <div style={{ width: '64px', height: '64px', border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Loading your dashboard...</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Running AI career engine ⚡</div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div className="card card-p" style={{ maxWidth: 440, textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Connection Error</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{loadError}</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Make sure the backend is running:<br />
            <code style={{ background: 'var(--bg-muted)', padding: '0.2rem 0.5rem', borderRadius: 4 }}>cd backend && node src/app.js</code>
          </p>
          <button className="btn btn-primary" onClick={loadDashboardData}>🔄 Try Again</button>
          <Link to="/profile" className="btn btn-ghost btn-sm" style={{ display: 'block', marginTop: '0.75rem' }}>← Back to Profile</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="db-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 199 }} />
      )}

      {/* Sidebar */}
      <aside className={'db-sidebar' + (sidebarOpen ? ' open' : '')}>
        <div className="db-sidebar-top">
          <Link to="/" className="db-brand">
            <div style={{ background: 'var(--accent)', padding: '0.4rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IconTarget style={{ color: 'white', width: '18px', height: '18px' }} />
            </div>
            <span>Future <span className="gradient-text">Simulator</span></span>
          </Link>
        </div>

        <div className="db-profile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="db-avatar">{initials}</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {profile?.name || 'Student'}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{profile?.branch || 'Career Explorer'}</div>
            </div>
          </div>
        </div>

        <nav className="db-nav">
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 0.5rem', marginBottom: '0.25rem' }}>
            Navigation
          </div>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path === '' ? '/dashboard' : item.path}
              end={item.end}
              className={({ isActive }) => 'db-nav-item' + (isActive ? ' active' : '')}
              onClick={() => setSidebarOpen(false)}
            >
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: '1rem', marginTop: 'auto', borderTop: '1px solid var(--border)' }}>
          <Link to="/profile" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
            ✏️ Update Profile
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="db-main">
        <header className="db-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => setSidebarOpen(o => !o)}>
              ☰
            </button>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Dashboard</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {predictions?.careers?.[0] && (
              <span className="badge badge-accent" style={{ fontSize: '0.78rem' }}>
                🎯 {predictions.careers[0].matchScore}% — {predictions.careers[0].title}
              </span>
            )}
            <button onClick={toggleTheme} className="btn btn-ghost btn-icon" style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--bg-muted)' }}>
              <motion.span animate={{ rotate: theme === 'dark' ? 0 : 180 }} transition={{ duration: 0.3 }}>
                {theme === 'dark' ? '☀️' : '🌙'}
              </motion.span>
            </button>
          </div>
        </header>

        <div className="db-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
