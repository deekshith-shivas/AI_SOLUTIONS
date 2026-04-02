import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { IconTarget, IconBox } from '../../components/Icons';
import { ProgressBar } from '../../components/UIComponents';
import CountUp from '../../components/CountUp';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map(p => <div key={p.name} className="chart-tooltip-row"><span style={{ color: p.color }}>{p.name}</span><strong>{p.value}</strong></div>)}
    </div>
  );
  return null;
};

export default function Careers() {
  const { predictions } = useData();
  const topCareers = predictions?.careers || [];
  
  // Selection state for side-by-side comparison
  const [selectedIds, setSelectedIds] = useState(
    topCareers.length > 1 ? [topCareers[0].id, topCareers[1].id] : [topCareers[0]?.id]
  );

  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) setSelectedIds(selectedIds.filter(v => v !== id));
    } else {
      if (selectedIds.length < 3) setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedCareers = topCareers.filter(c => selectedIds.includes(c.id));
  const colors = ['#6366f1', '#06b6d4', '#f43f5e']; // Indigo, Cyan, Rose

  // Build Radar Data comparing selected careers based on demand and match
  const radarData = [
    { metric: 'Score Match',  ...Object.fromEntries(selectedCareers.map(c => [c.title, c.matchScore])) },
    { metric: 'Industry Demand', ...Object.fromEntries(selectedCareers.map(c => [c.title, c.demandScore])) },
    { metric: 'Growth Rate',  ...Object.fromEntries(selectedCareers.map(c => [c.title, c.growthRate * 100 * 3])) }, // Scaled
    { metric: 'Avg Salary Range', ...Object.fromEntries(selectedCareers.map(c => [c.title, 80])) }, // Mock normalized scale
  ];

  return (
    <div className="anim-fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 className="db-page-title">Career Matches</h1>
          <p className="db-page-sub">Select up to 3 careers to compare side-by-side</p>
        </div>
      </div>

      {/* Comparison Selector */}
      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1rem' }} className="stagger">
        {topCareers.slice(0, 5).map((career, i) => (
          <div 
            key={career.id} 
            onClick={() => toggleSelection(career.id)}
            style={{ 
              background: 'var(--bg-card)', border: '1.5px solid ' + (selectedIds.includes(career.id) ? colors[selectedIds.indexOf(career.id)] : 'var(--border)'), 
              padding: '0.75rem 1rem', borderRadius: 'var(--radius)', cursor: 'pointer', whiteSpace: 'nowrap',
              boxShadow: selectedIds.includes(career.id) ? ('0 0 0 1px ' + colors[selectedIds.indexOf(career.id)]) : 'none',
              minWidth: '160px'
            }}
          >
            <div style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{career.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{career.title}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{career.matchScore}% Match • #{i+1}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 stagger" style={{ alignItems: 'start' }}>
        {/* Radar Comparison */}
        <div className="card card-p">
          <div className="chart-title">Comparison Radar</div>
          <div className="chart-subtitle">Evaluating factors against each other</div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              {selectedCareers.map((c, i) => (
                <Radar key={c.id} name={c.title} dataKey={c.title} stroke={colors[i]} fill={colors[i]} fillOpacity={0.15} strokeWidth={2} />
              ))}
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: '10px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {selectedCareers.map((career, i) => (
            <div key={career.id} className="card card-p">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                    {career.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{career.title}</h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{career.avgSalary} • {career.growthRate * 100}% Growth</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: colors[i] }}><CountUp value={career.matchScore}/>%</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', textTransform: 'uppercase', fontWeight: 600 }}>Match</div>
                </div>
              </div>
              
              <ProgressBar value={career.matchScore} colorClass={'progress-fill-' + ['indigo', 'cyan', 'rose'][i]} />
              
              <div style={{ marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {career.description}
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Why this matches you:</div>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text)', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {career.reasoning?.slice(0, 2).map((r, ri) => <li key={ri}>{r}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
