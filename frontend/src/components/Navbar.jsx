import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { IconTarget, IconSun, IconMoon, IconChevronRight } from './Icons';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '#features' },
    { name: 'About', path: '#about' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
      className="nav"
    >
      <div className="nav-inner">
        {/* Brand */}
        <Link to="/" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
           <motion.div 
             whileHover={{ rotate: 180, scale: 1.1 }}
             transition={{ type: 'spring', stiffness: 300 }}
             style={{ 
               background: 'linear-gradient(135deg, var(--accent), var(--accent-light))', 
               padding: '0.45rem', 
               borderRadius: '10px',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               position: 'relative',
               overflow: 'hidden'
             }}
           >
            <IconTarget style={{ color: 'white', width: '22px', height: '22px', position: 'relative', zIndex: 2 }} />
            {/* Scanning Line Effect */}
            <motion.div 
              animate={{ top: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{ position: 'absolute', left: 0, width: '100%', height: '2px', background: 'rgba(255,255,255,0.5)', zIndex: 1 }}
            />
           </motion.div>
           <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text)', letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>
             Future <span className="gradient-text">Simulator</span>
           </span>
        </Link>

        {/* Desktop Links (Centered Island) */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path} 
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <motion.button 
            onClick={toggleTheme} 
            whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.9 }}
            className="theme-toggle" 
            style={{ 
              background: 'rgba(255,255,255,0.05)', 
              color: 'var(--text)', 
              border: '1px solid rgba(255,255,255,0.1)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div 
                key={theme}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? <IconSun style={{ width: '18px' }} /> : <IconMoon style={{ width: '18px' }} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
          
          <Link to="/login" style={{ 
            color: 'var(--text)', 
            fontWeight: 700, 
            fontSize: '0.9rem', 
            textDecoration: 'none',
            transition: 'opacity 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.opacity = '0.7'}
          onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            Login
          </Link>
          
          <Link to="/signup" className="btn btn-primary btn-shimmer" style={{ 
            borderRadius: 'var(--radius-full)', 
            padding: '0.6rem 1.5rem', 
            fontSize: '0.9rem', 
            fontWeight: 800, 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            height: '44px'
          }}>
            Get Started <IconChevronRight style={{ width: '16px' }} />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
