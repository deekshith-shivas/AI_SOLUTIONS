import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { simulateAction } from '../../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Flat, concise skill list — most impactful for career scoring
const TOP_SKILLS = [
  'Python', 'JavaScript', 'React', 'SQL', 'Machine Learning',
  'AWS', 'Docker', 'TypeScript', 'Node.js', 'TensorFlow',
  'Flutter', 'Power BI', 'Git', 'Linux', 'Communication',
];

const CAREER_OPTIONS = [
  'Software Engineer', 'Data Scientist', 'ML Engineer',
  'Full Stack Developer', 'DevOps Engineer', 'Cloud Architect',
  'Cybersecurity Analyst', 'Mobile Developer', 'Product Manager',
];

const STUDY_OPTIONS = [
  { h: '1', label: '1h', emoji: '🌱' },
  { h: '2', label: '2h', emoji: '📚' },
  { h: '4', label: '4h', emoji: '🔥' },
  { h: '6', label: '6h', emoji: '🚀' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map(p => <div key={p.name} className="chart-tooltip-row"><span style={{ color: p.color }}>{p.name}</span><strong>{p.value}%</strong></div>)}
    </div>
  );
  return null;
};

export default function Simulator() {
  const { profile } = useData();
  const [simSkills, setSimSkills] = useState([]);
  const [simHours, setSimHours] = useState('');
  const [simGoal, setSimGoal] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const [simResult, setSimResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (s) => setSimSkills(prev =>
    prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
  );

  const addCustom = () => {
    const s = customSkill.trim();
    if (s && !simSkills.includes(s)) { setSimSkills(prev => [...prev, s]); setCustomSkill(''); }
  };

  const runSimulation = async () => {
    if (!simSkills.length && !simHours && !simGoal) return;
    setLoading(true);
    try {
      const { data } = await simulateAction({
        addSkills: simSkills,
        studyHours: simHours ? parseFloat(simHours) : undefined,
        careerGoal: simGoal || undefined,
      });
      setSimResult(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const reset = () => { setSimSkills([]); setSimHours(''); setSimGoal(''); setSimResult(null); };

  const chartData = simResult?.delta?.map(d => ({
    name: d.career.split(' ').slice(0, 2).join(' '),
    Before: d.before,
    After: d.after,
  })) || [];

  const canRun = simSkills.length > 0 || simHours || simGoal;

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="db-page-title">What-If Simulator</h1>
        <p className="db-page-sub">Test career decisions before making them — see your score change instantly</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', gap: '1.5rem' }}>
        {/* Controls */}
        <div className="card card-p" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ⚡ Simulation Controls
          </div>

          {/* --- SKILLS --- */}
          <div>
            <label className="form-label">🧠 Skills to Add</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.5rem' }}>
              {TOP_SKILLS.map(s => {
                const sel = simSkills.includes(s);
                return (
                  <button key={s} onClick={() => toggleSkill(s)}
                    style={{
                      padding: '0.35rem 0.85rem', borderRadius: 99,
                      border: '1.5px solid ' + (sel ? 'var(--accent)' : 'var(--border)'),
                      background: sel ? 'rgba(99,102,241,0.15)' : 'var(--bg-muted)',
                      color: sel ? 'var(--accent)' : 'var(--text-muted)',
                      fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s',
                    }}>
                    {sel ? '✓ ' : '+ '}{s}
                  </button>
                );
              })}
            </div>
            {/* Custom skill */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
              <input className="form-input" style={{ fontSize: '0.85rem' }} value={customSkill}
                onChange={e => setCustomSkill(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addCustom()}
                placeholder="Add custom skill + Enter…" />
              <button className="btn btn-outline btn-sm" onClick={addCustom}>Add</button>
            </div>
          </div>

          {/* --- STUDY HOURS --- */}
          <div>
            <label className="form-label">⏱️ Study Hours / Day</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', marginTop: '0.4rem' }}>
              {[{ h: '', label: 'Current', emoji: '→' }, ...STUDY_OPTIONS].map(opt => (
                <button key={opt.h} onClick={() => setSimHours(opt.h)}
                  style={{
                    padding: '0.6rem 0.25rem', borderRadius: 10, textAlign: 'center',
                    border: '1.5px solid ' + (simHours === opt.h ? 'var(--accent)' : 'var(--border)'),
                    background: simHours === opt.h ? 'rgba(99,102,241,0.12)' : 'var(--bg-muted)',
                    color: simHours === opt.h ? 'var(--accent)' : 'var(--text)', cursor: 'pointer',
                    fontWeight: 700, fontSize: '0.75rem', transition: 'all 0.15s',
                  }}>
                  <div style={{ fontSize: '1rem' }}>{opt.emoji}</div>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* --- CAREER GOAL --- */}
          <div>
            <label className="form-label">🎯 Switch Career Goal</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
              {CAREER_OPTIONS.map(goal => (
                <button key={goal} onClick={() => setSimGoal(simGoal === goal ? '' : goal)}
                  style={{
                    padding: '0.35rem 0.8rem', borderRadius: 99,
                    border: '1.5px solid ' + (simGoal === goal ? 'var(--teal)' : 'var(--border)'),
                    background: simGoal === goal ? 'rgba(6,182,212,0.12)' : 'var(--bg-muted)',
                    color: simGoal === goal ? 'var(--teal)' : 'var(--text-muted)',
                    fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.15s',
                  }}>
                  {simGoal === goal ? '✓ ' : ''}{goal}
                </button>
              ))}
            </div>
          </div>

          {/* Run + Reset */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-primary" onClick={runSimulation} disabled={loading || !canRun} style={{ flex: 1 }}>
              {loading ? <><span className="spinner" /> Running...</> : '⚡ Run Simulation'}
            </button>
            {(canRun || simResult) && (
              <button className="btn btn-ghost btn-sm" onClick={reset} style={{ flexShrink: 0 }}>Reset</button>
            )}
          </div>
        </div>

        {/* Results */}
        <div>
          {simResult ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card card-p">
                <div style={{ fontWeight: 700, marginBottom: '1rem' }}>📊 Score Changes</div>
                {simResult.delta?.map((d, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{d.career}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{d.before}%</span>
                      <span style={{ color: 'var(--text-light)' }}>→</span>
                      <strong style={{ color: d.diff > 0 ? 'var(--success)' : d.diff < 0 ? 'var(--error)' : 'var(--text)', fontSize: '1rem' }}>
                        {d.after}%
                      </strong>
                      {d.diff !== 0 && (
                        <span style={{ fontSize: '0.82rem', color: d.diff > 0 ? 'var(--success)' : 'var(--error)' }}>
                          ({d.diff > 0 ? '+' : ''}{d.diff})
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div className="card card-p">
                <div className="chart-title">Before vs After</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="Before" fill="var(--bg-hover)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="After" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {simResult.insights && (
                <div className="card card-p" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>💡 Insight</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>{simResult.insights}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="card card-p" style={{ textAlign: 'center', padding: '4rem 2rem', border: '2px dashed var(--border)', background: 'transparent' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Run your first simulation</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 260, margin: '0 auto' }}>
                Click skills or change study hours to see how much your career match score improves.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
