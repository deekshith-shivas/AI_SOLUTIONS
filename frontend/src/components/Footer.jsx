import { Link } from 'react-router-dom';
import { IconTarget, IconTrendingUp, IconZap, IconCode, IconRocket } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <Link to="/" className="nav-brand" style={{ marginBottom: '1.5rem', display: 'flex' }}>
              <div style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-light))', padding: '0.5rem', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '0.75rem' }}>
                <IconTarget style={{ color: 'white', width: '22px' }} />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text)', letterSpacing: '-0.04em' }}>Future <span className="gradient-text">Simulator</span></span>
            </Link>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '360px', fontSize: '1rem' }}>
              We are building the world's most advanced AI career simulation platform. Predict your path, bridge your gaps, and land your ideal role with data-driven precision.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.75rem', color: 'var(--text)', letterSpacing: '-0.02em' }}>Product</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Simulator Core</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Roadmap Engine</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Skill Gap Analysis</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Market Trends</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.75rem', color: 'var(--text)', letterSpacing: '-0.02em' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>About Mission</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Documentation</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Community Hub</Link></li>
              <li><Link to="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Contact Support</Link></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
            © {new Date().getFullYear()} Future Simulator AI. Built for the next generation.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Twitter', 'LinkedIn', 'YouTube', 'GitHub'].map(social => (
              <Link key={social} to="#" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, transition: 'color 0.2s' }}>{social}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
