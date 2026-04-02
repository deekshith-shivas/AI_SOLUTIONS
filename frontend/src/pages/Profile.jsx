import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { saveProfile } from '../utils/api';
import { useData } from '../context/DataContext';
import Navbar from '../components/Navbar';
import Confetti from 'react-confetti';

/* ─── Data ─────────────────────────────────────────────── */

const STEPS = [
  { id: 'basic',      label: 'Basics',      icon: '👤' },
  { id: 'interests',  label: 'Interests',   icon: '🎯' },
  { id: 'skills',     label: 'Skills',      icon: '⚡' },
  { id: 'experience', label: 'Experience',  icon: '🏅' },
];

const EDUCATION_OPTIONS = [
  '10th Grade', '12th Grade / HSC', 'Diploma', 'B.Tech / B.E.', 'B.Sc', 'B.Com', 'BCA', 'B.A.', 'MCA', 'M.Tech / M.E.', 'M.Sc', 'MBA', 'PhD', 'Other',
];

const BRANCH_OPTIONS = [
  'Computer Science', 'Information Technology', 'Electronics & Communication', 'Mechanical Engineering',
  'Civil Engineering', 'Electrical Engineering', 'Data Science', 'Artificial Intelligence & ML',
  'Biotechnology', 'Chemical Engineering', 'Mathematics', 'Physics', 'Commerce', 'Arts & Humanities', 'Other',
];

