import { useState, useEffect, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';
import CountUp from '../../components/CountUp';

const SEARCH_OPTIONS = [
  { label: 'Data Scientist career path', icon: '🎯', path: 'careers' },
  { label: 'Python skill gap analysis', icon: '🔍', path: 'skills' },
  { label: 'AI & ML course trends', icon: '🔥', path: 'trends' },
  { label: 'Gamified roadmap progress', icon: '🗺️', path: 'roadmap' },
  { label: 'What-if salary simulation', icon: '⚡', path: 'simulator' },
  { label: 'Talk to AI Career Advisor', icon: '🧭', path: 'mentor' },
];

const QUICK_TILES = [
  { path: 'overview',   icon: '📊', label: 'Full Overview',     sub: 'Charts & analytics',   color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
  { path: 'careers',   icon: '🎯', label: 'Career Matches',    sub: 'Top career fits',       color: '#14b8a6', bg: 'rgba(20,184,166,0.10)' },
  { path: 'roadmap',   icon: '🗺️', label: 'Gamified Roadmap',  sub: 'Track your progress',  color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
  { path: 'trends',    icon: '🔥', label: 'Market Trends',     sub: 'What employers want',  color: '#f59e0b', bg: 'rgba(245,158,11,0.10)' },
  { path: 'mentor',    icon: '🧭', label: 'AI Advisor',        sub: 'Chat with your AI',    color: '#ec4899', bg: 'rgba(236,72,153,0.10)' },
  { path: 'simulator', icon: '⚡', label: 'Simulator',         sub: 'Test career decisions', color: '#0ea5e9', bg: 'rgba(14,165,233,0.10)' },
];

const ACTIVITIES = [
  { text: 'Profile analyzed', time: 'Just now', icon: '✅', color: '#10b981' },
  { text: 'Career matches generated', time: '1m ago', icon: '🎯', color: '#6366f1' },
  { text: 'Skill gaps identified', time: '2m ago', icon: '🔍', color: '#f59e0b' },
  { text: 'Roadmap ready', time: '2m ago', icon: '🗺️', color: '#8b5cf6' },
];

export default function Home() {
  const { profile, predictions, recommendations } = useData();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery]     = useState('');
  const [searchOpen, setSearchOpen]       = useState(false);
  const [notifOpen, setNotifOpen]         = useState(false);
  const [timeOfDay, setTimeOfDay]         = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    const h = new Date().getHours();
    setTimeOfDay(h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening');
    const handler = (e) => { if (!searchRef.current?.contains(e.target)) setSearchOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const topCareer    = predictions?.careers?.[0];
  const matchScore   = topCareer?.matchScore || 0;
  const skillCount   = profile?.skills?.length || 0;
  const gapCount     = topCareer?.skillGaps?.length || 0;
  const studyH       = parseFloat(profile?.studyHours || 2);
  const monthsReady  = studyH >= 6 ? '4–6 mo' : studyH >= 4 ? '6–8 mo' : '10–14 mo';
  const weekProgress = Math.min(Math.round(matchScore * 0.15 + skillCount * 1.2), 25);
  const initials     = (profile?.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const firstName    = profile?.name?.split(' ')[0] || 'there';

  const filteredSearch = SEARCH_OPTIONS.filter(o =>
    o.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const STAT_CARDS = [
    {
      value: matchScore, suffix: '%', label: 'Career Match', sub: topCareer?.title || 'Analysing…',
      color: '#6366f1', trend: { label: 'Your top match', up: true },
    },
    {
      value: weekProgress, suffix: '%', prefix: '+', label: 'This Week', sub: 'Progress gained',
      color: '#10b981', trend: { label: 'Rising', up: true },
    },
    {
      value: gapCount, suffix: '', label: 'Skills to Learn', sub: 'Priority gaps',
      color: '#f59e0b', trend: { label: 'Action needed', up: false },
    },
    {
      value: recommendations?.recommendations?.length || 4, suffix: '', label: 'AI Actions', sub: 'Recommendations',
      color: '#ec4899', trend: { label: 'Pending', up: null },
    },
  ];

  const DIR_CARDS = [
    {
      category: 'YOUR DIRECTION', icon: '🎯', color: '#6366f1', bg: 'rgba(99,102,241,0.12)',
      title: topCareer?.title || 'Analysing…', badge: (matchScore + '% MATCH'), path: 'careers',
    },
    {
      category: 'GROWTH TREND', icon: '📈', color: '#10b981', bg: 'rgba(16,185,129,0.10)',
      title: 'Rising', badge: '+' + Math.round(matchScore * 3) + '% / 5YR', path: 'growth',
    },
    {
      category: 'FOCUS AREA', icon: '⚠️', color: '#f59e0b', bg: 'rgba(245,158,11,0.10)',
      title: gapCount + ' skills', badge: 'ACTION NEEDED', path: 'skills',
    },
    {
      category: 'OPPORTUNITY', icon: '🚀', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',
      title: 'Get Job-Ready', badge: 'READY IN ' + monthsReady.toUpperCase(), path: 'roadmap',
    },
  ];

  return (
    <div className="anim-fade-up" style={{ paddingBottom: '2rem' }}>

      {/* ── TOP BAR ─────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        marginBottom: '2rem', flexWrap: 'wrap',
      }}>
        {/* Greeting */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.02em' }}>
            Good {timeOfDay}, <span style={{ color: 'var(--accent)' }}>{firstName}</span> 👋
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
            Your AI dashboard is ready
          </div>
        </div>

        {/* Search */}
        <div ref={searchRef} style={{ position: 'relative', width: '340px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            background: 'var(--bg-muted)', border: '1px solid var(--border)',
            borderRadius: 99, padding: '0.5rem 1rem', cursor: 'text',
          }} onClick={() => { setSearchOpen(true); }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>🔍</span>
            <input
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search skills, careers, insights..."
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.85rem', color: 'var(--text)', flex: 1, fontFamily: 'var(--font)', width: '100%' }}
            />
            <span style={{ fontSize: '0.68rem', color: 'var(--text-light)', background: 'var(--bg-hover)', padding: '0.15rem 0.4rem', borderRadius: 5, fontWeight: 600 }}>⌘K</span>
          </div>
          {/* Dropdown */}
          {searchOpen && filteredSearch.length > 0 && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, zIndex: 200,
              background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12,
              boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
            }}>
              {filteredSearch.map(o => (
                <div key={o.path}
                  onClick={() => { navigate('/dashboard/' + o.path); setSearchOpen(false); setSearchQuery(''); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 1rem',
                    cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
                    borderBottom: '1px solid var(--border)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <span>{o.icon}</span>
                  {o.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(n => !n)}
            style={{
              width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)',
              background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', cursor: 'pointer', position: 'relative',
            }}>
            🔔
            <span style={{
              position: 'absolute', top: 6, right: 6, width: 9, height: 9, borderRadius: '50%',
              background: '#ef4444', border: '2px solid var(--bg-card)',
            }} />
          </button>
          {notifOpen && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: 280, zIndex: 200,
              background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12,
              boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
            }}>
              <div style={{ padding: '0.75rem 1rem', fontWeight: 700, fontSize: '0.85rem', borderBottom: '1px solid var(--border)' }}>
                Recent Activity
              </div>
              {ACTIVITIES.map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 1rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '1.1rem' }}>{a.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{a.text}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 0.75rem 0.4rem 0.4rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: 99, cursor: 'pointer' }}
          onClick={() => navigate('/profile')}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem', color: '#fff' }}>
            {initials}
          </div>
          <span style={{ fontWeight: 700, fontSize: '0.82rem', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {profile?.name || 'My Profile'}
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>▾</span>
        </div>
      </div>

      {/* ── SECTION TITLE ───────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>⬛</div>
        <h1 style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Your Future Hub</h1>
      </div>

      {/* ── HERO CARD ───────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-muted) 100%)',
        border: '1px solid var(--border)',
        borderRadius: 20,
        padding: '1.75rem',
        marginBottom: '1.5rem',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '1.5rem',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative glow */}
        <div style={{ position: 'absolute', top: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'var(--accent-glow)', pointerEvents: 'none' }} />

        {/* Left — greeting */}
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16,
              background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '1.4rem', color: '#fff', letterSpacing: '-0.02em',
            }}>{initials}</div>
            <div style={{
              position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderRadius: '50%',
              background: '#10b981', border: '3px solid var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem',
            }}>✦</div>
          </div>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ padding: '0.2rem 0.65rem', borderRadius: 99, background: 'rgba(99,102,241,0.15)', color: 'var(--accent)', fontWeight: 700, fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                ✦ AI ANALYSIS
              </span>
              <span style={{ padding: '0.2rem 0.65rem', borderRadius: 99, background: 'rgba(16,185,129,0.12)', color: '#10b981', fontWeight: 700, fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
                REAL-TIME
              </span>
            </div>
            <h2 style={{ fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.03em', lineHeight: 1.3, marginBottom: '0.4rem' }}>
              Welcome back, {profile?.name || 'Student'}! Let's explore your future together.
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
              AI-powered career insights are ready for you ✨
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/overview')}>
                📊 View Full Dashboard →
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/dashboard/mentor')}
                style={{ border: '1px solid var(--border)' }}>
                🧭 Ask AI Advisor
              </button>
            </div>
          </div>
        </div>

        {/* Right — 4 stat mini-cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', minWidth: 280 }}>
          {STAT_CARDS.map((s, i) => (
            <div key={i} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '1rem',
              borderTop: '3px solid ' + s.color,
            }}>
              <div style={{ fontWeight: 900, fontSize: '1.8rem', color: s.color, lineHeight: 1, letterSpacing: '-0.03em' }}>
                {s.prefix || ''}<CountUp value={s.value} duration={1500} />{s.suffix}
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: '0.25rem' }}>{s.label}</div>
              <div style={{ fontSize: '0.7rem', color: s.trend.up === true ? '#10b981' : s.trend.up === false ? '#f59e0b' : 'var(--text-light)', fontWeight: 600, marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {s.trend.up === true ? '↗' : s.trend.up === false ? '↗' : '⟳'} {s.trend.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── DIRECTION CARDS ─────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {DIR_CARDS.map((d, i) => (
          <div key={i} onClick={() => navigate('/dashboard/' + d.path)}
            style={{
              background: d.bg, border: '1.5px solid ' + d.color + '33',
              borderRadius: 16, padding: '1.25rem', cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px ' + d.color + '22'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
              {d.icon}
            </div>
            <div style={{ fontSize: '0.62rem', color: d.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem', opacity: 0.85 }}>
              {d.category}
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>{d.title}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.68rem', color: d.color, fontWeight: 700 }}>
              ↗ {d.badge}
            </div>
          </div>
        ))}
      </div>

      {/* ── QUICK NAVIGATION TILES ──────────────────────────── */}
      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.72rem' }}>
          Quick Navigation
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.75rem' }}>
          {QUICK_TILES.map((t, i) => (
            <div key={i} onClick={() => navigate('/dashboard/' + t.path)}
              style={{
                background: t.bg, border: '1px solid ' + t.color + '30',
                borderRadius: 14, padding: '1rem 0.75rem', cursor: 'pointer',
                textAlign: 'center', transition: 'transform 0.2s, box-shadow 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px ' + t.color + '22'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>{t.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.78rem', color: t.color, marginBottom: '0.2rem' }}>{t.label}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{t.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
