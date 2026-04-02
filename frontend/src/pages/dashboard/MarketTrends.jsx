import { useState } from 'react';

const TRENDS = [
  {
    rank: 1, title: 'Generative AI & LLMs', growth: 94, icon: '🤖', tag: 'Hot',
    color: '#8b5cf6', salaryRange: '₹12L–₹40L',
    skills: ['Python', 'LangChain', 'Prompt Engineering', 'RAG', 'Fine-tuning'],
    desc: 'ChatGPT, Claude, and Gemini are reshaping every industry. Engineers who can build LLM-powered apps are the most sought-after in 2025.',
    companies: ['Google', 'OpenAI', 'Anthropic', 'Cohere', 'HuggingFace'],
  },
  {
    rank: 2, title: 'Cloud & DevOps Engineering', growth: 78, icon: '☁️', tag: 'Rising',
    color: '#0ea5e9', salaryRange: '₹10L–₹35L',
    skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD'],
    desc: 'Cloud-native architecture and DevOps practices are standard in all organisations. Certification drastically boosts hiring chances.',
    companies: ['AWS', 'Microsoft', 'Google Cloud', 'Infosys', 'TCS'],
  },
  {
    rank: 3, title: 'Full Stack Development (React + Node)', growth: 71, icon: '🌐', tag: 'Stable',
    color: '#14b8a6', salaryRange: '₹8L–₹28L',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    desc: 'Full-stack remains one of the highest-volume hiring categories with a huge startup ecosystem, especially with Next.js and TypeScript.',
    companies: ['Startups', 'Flipkart', 'Razorpay', 'Zepto', 'CRED'],
  },
  {
    rank: 4, title: 'Data Science & Analytics', growth: 65, icon: '📊', tag: 'Stable',
    color: '#f59e0b', salaryRange: '₹9L–₹32L',
    skills: ['Python', 'SQL', 'Power BI', 'Machine Learning', 'Statistics'],
    desc: 'Data-informed decisions are now required across industries. Business-facing data skills are highly valued alongside technical ones.',
    companies: ['Mu Sigma', 'Walmart', 'Meesho', 'PhonePe', 'IBM'],
  },
  {
    rank: 5, title: 'Cybersecurity', growth: 60, icon: '🔐', tag: 'Rising',
    color: '#ef4444', salaryRange: '₹10L–₹38L',
    skills: ['Ethical Hacking', 'Linux', 'SOC Analysis', 'CompTIA Security+', 'Zero Trust'],
    desc: 'With ransomware and data breaches at all-time highs, security professionals command premium salaries and job security.',
    companies: ['Palo Alto', 'CrowdStrike', 'Wipro', 'HCL', 'BFSI sector'],
  },
  {
    rank: 6, title: 'Mobile Development (Flutter/React Native)', growth: 52, icon: '📱', tag: 'Stable',
    color: '#ec4899', salaryRange: '₹7L–₹25L',
    skills: ['Flutter', 'Dart', 'React Native', 'Firebase', 'State Management'],
    desc: 'Cross-platform mobile demand is surging driven by India\'s app economy. Flutter has overtaken native for new projects.',
    companies: ['Dream11', 'BYJU\'S', 'Groww', 'ShareChat', 'Swiggy'],
  },
];

const COURSE_TRENDS = [
  { title: 'Prompt Engineering & LLM Apps', platform: 'deeplearning.ai', students: '2.1M', growth: '+312%', icon: '🤖', hot: true },
  { title: 'AWS Solutions Architect', platform: 'Udemy / AWS', students: '4.8M', growth: '+89%', icon: '☁️', hot: true },
  { title: 'React + Next.js Full Stack', platform: 'Udemy', students: '3.2M', growth: '+55%', icon: '⚛️', hot: false },
  { title: 'Data Analysis with Python', platform: 'Coursera / IBM', students: '1.9M', growth: '+70%', icon: '📊', hot: false },
  { title: 'Ethical Hacking & CEH', platform: 'EC-Council', students: '980K', growth: '+92%', icon: '🔐', hot: true },
  { title: 'Machine Learning Specialization', platform: 'deeplearning.ai', students: '5.1M', growth: '+44%', icon: '🧠', hot: false },
  { title: 'Kubernetes for Beginners', platform: 'KodeKloud', students: '780K', growth: '+110%', icon: '⚓', hot: true },
  { title: 'Flutter Development Bootcamp', platform: 'Udemy', students: '1.1M', growth: '+38%', icon: '📱', hot: false },
];

const tagStyle = (tag) => {
  if (tag === 'Hot') return { bg: 'rgba(239,68,68,0.12)', color: '#ef4444', label: '🔥 Hot' };
  if (tag === 'Rising') return { bg: 'rgba(20,184,166,0.12)', color: 'var(--teal)', label: '📈 Rising' };
  return { bg: 'var(--bg-muted)', color: 'var(--text-muted)', label: '✅ Stable' };
};

