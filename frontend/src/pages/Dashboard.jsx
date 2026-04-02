import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, BarChart, Bar, Legend
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import {
  predictCareer, getProfile, getRecommendations,
  simulate as apiSimulate, askMentor
} from '../utils/api';
import { ScoreRing, ProgressBar, AnimatedNumber } from '../components/UIComponents';
import Navbar from '../components/Navbar';

const NAV_ITEMS = [
  { id: 'overview', icon: '🏠', label: 'Overview' },
  { id: 'careers', icon: '🎯', label: 'Career Matches' },
  { id: 'skills', icon: '🔍', label: 'Skill Gaps' },
  { id: 'growth', icon: '📈', label: 'Growth Chart' },
  { id: 'simulator', icon: '⚡', label: 'What-If Simulator' },
  { id: 'roadmap', icon: '🗺️', label: 'Roadmap' },
  { id: 'recommendations', icon: '💡', label: 'Recommendations' },
  { id: 'mentor', icon: '🤖', label: 'AI Mentor' },
  { id: 'insights', icon: '✨', label: 'Smart Insights' },
];

const REC_ICONS = { skill: '📚', certification: '🏅', project: '🏗️', habits: '⏰' };

function getRoadmap(profile, topCareer) {
  const gaps = topCareer?.skillGaps?.slice(0, 2) || [];
  return [
    { month: 'Month 1–2', title: 'Foundation Building', desc: `Close your top skill gaps: ${gaps.map(g => g.skill).join(', ') || 'core required skills'}.`, active: true, icon: '🌱' },
    { month: 'Month 3–4', title: 'Build Portfolio Project', desc: `Create a standout project demonstrating ${topCareer?.title || 'target career'} skills.`, active: false, icon: '🏗️' },
    { month: 'Month 5–6', title: 'Get Certified', desc: `Earn 1–2 relevant certifications to validate your skills to recruiters.`, active: false, icon: '🏅' },
    { month: 'Month 7–8', title: 'Networking & Applications', desc: 'Build LinkedIn presence, connect with professionals, apply to 10+ positions.', active: false, icon: '🤝' },
    { month: 'Month 9–10', title: 'Interview Preparation', desc: 'Intensive interview prep, mock interviews, and portfolio review.', active: false, icon: '🎤' },
    { month: 'Month 11–12', title: 'Career Launch', desc: `Land your first role as ${topCareer?.title || 'your target career'}.`, active: false, icon: '🚀' },
  ];
}

function getInsights(profile, careers) {
  const insights = [];
  const top = careers?.[0];
  if (!top) return insights;

  if (top.matchScore >= 70) {
    insights.push({ icon: '🌟', text: `You're a strong match for ${top.title} with ${top.matchScore}% alignment. Focus on closing the remaining skill gaps to maximize your chances.` });
  } else {
    insights.push({ icon: '📊', text: `Your highest match is ${top.matchScore}% for ${top.title}. Adding the top 3 missing skills could increase this by 15–25 points.` });
  }

  const studyH = parseFloat(profile?.studyHours || 0);
  if (studyH < 3) {
    insights.push({ icon: '⏰', text: `You're studying ${studyH}h/day. Increasing to 4h/day could compress your job-ready timeline by 30%.` });
  } else {
    insights.push({ icon: '⚡', text: `Your ${studyH}h/day study habit is strong. Maintain consistency and prioritize active practice over passive learning.` });
  }

  const projectCount = (profile?.projects || []).length;
  if (projectCount < 2) {
    insights.push({ icon: '🏗️', text: `You have ${projectCount} project(s). Recruiters expect 3+ projects for ${top.title} roles. Build one more in the next 30 days.` });
  }

  if ((profile?.certifications || []).length === 0) {
    insights.push({ icon: '🏅', text: `No certifications on your profile. One relevant certification can increase interview callbacks by ~40%.` });
  }

  const sec = careers?.[1];
  if (sec && Math.abs(sec.matchScore - top.matchScore) < 10) {
    insights.push({ icon: '💡', text: `${sec.title} is a close alternative at ${sec.matchScore}%! Consider specializing in overlapping skills to keep both paths open.` });
  }

  return insights;
}

