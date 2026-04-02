import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { IconUser, IconLock, IconChevronRight } from '../components/Icons';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    if (success) navigate('/dashboard');
    else setLoading(false);
  };

  return (
    <div className="page" style={{ position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      
      {/* Background Glows */}
      <div className="hero-glow glow-primary" style={{ top: '10%', right: '10%' }} />
      <div className="hero-glow glow-secondary" style={{ bottom: '10%', left: '10%' }} />

      <div className="container" style={{ minHeight: 'calc(100vh - var(--nav-height))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card" 
          style={{ padding: '3.5rem', width: '100%', maxWidth: '480px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.04em' }}>Welcome Back</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Enter your credentials to continue your simulation.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="alert alert-error" 
              style={{ marginBottom: '2rem', padding: '1rem 1.25rem', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', display: 'flex', gap: '0.75rem', alignItems: 'center' }}
            >
              <IconLock style={{ width: '20px' }} /> {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <IconUser style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ width: '100%', height: '56px', paddingLeft: '3.5rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '14px', color: 'var(--text)', outline: 'none', transition: 'border-color 0.2s' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Password</label>
                <Link to="#" style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Forgot password?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <IconLock style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px' }} />
                <input
                  type="password"
                  className="form-input"
                  style={{ width: '100%', height: '56px', paddingLeft: '3.5rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '14px', color: 'var(--text)', outline: 'none', transition: 'border-color 0.2s' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg" 
              style={{ marginTop: '1rem', height: '56px', fontSize: '1.1rem', fontWeight: 800, borderRadius: 'var(--radius-full)' }} 
              disabled={loading}
            >
              {loading ? <span className="spinner" /> : <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Login to Portal <IconChevronRight style={{ width: '18px' }} /></span>}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '1rem', color: 'var(--text-muted)' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>Join for free</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