const CAREER_INTERESTS = [
  { id: 'AI / Machine Learning', icon: '🤖', skills: ['Python', 'Machine Learning', 'TensorFlow', 'Mathematics', 'Data Analysis'] },
  { id: 'Web Development',        icon: '🌐', skills: ['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'TypeScript'] },
  { id: 'Data Science',           icon: '📊', skills: ['Python', 'SQL', 'Data Analysis', 'Statistics', 'Power BI'] },
  { id: 'Cybersecurity',          icon: '🔐', skills: ['Networking', 'Linux', 'Ethical Hacking', 'Python', 'Security+'] },
  { id: 'Mobile Apps',            icon: '📱', skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'UI Design'] },
  { id: 'Cloud Computing',        icon: '☁️', skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'] },
  { id: 'UI/UX Design',           icon: '🎨', skills: ['Figma', 'Prototyping', 'User Research', 'Adobe XD', 'Wireframing'] },
  { id: 'Game Development',       icon: '🎮', skills: ['Unity', 'C++', 'C#', 'Unreal Engine', '3D Modeling'] },
  { id: 'DevOps / SRE',           icon: '🔧', skills: ['Docker', 'Jenkins', 'Linux', 'CI/CD', 'Monitoring'] },
  { id: 'Blockchain',             icon: '⛓️',  skills: ['Solidity', 'Web3.js', 'Ethereum', 'Smart Contracts', 'Cryptography'] },
  { id: 'Product Management',     icon: '📋', skills: ['Roadmapping', 'Agile', 'Analytics', 'Communication', 'Leadership'] },
  { id: 'Business & Finance',     icon: '📈', skills: ['Excel', 'Financial Analysis', 'MS Office', 'Communication', 'Strategy'] },
];

const SKILL_POOL = {
  'Programming Languages': ['Python', 'JavaScript', 'Java', 'C++', 'C#', 'TypeScript', 'Go', 'Rust', 'Kotlin', 'Swift', 'PHP', 'R'],
  'Frontend': ['React', 'Vue.js', 'Angular', 'HTML/CSS', 'Tailwind CSS', 'Next.js', 'Svelte', 'Bootstrap'],
  'Backend': ['Node.js', 'Django', 'Flask', 'Spring Boot', 'FastAPI', 'Express.js', 'Laravel', 'Ruby on Rails'],
  'Data & AI': ['Machine Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'Tableau', 'Spark'],
  'Cloud & DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Linux', 'CI/CD'],
  'Design & Tools': ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Git', 'GitHub', 'Jira', 'Notion'],
  'Soft Skills': ['Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Critical Thinking', 'Time Management'],
};

const CERTIFICATION_OPTIONS = [
  { label: 'AWS Certified Solutions Architect', icon: '☁️' },
  { label: 'Google Cloud Professional', icon: '🏗️' },
  { label: 'TensorFlow Developer Certificate', icon: '🤖' },
  { label: 'Microsoft Azure Fundamentals', icon: '💙' },
  { label: 'CompTIA Security+', icon: '🔐' },
  { label: 'Certified Kubernetes Admin', icon: '⚙️' },
  { label: 'Meta Front-End Developer', icon: '🌐' },
  { label: 'Google Data Analytics', icon: '📊' },
  { label: 'Oracle Java SE', icon: '☕' },
  { label: 'Scrum Master (CSM)', icon: '🏃' },
  { label: 'PMP Certification', icon: '📋' },
  { label: 'GATE Exam', icon: '🎓' },
];

const STUDY_OPTIONS = [
  { label: '1 hour / day',  value: '1',  emoji: '🌱' },
  { label: '2 hours / day', value: '2',  emoji: '📚' },
  { label: '3 hours / day', value: '3',  emoji: '💪' },
  { label: '4 hours / day', value: '4',  emoji: '🔥' },
  { label: '5 hours / day', value: '5',  emoji: '⚡' },
  { label: '6+ hours / day',value: '6',  emoji: '🚀' },
];

const CAREER_GOAL_OPTIONS = [
  'Software Engineer', 'Full Stack Developer', 'ML Engineer', 'Data Scientist',
  'DevOps Engineer', 'Cloud Architect', 'Cybersecurity Analyst', 'Product Manager',
  'UI/UX Designer', 'Mobile Developer', 'Backend Developer', 'AI Researcher',
  'Business Analyst', 'Game Developer', 'Blockchain Developer',
];

/* ─── Component ───────────────────────────────────────── */

export default function Profile() {
  const navigate = useNavigate();
  const { setProfile } = useData();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [direction, setDirection] = useState(1);

  const [form, setForm] = useState({
    name: '',
    education: '',
    branch: '',
    skills: [],
    interests: [],
    certifications: [],
    projects: [],
    careerGoal: '',
    studyHours: '',
  });

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const toggleItem = (list, item) => {
    return list.includes(item) ? list.filter(x => x !== item) : [...list, item];
  };

  const toggleInterest = (interest) => {
    const next = toggleItem(form.interests, interest.id);
    set('interests', next);
    // Auto-add skills based on selected interests
    if (!form.interests.includes(interest.id)) {
      const newSkills = new Set([...form.skills, ...interest.skills]);
      set('skills', Array.from(newSkills));
    }
  };

  const toggleSkill = (skill) => set('skills', toggleItem(form.skills, skill));
  const toggleCert = (cert) => set('certifications', toggleItem(form.certifications, cert));
  const toggleGoal = (goal) => set('careerGoal', form.careerGoal === goal ? '' : goal);

  const canProceed = () => {
    if (step === 0) return form.name && form.education && form.branch;
    if (step === 1) return form.interests.length > 0;
    if (step === 2) return form.skills.length > 0;
    return true;
  };

  const next = () => { setDirection(1); setStep(s => s + 1); };
  const back = () => { setDirection(-1); setStep(s => s - 1); };

  const handleSubmit = async () => {
    setError(''); setLoading(true);
    try {
      const { data } = await saveProfile(form);
      setProfile(data.profile);
      setShowConfetti(true);
      setTimeout(() => navigate('/dashboard'), 2800);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save. Make sure the backend is running.');
      setLoading(false);
    }
  };

  const slideVariants = {
    enter:  (d) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } },
    exit:   (d) => ({ x: d < 0 ? 60 : -60, opacity: 0, transition: { duration: 0.2 } }),
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="page" style={{ background: 'var(--bg)', overflow: 'hidden' }}>
      <Navbar />
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={500} gravity={0.25} />}

      <div className="container" style={{ padding: '2rem 1rem 4rem', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.03em' }}>
            Design Your Future
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '0.5rem' }}>
            Let's tailor your AI mentor to your specific goals and strengths.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>

          {/* Step circles + connector lines */}
          <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            {STEPS.map((s, i) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>

                {/* Step circle + label stacked vertically */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', width: 72 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: i <= step ? 'var(--accent)' : 'var(--bg-muted)',
                    border: '2.5px solid ' + (i <= step ? 'var(--accent)' : 'var(--border)'),
                    color: i <= step ? '#fff' : 'var(--text-muted)',
                    fontWeight: 700, fontSize: i < step ? '1.1rem' : '0.95rem',
                    transition: 'all 0.3s ease',
                    boxShadow: i === step ? '0 0 0 4px rgba(99,102,241,0.2)' : 'none',
                    flexShrink: 0,
                  }}>
                    {i < step ? '✓' : s.icon}
                  </div>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: i === step ? 700 : 500,
                    color: i === step ? 'var(--accent)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap', transition: 'color 0.3s',
                    letterSpacing: '0.01em',
                  }}>
                    {s.label}
                  </span>
                </div>

                {/* Connector line between circles */}
                {i < STEPS.length - 1 && (
                  <div style={{
                    width: 64, height: 3, marginBottom: '1.75rem',
                    background: i < step
                      ? 'linear-gradient(90deg, var(--accent), var(--teal))'
                      : 'var(--border)',
                    borderRadius: 99, transition: 'background 0.4s ease', flexShrink: 0,
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* Overall progress bar */}
          <div style={{ width: '100%', maxWidth: 420, height: 4, background: 'var(--border)', borderRadius: 99, overflow: 'hidden', marginTop: '0.5rem' }}>
            <motion.div
              animate={{ width: progress + '%' }}
              transition={{ duration: 0.4 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--teal))', borderRadius: 99 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* ── STEP 0: BASICS ── */}
              {step === 0 && (
                <div className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>👤</div>
                    <div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Let's start with the basics</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Tell us who you are so we can personalise your path.</p>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="E.g. Guru Nandan" />
                  </div>

                  <div>
                    <label className="form-label">Education Level *</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {EDUCATION_OPTIONS.map(opt => (
                        <button key={opt} onClick={() => set('education', opt)}
                          style={{
                            padding: '0.45rem 1rem', borderRadius: 99, border: '1.5px solid ' + (form.education === opt ? 'var(--accent)' : 'var(--border)'),
                            background: form.education === opt ? 'var(--accent)' : 'var(--bg-muted)',
                            color: form.education === opt ? '#fff' : 'var(--text)', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.15s',
                          }}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Primary Branch / Major *</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {BRANCH_OPTIONS.map(opt => (
                        <button key={opt} onClick={() => set('branch', opt)}
                          style={{
                            padding: '0.45rem 1rem', borderRadius: 99, border: '1.5px solid ' + (form.branch === opt ? 'var(--teal)' : 'var(--border)'),
                            background: form.branch === opt ? 'var(--teal)' : 'var(--bg-muted)',
                            color: form.branch === opt ? '#fff' : 'var(--text)', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.15s',
                          }}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STEP 1: INTERESTS ── */}
              {step === 1 && (
                <div className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>🎯</div>
                    <div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>What excites you the most?</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Select career fields that interest you. Skills will be pre-filled automatically.</p>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '0.75rem' }}>
                    {CAREER_INTERESTS.map(interest => {
                      const selected = form.interests.includes(interest.id);
                      return (
                        <button key={interest.id} onClick={() => toggleInterest(interest)}
                          style={{
                            padding: '1.25rem 1rem', borderRadius: 16, border: '2px solid ' + (selected ? 'var(--accent)' : 'var(--border)'),
                            background: selected ? 'rgba(139,92,246,0.15)' : 'var(--bg-muted)',
                            cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                            boxShadow: selected ? '0 0 0 3px rgba(139,92,246,0.25)' : 'none',
                          }}>
                          <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{interest.icon}</div>
                          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: selected ? 'var(--accent)' : 'var(--text)' }}>{interest.id}</div>
                          {selected && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>✓ Selected</div>}
                        </button>
                      );
                    })}
                  </div>
                  {form.interests.length > 0 && (
                    <div style={{ padding: '0.75rem 1rem', background: 'rgba(139,92,246,0.08)', borderRadius: 12, border: '1px solid var(--border)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      ✨ {form.interests.length} selected · Skills auto-added: {form.skills.slice(0, 5).join(', ')}{form.skills.length > 5 ? ' +' + (form.skills.length - 5) + ' more' : ''}
                    </div>
                  )}
                </div>
              )}

              {/* ── STEP 2: SKILLS ── */}
              {step === 2 && (
                <div className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>⚡</div>
                    <div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>What are your current superpowers?</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Click to add or remove skills. Your selected interests have been pre-filled.</p>
                    </div>
                  </div>

                  {/* Currently selected */}
                  {form.skills.length > 0 && (
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        ✅ Your Skills ({form.skills.length})
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {form.skills.map(skill => (
                          <span key={skill} onClick={() => toggleSkill(skill)}
                            style={{
                              padding: '0.4rem 0.85rem', borderRadius: 99, background: 'var(--accent)', color: '#fff',
                              fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem',
                            }}>
                            {skill} <span style={{ opacity: 0.8, fontSize: '0.75rem' }}>✕</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skill pool by category */}
                  {Object.entries(SKILL_POOL).map(([category, skills]) => (
                    <div key={category}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {category}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {skills.map(skill => {
                          const selected = form.skills.includes(skill);
                          return (
                            <button key={skill} onClick={() => toggleSkill(skill)}
                              style={{
                                padding: '0.35rem 0.8rem', borderRadius: 99, border: '1.5px solid ' + (selected ? 'var(--accent)' : 'var(--border)'),
                                background: selected ? 'rgba(139,92,246,0.15)' : 'var(--bg-muted)',
                                color: selected ? 'var(--accent)' : 'var(--text-muted)', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.15s',
                              }}>
                              {selected ? '✓ ' : '+ '}{skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Custom skill input */}
                  <div>
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>Add a custom skill — type and press Enter</label>
                    <input className="form-input" placeholder="E.g. Rust, Solidity, Three.js…"
                      onKeyDown={e => {
                        if (e.key === 'Enter' && e.target.value.trim()) {
                          toggleSkill(e.target.value.trim());
                          e.target.value = '';
                        }
                      }} />
                  </div>
                </div>
              )}

              {/* ── STEP 3: EXPERIENCE / GOALS ── */}
              {step === 3 && (
                <div className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>🏅</div>
                    <div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Almost done! Let's set some goals.</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>This helps us generate your personalised roadmap.</p>
                    </div>
                  </div>

                  {/* Career Goal */}
                  <div>
                    <label className="form-label">🎯 Specific Career Goal</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                      {CAREER_GOAL_OPTIONS.map(goal => (
                        <button key={goal} onClick={() => toggleGoal(goal)}
                          style={{
                            padding: '0.4rem 0.9rem', borderRadius: 99, border: '1.5px solid ' + (form.careerGoal === goal ? 'var(--accent)' : 'var(--border)'),
                            background: form.careerGoal === goal ? 'var(--accent)' : 'var(--bg-muted)',
                            color: form.careerGoal === goal ? '#fff' : 'var(--text-muted)', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s',
                          }}>
                          {form.careerGoal === goal ? '✓ ' : ''}{goal}
                        </button>
                      ))}
                    </div>
                    <input className="form-input" value={form.careerGoal} onChange={e => set('careerGoal', e.target.value)}
                      placeholder="Or type your own goal…" style={{ marginTop: '0.25rem' }} />
                  </div>

                  {/* Study Commitment */}
                  <div>
                    <label className="form-label">⏱️ Daily Study Commitment</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', marginTop: '0.5rem' }}>
                      {STUDY_OPTIONS.map(opt => (
                        <button key={opt.value} onClick={() => set('studyHours', opt.value)}
                          style={{
                            padding: '0.85rem', borderRadius: 12, border: '2px solid ' + (form.studyHours === opt.value ? 'var(--accent)' : 'var(--border)'),
                            background: form.studyHours === opt.value ? 'rgba(139,92,246,0.15)' : 'var(--bg-muted)',
                            color: form.studyHours === opt.value ? 'var(--accent)' : 'var(--text)', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center',
                          }}>
                          <div style={{ fontSize: '1.4rem' }}>{opt.emoji}</div>
                          <div style={{ fontWeight: 700, fontSize: '0.82rem', marginTop: '0.25rem' }}>{opt.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <label className="form-label">🏆 Certifications (optional — select any you have or plan to get)</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.5rem' }}>
                      {CERTIFICATION_OPTIONS.map(cert => {
                        const selected = form.certifications.includes(cert.label);
                        return (
                          <button key={cert.label} onClick={() => toggleCert(cert.label)}
                            style={{
                              padding: '0.4rem 0.85rem', borderRadius: 99, border: '1.5px solid ' + (selected ? 'var(--teal)' : 'var(--border)'),
                              background: selected ? 'rgba(20,184,166,0.15)' : 'var(--bg-muted)',
                              color: selected ? 'var(--teal)' : 'var(--text-muted)', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.15s',
                            }}>
                            {cert.icon} {selected ? '✓ ' : ''}{cert.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <label className="form-label">💼 Projects (optional — one per line)</label>
                    <textarea className="form-input" rows={3}
                      placeholder={'E.g. Built a weather app with React\nCreated an ML model for sentiment analysis'}
                      value={form.projects.join('\n')}
                      onChange={e => set('projects', e.target.value.split('\n').filter(Boolean))}
                      style={{ resize: 'vertical', fontFamily: 'inherit' }}
                    />
                  </div>

                  {error && (
                    <div className="alert alert-error">⚠️ {error}</div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
            <button className="btn btn-ghost" onClick={back} disabled={step === 0} style={{ opacity: step === 0 ? 0.3 : 1 }}>
              ← Back
            </button>
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary" onClick={next} disabled={!canProceed()}>
                Continue →
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={loading || !form.studyHours}>
                {loading
                  ? <><span className="spinner" /> Analysing your profile…</>
                  : '✨ Reveal My Future'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
