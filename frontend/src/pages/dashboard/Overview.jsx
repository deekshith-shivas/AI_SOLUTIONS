import { useData } from '../../context/DataContext';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ScoreRing, ProgressBar, IconBox } from '../../components/UIComponents';
import CountUp from '../../components/CountUp';
import { IconTarget, IconTrendingUp, IconZap, IconBriefcase, IconStar, IconAward } from '../../components/Icons';

const COLORS = ['#6366f1', '#06b6d4', '#8b5cf6', '#a78bfa', '#22d3ee'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map(p => <div key={p.name} className="chart-tooltip-row"><span style={{ color: p.color }}>{p.name}</span><strong>{p.value}</strong></div>)}
    </div>
  );
  return null;
};

export default function Overview() {
  const { profile, predictions } = useData();

  const topCareers = predictions?.careers || [];
  const growthData = predictions?.growth || [];
  const topCareer = topCareers[0];
  const studyH = parseFloat(profile?.studyHours || 2);
  const projScore = Math.min(Math.round((topCareer?.matchScore || 0) * 0.6 + studyH * 5 + (profile?.projects || []).length * 4), 100);

  const perfStats = [
    { label: 'Career Match',      value: topCareer?.matchScore || 0, color: 'progress-fill-indigo' },
    { label: 'Study Consistency', value: Math.min(Math.round((studyH / 8) * 100), 100), color: 'progress-fill-cyan' },
    { label: 'Skill Coverage',    value: Math.min(Math.round((profile?.skills?.length || 0) / 12 * 100), 100), color: 'progress-fill-emerald' },
    { label: 'Portfolio Strength',value: Math.min(Math.round(((profile?.projects || []).length / 3) * 100), 100), color: 'progress-fill-violet' },
  ];

  const radarData = [
    { skill: 'Technical', value: Math.min((profile?.skills?.length || 0) * 8, 100) },
    { skill: 'Projects', value: Math.min((profile?.projects || []).length * 25, 100) },
    { skill: 'Certs', value: Math.min((profile?.certifications || []).length * 30, 100) },
    { skill: 'Study', value: Math.min(studyH * 12, 100) },
    { skill: 'Interest', value: Math.min((profile?.interests?.length || 0) * 10, 100) },
  ];

  const pieData = topCareers.slice(0, 3).map(c => ({ name: c.title.split(' ')[0], value: c.matchScore }));

  const stats = [
    { label: 'Top Match', value: topCareer?.matchScore || 0, prefix: '', suffix: '%', icon: IconTarget, color: 'ib-indigo', sub: topCareer?.title || '—' },
    { label: 'Study Time', value: studyH, prefix: '', suffix: 'h', icon: IconZap, color: 'ib-cyan', sub: 'per day' },
    { label: 'Skills Listed', value: profile?.skills?.length || 0, prefix: '', suffix: '', icon: IconStar, color: 'ib-emerald', sub: 'total skills' },
    { label: 'Projects', value: (profile?.projects || []).length, prefix: '', suffix: '', icon: IconBriefcase, color: 'ib-violet', sub: 'completed' },
  ];

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="db-page-title">Overview</h1>
        <p className="db-page-sub">Your career readiness snapshot</p>
      </div>

      {/* Primary Stats Grid */}
      <div className="stats-grid stagger" style={{ marginBottom: '2rem' }}>
        {stats.map(({ label, value, prefix, suffix, icon: Icon, color, sub }, i) => (
          <div key={i} className="card stat-card" style={{ background: 'linear-gradient(135deg, var(--bg-card), var(--bg-muted))' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
               <div>
                  <div className="stat-label">{label}</div>
                  <div className="stat-value text-accent" style={{ marginTop: '0.2rem' }}>
                    {prefix}<CountUp value={value} duration={1200} />{suffix}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.2rem', fontWeight: 500 }}>{sub}</div>
               </div>
               <IconBox icon={Icon} colorClass={color} size="icon-box-sm" />
             </div>
          </div>
        ))}
      </div>

      {/* Readiness & Radar */}
      <div className="grid-2 stagger" style={{ marginBottom: '2rem' }}>
        <div className="card glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', fontWeight: 800 }}>
            <IconBox icon={IconAward} colorClass="ib-emerald" size="icon-box-sm" /> 
            Readiness Scorecard
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '3rem', alignItems: 'center' }}>
            <ScoreRing score={projScore} size={160} label="Overall" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {perfStats.map((s, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                    <span style={{ color: 'var(--text)' }}><CountUp value={s.value}/>%</span>
                  </div>
                  <ProgressBar value={s.value} colorClass={s.color} height={10} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card card-p">
          <div className="chart-title">Skill Profile Radar</div>
          <div className="chart-subtitle">Your core strengths mapped</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="var(--border-strong)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <Radar name="You" dataKey="value" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Growth & Distribution */}
      <div className="grid-2 stagger">
        <div className="card card-p">
          <div className="chart-title">Career Growth Projection</div>
          <div className="chart-subtitle">Readiness scale over next 12 months</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--teal)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--teal)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="score" name="Projection" stroke="var(--teal)" strokeWidth={3} fill="url(#growthGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card card-p">
          <div className="chart-title">Match Distribution</div>
          <div className="chart-subtitle">Top 3 alternative career paths</div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            <div style={{ flex: 1, paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {pieData.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '3px', background: COLORS[i % COLORS.length] }} />
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{d.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{d.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