export default function MarketTrends() {
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState('careers');

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="db-page-title">Market Trends</h1>
        <p className="db-page-sub">Real-time data on what employers want and which courses are trending in 2025</p>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', padding: '0.4rem', background: 'var(--bg-muted)', borderRadius: 12, width: 'fit-content', border: '1px solid var(--border)' }}>
        {[{ id: 'careers', label: '🔥 Top Career Trends' }, { id: 'courses', label: '📚 Trending Courses' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: '0.55rem 1.25rem', borderRadius: 9, border: 'none', background: tab === t.id ? 'var(--accent)' : 'transparent', color: tab === t.id ? '#fff' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'careers' && (
        <>
          {/* Demand Heat Bar */}
          <div className="card card-p" style={{ marginBottom: '2rem' }}>
            <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.95rem' }}>📈 Demand Growth (2024 → 2025)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {TRENDS.map((t, i) => {
                const ts = tagStyle(t.tag);
                return (
                  <div key={t.rank} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
                    onClick={() => setSelected(selected === t.rank ? null : t.rank)}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.65rem', fontWeight: 900, color: '#fff' }}>{t.rank}</div>
                    <div style={{ minWidth: 0, fontWeight: 700, fontSize: '0.82rem', flexShrink: 0, width: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.icon} {t.title}</div>
                    <div style={{ flex: 1, height: 8, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ width: t.growth + '%', height: '100%', background: t.color, borderRadius: 99, transition: 'width 0.6s ease ' + (i * 0.1) + 's' }} />
                    </div>
                    <div style={{ fontWeight: 800, color: t.color, minWidth: 44, textAlign: 'right', fontSize: '0.88rem' }}>+{t.growth}%</div>
                    <span style={{ padding: '0.18rem 0.55rem', borderRadius: 99, background: ts.bg, color: ts.color, fontWeight: 700, fontSize: '0.68rem', flexShrink: 0, minWidth: 70, textAlign: 'center' }}>
                      {ts.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Career Cards — no motion.div layout to prevent glitch */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {TRENDS.map(t => {
              const isOpen = selected === t.rank;
              const ts = tagStyle(t.tag);
              return (
                <div key={t.rank}
                  className="card card-p"
                  onClick={() => setSelected(isOpen ? null : t.rank)}
                  style={{
                    cursor: 'pointer',
                    border: isOpen ? '2px solid ' + t.color : '1px solid var(--border)',
                    transition: 'border 0.2s, box-shadow 0.2s',
                    boxShadow: isOpen ? ('0 0 20px ' + t.color + '22') : undefined,
                  }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div style={{ fontSize: '2rem', lineHeight: 1 }}>{t.icon}</div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 800, fontSize: '1.1rem', color: t.color }}>+{t.growth}%</div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>demand growth</div>
                    </div>
                  </div>
                  <h3 style={{ fontWeight: 800, marginBottom: '0.3rem', fontSize: '0.95rem' }}>{t.title}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--teal)', fontWeight: 700, marginBottom: '0.5rem' }}>{t.salaryRange} avg salary</div>
                  <span style={{ padding: '0.18rem 0.55rem', borderRadius: 99, background: ts.bg, color: ts.color, fontWeight: 700, fontSize: '0.68rem' }}>{ts.label}</span>

                  {/* Expanded details — plain CSS, no motion */}
                  {isOpen && (
                    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '0.75rem' }}>{t.desc}</p>
                      <div style={{ marginBottom: '0.6rem' }}>
                        <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.05em' }}>Key Skills</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {t.skills.map(s => (
                            <span key={s} style={{ padding: '0.2rem 0.6rem', borderRadius: 99, background: 'rgba(139,92,246,0.12)', color: 'var(--accent)', fontSize: '0.72rem', fontWeight: 600 }}>{s}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem', letterSpacing: '0.05em' }}>Top Hirers</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.companies.join(' · ')}</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {COURSE_TRENDS.map((c, i) => (
            <div key={c.title} className="card card-p" style={{ transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ fontSize: '2rem', lineHeight: 1 }}>{c.icon}</div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                  {c.hot && (
                    <span style={{ padding: '0.15rem 0.5rem', borderRadius: 99, background: 'rgba(239,68,68,0.12)', color: '#ef4444', fontWeight: 700, fontSize: '0.68rem' }}>🔥 Trending</span>
                  )}
                  <span style={{ fontWeight: 800, color: 'var(--success)', fontSize: '0.88rem' }}>{c.growth}</span>
                </div>
              </div>
              <h3 style={{ fontWeight: 800, marginBottom: '0.3rem', fontSize: '0.9rem' }}>{c.title}</h3>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>📍 {c.platform}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                👥 <strong style={{ color: 'var(--text)' }}>{c.students}</strong> enrolled
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
