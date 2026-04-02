import { useState, useRef, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { askMentor } from '../../utils/api';

const QUICK_QUESTIONS = [
  'What salary can I expect?',
  'Which skill should I learn first?',
  'How long until I am job-ready?',
  'How can I improve my match score?',
  'Tell me about interview preparation.',
  'What certifications should I get?',
  'Compare my top 2 career options.',
  'What projects should I build?',
];

// Markdown → JSX renderer
function renderMarkdown(text) {
  const lines = text.split('\n');
  const elements = [];
  let key = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { elements.push(<br key={key++} />); continue; }
    if (line.startsWith('- ') || line.startsWith('* ') || line.match(/^\d+\./)) {
      const content = line.replace(/^[-*\d.]\s?/, '');
      elements.push(
        <div key={key++} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <span style={{ color: 'var(--accent)', fontWeight: 700, flexShrink: 0 }}>•</span>
          <span dangerouslySetInnerHTML={{ __html: content.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>') }} />
        </div>
      );
    } else if (line.startsWith('##') || line.startsWith('###')) {
      const h = line.replace(/^#+\s*/, '');
      elements.push(<div key={key++} style={{ fontWeight: 800, fontSize: '1rem', marginTop: '0.75rem', marginBottom: '0.25rem', color: 'var(--accent)' }}>{h}</div>);
    } else {
      const html = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
      elements.push(<p key={key++} style={{ marginBottom: '0.6rem' }} dangerouslySetInnerHTML={{ __html: html }} />);
    }
  }
  return elements;
}

export default function Mentor() {
  const { profile, predictions } = useData();
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: '👋 Hi ' + (profile?.name || 'there') + '! I\'m your personal **AI Career Advisor**.\n\nI\'ve analysed your full profile — your career matches, skill gaps, and goals. Ask me anything.\n\nHow can I guide your career journey today?',
      ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const topCareer = predictions?.careers?.[0];
  const initials = (profile?.name || 'S').substring(0, 2).toUpperCase();

  const sendMessage = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setError('');
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(m => [...m, { role: 'user', text: q, ts }]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await askMentor(q);
      setMessages(m => [...m, {
        role: 'bot',
        text: data.response,
        ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } catch (err) {
      const msg = err.response?.data?.error || 'Unable to reach the AI advisor. Make sure the backend server is running.';
      setError(msg);
      setMessages(m => [...m, {
        role: 'bot',
        text: '⚠️ ' + msg,
        ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="anim-fade-up" style={{ height: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header & Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexShrink: 0 }}>
        <div>
          <h1 className="db-page-title" style={{ marginBottom: '0.5rem' }}>AI Career Advisor</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.8rem', borderRadius: 99, background: 'rgba(20,184,166,0.1)', border: '1px solid rgba(20,184,166,0.2)', fontSize: '0.7rem', fontWeight: 800, color: 'var(--teal)', textTransform: 'uppercase' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--teal)', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
              Neutral Engine Active
            </div>
            {topCareer && (
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                Targeting <span style={{ color: 'var(--accent)', fontWeight: 800 }}>{topCareer.title}</span>
              </div>
            )}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
           <button className="btn btn-outline btn-sm" style={{ height: '36px', borderRadius: '12px' }} onClick={() => setMessages([messages[0]])}>
            Clear History
          </button>
        </div>
      </div>

      {/* Chat Window Container */}
      <div className="chat-container" style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        
        {/* Messages */}
        <div className="chat-window">
          {messages.map((msg, i) => (
            <div key={i} className={'message ' + msg.role}>
              <div className="avatar">
                {msg.role === 'bot' ? '🧭' : initials}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxWidth: '100%' }}>
                <div className="bubble">
                  {renderMarkdown(msg.text)}
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', opacity: 0.6, textAlign: msg.role === 'user' ? 'right' : 'left', padding: '0 0.5rem' }}>
                  {msg.ts}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message bot">
              <div className="avatar">🧭</div>
              <div className="bubble" style={{ minWidth: '80px' }}>
                <div className="typing">
                  <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Questions & Input Area */}
        <div style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', padding: '1.25rem 2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }} className="hide-scrollbar">
            {QUICK_QUESTIONS.slice(0, 5).map(q => (
              <button key={q} onClick={() => sendMessage(q)} disabled={loading}
                className="btn btn-ghost"
                style={{ fontSize: '0.75rem', borderRadius: '99px', border: '1px solid var(--border)', whiteSpace: 'nowrap', padding: '0.4rem 1rem', background: 'var(--bg-muted)' }}>
                {q}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ flex: 1, position: 'relative' }}>
               <input
                className="chat-input"
                style={{ width: '100%', height: '52px', paddingRight: '120px' }}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder={'Ask about ' + (topCareer?.title || 'your career') + '...'}
                disabled={loading}
              />
              <div style={{ position: 'absolute', right: '6px', top: '6px', bottom: '6px', display: 'flex' }}>
                 <button
                  className="btn btn-primary"
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                  style={{ borderRadius: 'var(--radius-full)', padding: '0 1.5rem', fontWeight: 800, fontSize: '0.85rem' }}
                >
                  Send ↑
                </button>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.65rem', color: 'var(--text-light)', opacity: 0.5 }}>
            AI can make mistakes. Verify important career information.
          </div>
        </div>
      </div>
    </div>
  );
}
