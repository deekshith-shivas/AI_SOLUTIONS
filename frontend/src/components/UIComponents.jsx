import { useState } from 'react';
import { motion } from 'framer-motion';

export const ScoreRing = ({ score = 0, size = 120, label = 'Score' }) => {
  const strokeWidth = size * 0.08;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  let color = 'url(#ringGradMagenta)'; // default
  if (score >= 80) color = 'url(#ringGradEmerald)';
  else if (score >= 60) color = 'url(#ringGradCyan)';
  else if (score >= 40) color = 'url(#ringGradWarning)';

  return (
    <div className="score-ring" style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="ringGradMagenta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="ringGradEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="ringGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="ringGradWarning" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle
          stroke="var(--bg-muted)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          stroke={color}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <div className="score-ring-label" style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.5 }}
          style={{ fontSize: size * 0.28, fontWeight: 800, lineHeight: 1, color: 'var(--text)' }}
        >
          {score}%
        </motion.div>
        <div style={{ fontSize: size * 0.1, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>
          {label}
        </div>
      </div>
    </div>
  );
};

export const MathRound = ({ value }) => <span>{Math.round(value)}</span>;

export const ProgressBar = ({ value, colorClass = "progress-fill-indigo", height = 8 }) => {
  return (
    <div className="progress-track" style={{ height }}>
      <motion.div 
        className={`progress-fill ${colorClass}`} 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
};

export const TagsInput = ({ value = [], onChange, placeholder }) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = input.trim().replace(/^,|,$/g, '');
      if (tag && !value.includes(tag)) {
        onChange([...value, tag]);
      }
      setInput('');
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const removeTag = (index) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="tag-input-container" style={{ 
      display: 'flex', flexWrap: 'wrap', gap: '0.4rem', padding: '0.5rem', 
      background: 'var(--bg-card)', border: '1.5px solid var(--border)', 
      borderRadius: 'var(--radius)', minHeight: '48px', cursor: 'text',
      transition: 'all var(--transition)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
    }}>
      {value.map((tag, i) => (
        <span key={i} className="tag-chip">
          {tag}
          <button type="button" onClick={() => removeTag(i)}>×</button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        style={{ flex: 1, minWidth: '120px', border: 'none', background: 'transparent', outline: 'none', color: 'var(--text)', fontSize: '0.9rem', fontFamily: 'var(--font)' }}
      />
    </div>
  );
};

export const IconBox = ({ icon: Icon, colorClass = "ib-indigo", size = "icon-box-md" }) => (
  <div className={`icon-box ${colorClass} ${size}`}>
    <Icon />
  </div>
);
