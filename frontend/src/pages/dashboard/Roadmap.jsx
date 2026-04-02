import { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';

// Storage key for roadmap tasks
const STORAGE_KEY = 'cg_roadmap_tasks';
const EXTRA_KEY   = 'cg_roadmap_extra';   // tasks added from Recommendations/SkillGaps

export default function Roadmap() {
  const { predictions } = useData();
  const navigate = useNavigate();
  const topCareer = predictions?.careers?.[0];
  const gaps = topCareer?.skillGaps?.slice(0, 3) || [];

  const gapNames    = gaps.map(g => g.skill).join(', ') || 'core concepts';
  const careerTitle = topCareer?.title || 'your career';
  const firstGap    = gaps[0]?.skill || 'Basics';
  const firstCert   = topCareer?.certifications?.[0] || 'a major certification';

  // Load any tasks added from Recommendations / SkillGaps
  const extraTasks = JSON.parse(localStorage.getItem(EXTRA_KEY) || '[]');

  const BASE_STAGES = [
    {
      id: 1,
      month: 'Month 1–2',
      title: 'Foundation & Skill Gaps',
      desc: 'Master the core fundamentals. Focus on closing your priority gaps: ' + gapNames + '.',
      icon: '🌱',
      color: 'var(--accent)',
      tasks: [
        { id: '1-a', title: 'Complete 2 courses on ' + firstGap },
        { id: '1-b', title: 'Build 1 beginner project using new skills' },
        { id: '1-c', title: 'Start pushing code to GitHub weekly' },
        // Inject extra tasks added externally
        ...extraTasks.map((t, i) => ({ id: 'extra-' + i, title: t })),
      ],
    },
    {
      id: 2,
      month: 'Month 3–4',
      title: 'Advanced Concepts & Portfolio',
      desc: 'Move beyond basics. Build a standout project for ' + careerTitle + ' demonstrating proficiency.',
      icon: '🏗️',
      color: 'var(--teal)',
      tasks: [
        { id: '2-a', title: 'Complete a complex capstone project in ' + careerTitle },
        { id: '2-b', title: 'Write a blog post / case study about what you built' },
        { id: '2-c', title: 'Contribute to 1 open-source repository' },
      ],
    },
    {
      id: 3,
      month: 'Month 5–6',
      title: 'Validation & Certifications',
      desc: 'Earn recognized certifications to validate your skills to recruiters and ATS systems.',
      icon: '🏅',
      color: '#f59e0b',
      tasks: [
        { id: '3-a', title: 'Prepare for ' + firstCert },
        { id: '3-b', title: 'Pass the certification exam' },
        { id: '3-c', title: 'Update LinkedIn & resume with certifications' },
      ],
    },
    {
      id: 4,
      month: 'Month 7–8',
      title: 'Networking & Application Sprint',
      desc: 'Optimize LinkedIn, connect with professionals, and send targeted applications.',
      icon: '🤝',
      color: '#ec4899',
      tasks: [
        { id: '4-a', title: 'Connect with 50 professionals in ' + careerTitle },
        { id: '4-b', title: 'Apply to first 20 entry-level or intern roles' },
        { id: '4-c', title: 'Reach out to 5 hiring managers directly' },
      ],
    },
    {
      id: 5,
      month: 'Month 9+',
      title: 'Interview Mastery & Launch 🚀',
      desc: 'Intensive interview prep, mock interviews, and landing your first offer.',
      icon: '🚀',
      color: '#8b5cf6',
      tasks: [
        { id: '5-a', title: 'Do 5 mock interviews (LeetCode, Pramp, or similar)' },
        { id: '5-b', title: 'Master Data Structures & Algorithms basics' },
        { id: '5-c', title: 'Land your first offer in ' + careerTitle + ' 🎉' },
      ],
    },
  ];

  // Load persisted completed tasks
  const [doneTasks, setDoneTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
  });
  const [showConfetti, setShowConfetti] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(null);

  // Auto-persist done tasks
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doneTasks));
  }, [doneTasks]);

  // Compute which stages are unlocked dynamically
  const stages = BASE_STAGES.map((stage, i) => {
    if (i === 0) return { ...stage, unlocked: true };
    const prev = BASE_STAGES[i - 1];
    const prevDone = prev.tasks.every(t => doneTasks.includes(t.id));
    return { ...stage, unlocked: prevDone };
  });

  const toggleTask = (taskId, stageIdx) => {
    if (!stages[stageIdx].unlocked) return;
    const isNowDone = !doneTasks.includes(taskId);
    const next = isNowDone
      ? [...doneTasks, taskId]
      : doneTasks.filter(id => id !== taskId);
    setDoneTasks(next);

    if (isNowDone) {
      const stage = stages[stageIdx];
      const allDoneNow = stage.tasks.every(t => (t.id === taskId ? true : doneTasks.includes(t.id)));
      if (allDoneNow) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
        if (stageIdx + 1 < stages.length) setJustUnlocked(stageIdx + 1);
        setTimeout(() => setJustUnlocked(null), 3500);
      }
    }
  };

  const totalTasks = stages.reduce((a, s) => a + s.tasks.length, 0);
  const completedCount = doneTasks.length;
  const xp = completedCount * 150;
  const progressPercent = Math.min(100, Math.round((completedCount / totalTasks) * 100));
  const level = completedCount < 3 ? 'Starter' : completedCount < 6 ? 'Explorer' : completedCount < 10 ? 'Builder' : 'Innovator';
  const levelNum = completedCount < 3 ? 1 : completedCount < 6 ? 2 : completedCount < 10 ? 3 : 4;

  return (
    <div className="anim-fade-up">
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={250} gravity={0.28} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="db-page-title">Career Roadmap</h1>
          <p className="db-page-sub">Step-by-step master plan for <span style={{ color: 'var(--accent)', fontWeight: 800 }}>{topCareer?.title || 'Professional'}</span></p>
        </div>
        <button className="btn btn-outline btn-sm" style={{ borderRadius: '12px' }} onClick={() => { localStorage.removeItem(STORAGE_KEY); setDoneTasks([]); }}>
          Reset All Progress
        </button>
      </div>

      {/* Hero XP Banner */}
      <div className="glass-card" style={{ marginBottom: '3rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(20,184,166,0.05))', padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '2rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
             <div style={{ width: 72, height: 72, borderRadius: '22px', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(99,102,241,0.3)', transform: 'rotate(-5deg)' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff', transform: 'rotate(5deg)' }}>{levelNum}</span>
             </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>Level {levelNum}: {level}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}>{xp} / {(totalTasks * 150)} XP</div>
            </div>
            <div style={{ height: 12, background: 'var(--bg-muted)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ width: progressPercent + '%', height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--teal))', borderRadius: 99, transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }} />
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>{progressPercent}%</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-light)', textTransform: 'uppercase', marginTop: '0.2rem' }}>Overall Mastery</div>
          </div>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="timeline">
        {stages.map((stage, i) => {
          const doneStageTasks = stage.tasks.filter(t => doneTasks.includes(t.id)).length;
          const isComplete = doneStageTasks === stage.tasks.length;
          const isActive   = stage.unlocked && !isComplete;
          
          return (
            <div key={stage.id} className="timeline-node">
              <div className="timeline-icon-wrap">
                 <div className="timeline-icon" style={{ 
                   background: isComplete ? 'var(--success)' : stage.unlocked ? stage.color : 'var(--bg-muted)',
                   border: `4px solid var(--bg-secondary)`,
                   color: '#fff',
                   opacity: stage.unlocked ? 1 : 0.4
                 }}>
                  {isComplete ? '✓' : !stage.unlocked ? '🔒' : stage.icon}
                </div>
              </div>

              <div className={'timeline-content glass-card' + (stage.unlocked ? '' : ' locked-stage')} style={{ 
                opacity: stage.unlocked ? 1 : 0.4,
                padding: '2rem',
                filter: stage.unlocked ? 'none' : 'grayscale(1)',
                pointerEvents: stage.unlocked ? 'auto' : 'none'
               }}>
                <div className="timeline-header" style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div className="timeline-time" style={{ color: stage.color }}>{stage.month}</div>
                    {stage.unlocked && (
                      <div className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>
                        {doneStageTasks} / {stage.tasks.length} Complete
                      </div>
                    )}
                  </div>
                  <h3 className="timeline-title" style={{ fontSize: '1.6rem' }}>{stage.title}</h3>
                  <p className="timeline-desc" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>{stage.desc}</p>
                </div>

                <div className="timeline-tasks">
                  {stage.tasks.map(task => {
                    const isDone = doneTasks.includes(task.id);
                    return (
                      <div
                        key={task.id}
                        className={'task-row' + (isDone ? ' done' : '')}
                        onClick={() => toggleTask(task.id, i)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="checkbox" style={{ 
                          borderColor: isDone ? stage.color : 'var(--border-strong)', 
                          background: isDone ? stage.color : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          {isDone && <span style={{ color: '#fff', fontSize: '0.7rem' }}>✓</span>}
                        </div>
                        <div className="task-text" style={{ fontSize: '0.95rem', fontWeight: 600 }}>{task.title}</div>
                        {isDone && (
                          <div style={{ marginLeft: 'auto', fontSize: '0.75rem', fontWeight: 800, color: 'var(--teal)' }}>
                            +150 XP
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!stage.unlocked && (
                   <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: 600 }}>
                    <span style={{ fontSize: '1.2rem' }}>🔒</span> Complete Stage {i} to reveal next phase
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
