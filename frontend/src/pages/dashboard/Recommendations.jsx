import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

const EXTRA_KEY = 'cg_roadmap_extra';

const TYPE_META = {
  skill:         { icon: '📚', color: 'ib-indigo' },
  certification: { icon: '🏅', color: 'ib-cyan' },
  project:       { icon: '🏗️', color: 'ib-violet' },
  habits:        { icon: '⏰', color: 'ib-emerald' },
};

export default function Recommendations() {
  const { recommendations } = useData();
  const navigate = useNavigate();
  const recs = recommendations?.recommendations || [];

  // Track which recs have been added to roadmap
  const [added, setAdded] = useState(() => {
    try { return JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]'); } catch { return []; }
  });

  const addToRoadmap = (title) => {
    const current = JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]');
    if (!current.includes(title)) {
      const next = [...current, title];
      localStorage.setItem(EXTRA_KEY, JSON.stringify(next));
      setAdded(next);
    }
  };

  const isAdded = (title) => added.includes(title);

  return (
    <div className="anim-fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 className="db-page-title">AI Recommendations</h1>
          <p className="db-page-sub">Personalised action plan to accelerate your career readiness</p>
        </div>
        {added.length > 0 && (
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/roadmap')}>
            🗺️ View Roadmap ({added.length} added) →
          </button>
        )}
      </div>

      {recs.length === 0 ? (
        <div className="card card-p" style={{ textAlign: 'center', padding: '4rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌟</div>
          <h2 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Looking good!</h2>
          <p style={{ color: 'var(--text-muted)' }}>Your profile is strong. Keep building projects and stay consistent with your study routine.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="stagger">
          {recs.map((rec, i) => {
            const meta = TYPE_META[rec.type] || TYPE_META.skill;
            const done = isAdded(rec.title);
            return (
              <div key={i} className="card card-p" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', border: done ? '1.5px solid var(--teal)' : undefined, transition: 'all 0.2s' }}>
                <div className={'icon-box ' + meta.color + ' icon-box-md'} style={{ flexShrink: 0, fontSize: '1.2rem', borderRadius: 'var(--radius)' }}>
                  {meta.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontWeight: 700, fontSize: '1.05rem' }}>{rec.title}</h3>
                    <div className={'badge ' + (rec.priority === 'High' ? 'badge-error' : rec.priority === 'Medium' ? 'badge-warning' : 'badge-info')} style={{ flexShrink: 0 }}>
                      {rec.priority}
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{rec.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--teal)', fontWeight: 600 }}>⏱ {rec.timeframe}</div>
                    <button
                      className={done ? 'btn btn-sm' : 'btn btn-outline btn-sm'}
                      style={{ fontSize: '0.78rem', background: done ? 'rgba(20,184,166,0.12)' : undefined, borderColor: done ? 'var(--teal)' : undefined, color: done ? 'var(--teal)' : undefined }}
                      onClick={() => {
                        if (!done) {
                          addToRoadmap(rec.title);
                        } else {
                          navigate('/dashboard/roadmap');
                        }
                      }}
                    >
                      {done ? '✅ Added to Roadmap — View →' : '🗺️ Add to Roadmap →'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