// Custom recharts tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', fontSize: 13 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
        {payload.map(p => (
          <div key={p.name} style={{ color: p.color }}>
            {p.name}: <strong>{p.value}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const { profile, setProfile, predictions, setPredictions, recommendations, setRecommendations } = useData();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Simulator state
  const [simSkill, setSimSkill] = useState('');
  const [simHours, setSimHours] = useState('');
  const [simGoal, setSimGoal] = useState('');
  const [simResult, setSimResult] = useState(null);
  const [simLoading, setSimLoading] = useState(false);
  const [simSkills, setSimSkills] = useState([]);

  // Mentor state
  const [mentorMessages, setMentorMessages] = useState([
    { role: 'bot', text: '👋 Hi! I\'m your AI Career Mentor. Ask me anything about your career path, skills to learn, or next steps. I\'m here to help!' }
  ]);
  const [mentorInput, setMentorInput] = useState('');
  const [mentorLoading, setMentorLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mentorMessages]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      // Load profile
      let prof = profile;
      if (!prof) {
        const { data } = await getProfile();
        prof = data.profile;
        setProfile(prof);
      }

      // Generate predictions
      let preds = predictions;
      if (!preds) {
        const { data } = await predictCareer();
        preds = data;
        setPredictions(data);
      }

      // Load recommendations
      if (!recommendations) {
        const { data } = await getRecommendations();
        setRecommendations(data);
      }
    } catch (err) {
      if (err.response?.status === 404) {
        navigate('/profile');
      } else {
        setError(err.response?.data?.error || 'Failed to load dashboard. Please refresh.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSimulate = async () => {
    if (!simSkills.length && !simHours && !simGoal) return;
    setSimLoading(true);
    try {
      const { data } = await apiSimulate({
        addSkills: simSkills,
        studyHours: simHours ? parseFloat(simHours) : undefined,
        careerGoal: simGoal || undefined,
      });
      setSimResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setSimLoading(false);
    }
  };

  const addSimSkill = () => {
    if (simSkill.trim() && !simSkills.includes(simSkill.trim())) {
      setSimSkills([...simSkills, simSkill.trim()]);
      setSimSkill('');
    }
  };

  const sendMentorMessage = async (text) => {
    const q = text || mentorInput.trim();
    if (!q) return;
    setMentorMessages(m => [...m, { role: 'user', text: q }]);
    setMentorInput('');
    setMentorLoading(true);
    try {
      const { data } = await askMentor(q);
      setMentorMessages(m => [...m, { role: 'bot', text: data.response }]);
    } catch {
      setMentorMessages(m => [...m, { role: 'bot', text: 'Sorry, I couldn\'t process that. Please try again.' }]);
    } finally {
      setMentorLoading(false);
    }
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <div className="loading-overlay" style={{ flex: 1 }}>
          <div className="spinner spinner-dark" style={{ width: 40, height: 40 }} />
          <div style={{ fontWeight: 600 }}>Analyzing your profile...</div>
          <div style={{ fontSize: '0.8rem' }}>Running career scoring engine ⚡</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <Navbar />
        <div className="page-center">
          <div className="card" style={{ maxWidth: 400, textAlign: 'center', padding: '2.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h2 style={{ marginBottom: '0.5rem' }}>Something went wrong</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>{error}</p>
            <button className="btn btn-primary" onClick={loadData}>Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  const topCareers = predictions?.careers || [];
  const growthData = predictions?.growth || [];
  const topCareer = topCareers[0];
  const recs = recommendations?.recommendations || [];
  const insights = getInsights(profile, topCareers);
  const roadmap = getRoadmap(profile, topCareer);

  // Compute performance score
  const perfScore = topCareer ? Math.round((topCareer.matchScore + parseFloat(profile?.studyHours || 2) * 5 + (profile?.projects || []).length * 5) / 1.5) : 0;
  const clampedPerf = Math.min(perfScore, 100);

  const perfStats = [
    { label: 'Career Match', value: topCareer?.matchScore || 0 },
    { label: 'Study Consistency', value: Math.min(Math.round((parseFloat(profile?.studyHours || 0) / 8) * 100), 100) },
    { label: 'Skill Coverage', value: Math.round((profile?.skills?.length || 0) / 12 * 100) },
    { label: 'Portfolio Strength', value: Math.min(Math.round(((profile?.projects || []).length / 3) * 100), 100) },
  ];

  const initials = (profile?.name || user?.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  // Radar chart data
  const radarData = topCareers.slice(0, 3).map(c => ({
    name: c.title.split(' ')[0],
    match: c.matchScore,
  }));

  // Before/After comparison
  const beforeAfterData = simResult?.delta?.map(d => ({
    name: d.career.split(' ')[0],
    Before: d.before,
    After: d.after,
  })) || [];

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-body">
        <div className="container">
          <div className="dashboard-grid">
            {/* Sidebar */}
            <aside className="sidebar">
              <div className="card sidebar-profile">
                <div className="sidebar-avatar">{initials}</div>
                <div className="sidebar-name">{profile?.name || user?.name}</div>
                <div className="sidebar-branch">{profile?.branch} · {profile?.education}</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {(profile?.skills || []).slice(0, 3).map(s => (
                    <span key={s} className="badge badge-accent">{s}</span>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '0.75rem' }}>
                <nav className="sidebar-nav">
                  {NAV_ITEMS.map(item => (
                    <button
                      key={item.id}
                      className={`sidebar-nav-item ${activeSection === item.id ? 'active' : ''}`}
                      onClick={() => scrollToSection(item.id)}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <Link to="/profile" className="btn btn-outline btn-sm" style={{ textAlign: 'center' }}>
                ✏️ Update Profile
              </Link>
            </aside>

            {/* Main Content */}
            <main className="dashboard-content">

              {/* ── OVERVIEW ── */}
              <section id="section-overview" className="card">
                <div className="section-title">🏠 Overview</div>
                <div className="perf-grid">
                  <ScoreRing score={clampedPerf} size={140} label="Score" />
                  <div className="perf-stats">
                    {perfStats.map(stat => (
                      <div key={stat.label} className="perf-stat-row">
                        <div className="perf-stat-label">
                          <span>{stat.label}</span>
                          <span><AnimatedNumber value={stat.value} />%</span>
                        </div>
                        <ProgressBar value={stat.value} />
                      </div>
                    ))}
                  </div>
                </div>

                {topCareer && (
                  <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius)',
                    background: 'var(--accent-glow)',
                    border: '1px solid var(--border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}>
                    <span style={{ fontSize: '2rem' }}>{topCareer.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Top Career Match</div>
                      <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{topCareer.title}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{topCareer.avgSalary} · {Math.round(topCareer.growthRate * 100)}% annual growth</div>
                    </div>
                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                      <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent)' }}>{topCareer.matchScore}%</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>match</div>
                    </div>
                  </div>
                )}
              </section>

              {/* ── CAREER PREDICTIONS ── */}
              <section id="section-careers" className="card">
                <div className="section-title">🎯 Top Career Matches</div>
                <div className="career-cards stagger">
                  {topCareers.map((career, i) => (
                    <div key={career.id} className={`career-card ${i === 0 ? 'rank-1' : ''}`}>
                      <div className="career-card-header">
                        <span className="career-icon">{career.icon}</span>
                        <div className="career-title-row">
                          <h3>{career.title}</h3>
                          <div className="career-meta">{career.avgSalary} · Demand: {career.demandScore}/100</div>
                        </div>
                        <div className="career-score-badge">
                          {career.matchScore}%<br /><span>match</span>
                        </div>
                      </div>
                      <ProgressBar value={career.matchScore} />
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.75rem 0 0.5rem' }}>
                        {career.description}
                      </p>
                      {i === 0 && (
                        <ul className="career-reasons">
                          {career.reasoning?.map((r, ri) => <li key={ri}>{r}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* ── SKILL GAPS ── */}
              <section id="section-skills" className="card">
                <div className="section-title">🔍 Skill Gap Analysis</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                  Missing skills for <strong>{topCareer?.title}</strong> — your top match
                </p>
                <div className="skill-gap-list">
                  {(topCareer?.skillGaps || []).slice(0, 8).map((gap, i) => (
                    <div key={i} className="skill-gap-item">
                      <div>
                        <div className="skill-gap-name">{gap.skill}</div>
                        <div className="skill-gap-meta">{gap.category} skill</div>
                      </div>
                      <span className={`badge ${gap.priority === 'High' ? 'badge-error' : 'badge-warning'}`}>
                        {gap.priority}
                      </span>
                    </div>
                  ))}
                  {(!topCareer?.skillGaps?.length) && (
                    <div className="alert alert-success">
                      🎉 Excellent! You have strong coverage of the required skills for {topCareer?.title}.
                    </div>
                  )}
                </div>
              </section>

              {/* ── GROWTH CHART ── */}
              <section id="section-growth" className="card">
                <div className="section-title">📈 Career Growth Projection</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
                  Projected career readiness score over 12 months based on current study habits
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="score" name="Career Score"
                      stroke="var(--accent)" strokeWidth={2.5}
                      fill="url(#growthGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </section>

              {/* ── WHAT-IF SIMULATOR ── */}
              <section id="section-simulator" className="card">
                <div className="section-title">⚡ What-If Simulator</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Test decisions before making them. Change skills, study hours, or goals — see your updated predictions instantly.
                </p>
                <div className="simulator-grid">
                  <div className="simulator-controls">
                    <div className="form-group">
                      <label className="form-label">Add a New Skill</label>
                      <div className="sim-input-row">
                        <input
                          id="sim-skill-input"
                          className="form-input"
                          value={simSkill}
                          onChange={e => setSimSkill(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && addSimSkill()}
                          placeholder="e.g. Python, React, AWS..."
                        />
                        <button className="btn btn-outline btn-sm" onClick={addSimSkill}>Add</button>
                      </div>
                      {simSkills.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
                          {simSkills.map((s, i) => (
                            <span key={i} className="tag-chip">
                              {s}
                              <button type="button" onClick={() => setSimSkills(prev => prev.filter((_, j) => j !== i))}>×</button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Change Study Hours/Day</label>
                      <select id="sim-hours" className="form-select" value={simHours} onChange={e => setSimHours(e.target.value)}>
                        <option value="">Keep current ({profile?.studyHours || 2}h)</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8'].map(h => (
                          <option key={h} value={h}>{h} hours/day</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Change Career Goal</label>
                      <input
                        id="sim-goal"
                        className="form-input"
                        value={simGoal}
                        onChange={e => setSimGoal(e.target.value)}
                        placeholder="e.g. Data Scientist, Product Manager..."
                      />
                    </div>

                    <button
                      id="sim-run-btn"
                      className="btn btn-primary"
                      onClick={handleSimulate}
                      disabled={simLoading || (!simSkills.length && !simHours && !simGoal)}
                    >
                      {simLoading ? <><span className="spinner" /> Running...</> : '⚡ Run Simulation'}
                    </button>
                  </div>

                  <div>
                    {simResult ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="sim-result-card">
                          <div className="sim-result-title">Score Changes</div>
                          {simResult.delta?.map((d, i) => (
                            <div key={i} className="sim-delta-item">
                              <span style={{ fontWeight: 600 }}>{d.career}</span>
                              <span>
                                {d.before}% →{' '}
                                <strong style={{ color: d.diff > 0 ? 'var(--success)' : d.diff < 0 ? 'var(--error)' : 'inherit' }}>
                                  {d.after}%
                                </strong>{' '}
                                <span className={d.diff > 0 ? 'delta-positive' : d.diff < 0 ? 'delta-negative' : 'delta-neutral'}>
                                  ({d.diff > 0 ? '+' : ''}{d.diff})
                                </span>
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Before/After bar chart */}
                        {beforeAfterData.length > 0 && (
                          <div style={{ background: 'var(--bg-muted)', borderRadius: 'var(--radius)', padding: '1rem', border: '1px solid var(--border)' }}>
                            <div className="sim-result-title">Before vs After</div>
                            <ResponsiveContainer width="100%" height={180}>
                              <BarChart data={beforeAfterData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ fontSize: 11 }} />
                                <Bar dataKey="Before" fill="var(--text-light)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="After" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div style={{
                        height: '100%',
                        minHeight: 200,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-muted)',
                        borderRadius: 'var(--radius)',
                        border: '2px dashed var(--border)',
                        color: 'var(--text-muted)',
                        gap: '0.5rem',
                      }}>
                        <div style={{ fontSize: '2.5rem' }}>⚡</div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Run your first simulation</div>
                        <div style={{ fontSize: '0.78rem', textAlign: 'center', maxWidth: 200 }}>
                          Add a skill or change study hours to see how your predictions change
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* ── ROADMAP ── */}
              <section id="section-roadmap" className="card">
                <div className="section-title">🗺️ Your Career Roadmap</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                  12-month personalized action plan to become a {topCareer?.title}
                </p>
                <div className="roadmap-list">
                  {roadmap.map((item, i) => (
                    <div key={i} className={`roadmap-item ${item.active ? 'active' : ''}`}>
                      <div className="roadmap-dot">{item.icon}</div>
                      <div className="roadmap-body">
                        <div className="roadmap-month">{item.month}</div>
                        <div className="roadmap-title">{item.title}</div>
                        <div className="roadmap-desc">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── RECOMMENDATIONS ── */}
              <section id="section-recommendations" className="card">
                <div className="section-title">💡 AI Recommendations</div>
                <div className="rec-list stagger">
                  {recs.map((rec, i) => (
                    <div key={i} className="rec-item">
                      <div className="rec-icon">{REC_ICONS[rec.type] || '💡'}</div>
                      <div className="rec-body">
                        <div className="rec-title">{rec.title}</div>
                        <div className="rec-desc">{rec.description}</div>
                        <div className="rec-time">⏱ {rec.timeframe}</div>
                      </div>
                      <span className={`badge ${rec.priority === 'High' ? 'badge-error' : rec.priority === 'Medium' ? 'badge-warning' : 'badge-accent'}`}>
                        {rec.priority}
                      </span>
                    </div>
                  ))}
                  {recs.length === 0 && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      Your profile is strong! Keep building projects and certifications.
                    </p>
                  )}
                </div>
              </section>

              {/* ── AI MENTOR ── */}
              <section id="section-mentor" className="card">
                <div className="section-title">🤖 AI Career Mentor</div>
                <div className="mentor-panel">
                  <div className="quick-questions">
                    {['What salary can I expect?', 'Which skill should I learn first?', 'How long to get job-ready?', 'How to improve my match?', 'Tell me about interview prep'].map(q => (
                      <button key={q} className="quick-q" onClick={() => sendMentorMessage(q)}>{q}</button>
                    ))}
                  </div>
                  <div className="mentor-messages">
                    {mentorMessages.map((msg, i) => (
                      <div key={i} className={`message ${msg.role}`}>
                        <div className="message-avatar">
                          {msg.role === 'bot' ? '🤖' : (initials[0] || '👤')}
                        </div>
                        <div className="message-bubble">{msg.text}</div>
                      </div>
                    ))}
                    {mentorLoading && (
                      <div className="message bot">
                        <div className="message-avatar">🤖</div>
                        <div className="message-bubble" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                          <span className="spinner spinner-dark" style={{ width: 14, height: 14 }} /> Thinking...
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                  <div className="mentor-input-row">
                    <input
                      id="mentor-input"
                      className="form-input"
                      value={mentorInput}
                      onChange={e => setMentorInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && sendMentorMessage()}
                      placeholder="Ask me about your career path..."
                      disabled={mentorLoading}
                    />
                    <button
                      id="mentor-send"
                      className="btn btn-primary"
                      onClick={() => sendMentorMessage()}
                      disabled={mentorLoading || !mentorInput.trim()}
                    >
                      Send
                    </button>
                  </div>
                </div>
              </section>

              {/* ── SMART INSIGHTS ── */}
              <section id="section-insights" className="card">
                <div className="section-title">✨ Smart Insights</div>
                <div className="insights-list stagger">
                  {insights.map((insight, i) => (
                    <div key={i} className="insight-item">
                      <span className="insight-icon">{insight.icon}</span>
                      <span>{insight.text}</span>
                    </div>
                  ))}
                </div>
              </section>

            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
