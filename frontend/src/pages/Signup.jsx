import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { IconUser, IconMail, IconLock, IconChevronRight } from '../components/Icons';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await signup(name, email, password);
    if (success) navigate('/profile');
    else setLoading(false);
  };

  return (
    <div className="page" style={{ position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      
      {/* Background Glows */}
      <div className="hero-glow glow-primary" style={{ top: '10%', left: '10%' }} />
      <div className="hero-glow glow-secondary" style={{ bottom: '10%', right: '10%' }} />

      <div className="container" style={{ minHeight: 'calc(100vh - var(--nav-height))', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 0' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card" 
          style={{ padding: '3.5rem', width: '100%', maxWidth: '520px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.04em' }}>Join the Future</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Create your account to start your career simulation.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="alert alert-error" 
              style={{ marginBottom: '2.25rem', padding: '1.25rem', borderRadius: '14px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', display: 'flex', gap: '0.75rem', alignItems: 'center' }}
            >
              <IconLock style={{ width: '20px' }} /> {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'block' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <IconUser style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ width: '100%', height: '56px', paddingLeft: '3.5rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '14px', color: 'var(--text)', outline: 'none', transition: 'all 0.2s' }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <IconMail style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ width: '100%', height: '56px', paddingLeft: '3.5rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '14px', color: 'var(--text)', outline: 'none', transition: 'all 0.2s' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'block' }}>Create Password</label>
              <div style={{ position: 'relative' }}>
                <IconLock style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px' }} />
                <input
                  type="password"
                  className="form-input"
                  style={{ width: '100%', height: '56px', paddingLeft: '3.5rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '14px', color: 'var(--text)', outline: 'none', transition: 'all 0.2s' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>Must be at least 6 characters.</p>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg" 
              style={{ marginTop: '1rem', height: '60px', fontSize: '1.1rem', fontWeight: 800, borderRadius: 'var(--radius-full)' }} 
              disabled={loading}
            >
              {loading ? <span className="spinner" /> : <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Create Account <IconChevronRight style={{ width: '20px' }} /></span>}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '1rem', color: 'var(--text-muted)' }}>
            Already a member? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>Sign in here</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
