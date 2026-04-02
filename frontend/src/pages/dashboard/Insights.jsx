import { useData } from '../../context/DataContext';

function getInsights(profile, careers) {
  const insights = [];
  const top = careers?.[0];
  if (!top) return insights;

  if (top.matchScore >= 70) {
    insights.push({ icon: '🌟', type: 'success', title: 'Strong Career Match', text: `You're a strong match for ${top.title} with ${top.matchScore}% alignment. Focus on closing remaining skill gaps to maximise your chances.` });
  } else {
    insights.push({ icon: '📊', type: 'info', title: 'Score Improvement Opportunity', text: `Your highest match is ${top.matchScore}% for ${top.title}. Adding the top 3 missing skills could increase this by 15–25 points.` });
  }

  const studyH = parseFloat(profile?.studyHours || 0);
  if (studyH < 3) {
    insights.push({ icon: '⏰', type: 'warning', title: 'Study Hours Alert', text: `You study ${studyH}h/day. Increasing to 4h/day could compress your job-ready timeline by ~30%.` });
  } else {
    insights.push({ icon: '⚡', type: 'success', title: 'Great Study Discipline', text: `Your ${studyH}h/day study habit is strong. Maintain consistency and prioritise active practice over passive reading.` });
  }

  const projects = (profile?.projects || []).length;
  if (projects < 2) {
    insights.push({ icon: '🏗️', type: 'warning', title: 'Build More Projects', text: `You have ${projects} project(s). Recruiters expect 3+ for ${top.title} roles. Build one in the next 30 days.` });
  }

  if ((profile?.certifications || []).length === 0) {
    insights.push({ icon: '🏅', type: 'info', title: 'Add Certifications', text: `No certifications on your profile. One relevant certification increases interview callbacks by ~40%.` });
  }

  const sec = careers?.[1];
  if (sec && Math.abs(sec.matchScore - top.matchScore) < 10) {
    insights.push({ icon: '💡', type: 'info', title: 'Close Alternative Path', text: `${sec.title} is close at ${sec.matchScore}%! Overlapping skills keep both paths open — a smart strategic choice.` });
  }

  return insights;
}

const TYPE_STYLE = {
  success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', badge: 'badge-success', label: 'Positive' },
  warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', badge: 'badge-warning', label: 'Action Needed' },
  info:    { bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.25)', badge: 'badge-accent', label: 'Insight' },
};

export default function Insights() {
  const { profile, predictions } = useData();
  const insights = getInsights(profile, predictions?.careers || []);

  return (
    <div className="anim-fade-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="db-page-title">Smart Insights</h1>
        <p className="db-page-sub">AI-generated observations from your profile analysis</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="stagger">
        {insights.map((insight, i) => {
          const style = TYPE_STYLE[insight.type] || TYPE_STYLE.info;
          return (
            <div key={i} className="card card-p" style={{ background: style.bg, borderColor: style.border, display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '2rem', flexShrink: 0 }}>{insight.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{insight.title}</h3>
                  <div className={`badge ${style.badge}`}>{style.label}</div>
                </div>
                <p style={{ color: 'var(--text)', fontSize: '0.9rem', lineHeight: 1.7 }}>{insight.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
