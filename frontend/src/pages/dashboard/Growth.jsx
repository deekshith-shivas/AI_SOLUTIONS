import { useData } from '../../context/DataContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map(p => <div key={p.name} className="chart-tooltip-row"><span style={{ color: p.color }}>{p.name}</span><strong>{p.value}</strong></div>)}
    </div>
  );
  return null;
};

export default function Growth() {
  const { profile, predictions } = useData();
  const growthData = predictions?.growth || [];
  const studyH = parseFloat(profile?.studyHours || 2);

  // Project a "potential" line if they study 2 extra hours
  const enhancedData = growthData.map(d => ({
    ...d,
    potential: Math.min(d.score + Math.round(studyH * 3), 100),
  }));

  const milestones = [
    { label: 'Internship Ready', score: 40, icon: '🌱' },
    { label: 'Junior Role Ready', score: 60, icon: '💼' },
    { label: 'Full Role Ready', score: 80, icon: '🚀' },
  ];

  const currentScore = growthData[growthData.length - 1]?.score || 0;
  const nextMilestone = milestones.find(m => m.score > currentScore);

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="db-page-title">Career Growth Projection</h1>
        <p className="db-page-sub">Predicted readiness over 12 months based on your current study habits</p>
      </div>

      {/* Next Milestone Banner */}
      {nextMilestone && (
        <div className="card card-p" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, var(--bg-card), rgba(99,102,241,0.08))', borderColor: 'var(--border-accent)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ fontSize: '3rem' }}>{nextMilestone.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Next Milestone</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{nextMilestone.label}</div>
            <div style={{ marginTop: '0.5rem', background: 'var(--bg-muted)', borderRadius: '100px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: `${(currentScore / nextMilestone.score) * 100}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--teal))', borderRadius: '100px', transition: 'width 1s' }} />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              {currentScore} / {nextMilestone.score} score needed
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>{100 - Math.round((currentScore / nextMilestone.score) * 100)}%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>remaining</div>
          </div>
        </div>
      )}

      {/* Main Chart */}
      <div className="card card-p" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div className="chart-title">Readiness Trajectory</div>
            <div className="chart-subtitle">Current path vs full potential (+2h study)</div>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: 12, height: 2, background: 'var(--accent)', borderRadius: 2 }} /> Current Path
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: 12, height: 2, background: 'var(--teal)', borderRadius: 2 }} /> Full Potential
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={enhancedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gGrad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--teal)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--teal)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="score" name="Current Path" stroke="var(--accent)" strokeWidth={2.5} fill="url(#gGrad1)" dot={false} />
            <Area type="monotone" dataKey="potential" name="Full Potential" stroke="var(--teal)" strokeWidth={2} fill="url(#gGrad2)" dot={false} strokeDasharray="5 3" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Milestone Cards */}
      <div className="grid-3 stagger">
        {milestones.map((m, i) => {
          const reached = currentScore >= m.score;
          return (
            <div key={i} className="card card-p" style={{ textAlign: 'center', borderColor: reached ? 'rgba(16,185,129,0.3)' : 'var(--border)', background: reached ? 'rgba(16,185,129,0.05)' : 'var(--bg-card)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{m.icon}</div>
              <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{m.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Requires score of {m.score}</div>
              {reached
                ? <div className="badge badge-success" style={{ margin: '0 auto' }}>✓ Achieved!</div>
                : <div className="badge badge-gray" style={{ margin: '0 auto' }}>In Progress</div>
              }
            </div>
          );
        })}
      </div>
    </div>
  );
}
