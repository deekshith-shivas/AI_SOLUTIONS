import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

const EXTRA_KEY = 'cg_roadmap_extra';

export default function SkillGaps() {
  const { predictions } = useData();
  const navigate = useNavigate();
  const topCareer = predictions?.careers?.[0];
  const gaps = topCareer?.skillGaps || [];

  const [added, setAdded] = useState(() => {
    try { return JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]'); } catch { return []; }
  });

  const addToRoadmap = (skill) => {
    const task = 'Learn ' + skill + ' for ' + (topCareer?.title || 'your career');
    const current = JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]');
    if (!current.includes(task)) {
      const next = [...current, task];
      localStorage.setItem(EXTRA_KEY, JSON.stringify(next));
      setAdded(next);
    }
  };

  const isAdded = (skill) => {
    const task = 'Learn ' + skill + ' for ' + (topCareer?.title || 'your career');
    return added.includes(task);
  };

  return (
    <div className="anim-fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 className="db-page-title">Skill Gap Analysis</h1>
          <p className="db-page-sub">Identified missing skills for <strong>{topCareer?.title || 'your target career'}</strong></p>
        </div>
        {added.length > 0 && (
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/roadmap')}>
            🗺️ View Roadmap ({added.length} added) →
          </button>
        )}
      </div>

      {gaps.length === 0 ? (
        <div className="card card-p" style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(16,185,129,0.05)', borderColor: 'rgba(16,185,129,0.2)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)', marginBottom: '0.5rem' }}>Perfect Coverage</h2>
          <p style={{ color: 'var(--text-muted)' }}>You have no major skill gaps for your top career match. Focus on building projects and preparing for interviews.</p>
        </div>
      ) : (
        <div className="grid-2 stagger" style={{ gap: '2.5rem' }}>
          {gaps.map((gap, i) => {
            const done = isAdded(gap.skill);
            return (
              <div key={i} className="glass-card" style={{
                borderLeft: '5px solid ' + (gap.priority === 'High' ? 'var(--error)' : gap.priority === 'Medium' ? 'var(--warning)' : 'var(--info)'),
                padding: '2rem',
                border: done ? '1.5px solid var(--teal)' : undefined,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{gap.skill}</h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.2rem' }}>{gap.category} Skill</div>
                  </div>
                  <div className={'badge ' + (gap.priority === 'High' ? 'badge-error' : gap.priority === 'Medium' ? 'badge-warning' : 'badge-info')}>
                    {gap.priority} Priority
                  </div>
                </div>

                <div style={{ padding: '1.25rem 1.5rem', background: 'var(--bg-muted)', borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text)', margin: 0, fontWeight: 600, lineHeight: 1.6 }}>
                    This skill is critical for crossing the threshold into job-readiness for <span className="gradient-text">{topCareer?.title}</span>.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a href={'https://www.coursera.org/search?query=' + encodeURIComponent(gap.skill)} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    📚 Coursera
                  </a>
                  <a href={'https://www.youtube.com/results?search_query=' + encodeURIComponent(gap.skill + ' full course')} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    📺 YouTube
                  </a>
                  <a href={'https://www.udemy.com/courses/search/?q=' + encodeURIComponent(gap.skill)} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    🎓 Udemy
                  </a>
                  <button
                    className="btn btn-sm"
                    style={{ marginLeft: 'auto', fontSize: '0.78rem', background: done ? 'rgba(20,184,166,0.12)' : undefined, border: done ? '1.5px solid var(--teal)' : '1.5px solid var(--border)', color: done ? 'var(--teal)' : 'var(--text-muted)' }}
                    onClick={() => done ? navigate('/dashboard/roadmap') : addToRoadmap(gap.skill)}
                  >
                    {done ? '✅ In Roadmap →' : '🗺️ Add to Roadmap'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
