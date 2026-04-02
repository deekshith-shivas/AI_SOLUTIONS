import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ParticleCanvas from '../components/ParticleCanvas';
import { IconTarget, IconTrendingUp, IconZap, IconCode, IconSmartphone, IconSearch, IconCpu, IconRocket, IconShield, IconBriefcase } from '../components/Icons';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Landing() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="page" style={{ position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      <ParticleCanvas />
      
      {/* Background Glows */}
      <div className="hero-glow glow-primary" />
      <div className="hero-glow glow-secondary" />

      <main style={{ position: 'relative', zIndex: 10 }}>
        {/* HERO SECTION */}
        <section className="section-padding" style={{ minHeight: '95vh', display: 'flex', alignItems: 'center' }}>
          <div className="container">
            <motion.div 
              style={{ opacity, scale }}
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
                <motion.div variants={fadeInUp} style={{ marginBottom: '1.5rem' }}>
                  <span className="badge badge-accent" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                    🚀 The Future of Career Planning is Here
                  </span>
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', marginBottom: '2rem', letterSpacing: '-0.04em', fontWeight: 900 }}
                >
                  Navigate Your Future With <br />
                  <span className="gradient-text">Unfair Advantage</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3.5rem' }}
                >
                  Stop guessing. Join 50,000+ students using AI-powered simulations, 
                  personalized roadmap engines, and Gemini mentors to go from student to hired.
                </motion.p>
                
                <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/signup" className="btn btn-primary btn-lg" style={{ minWidth: '220px', fontSize: '1.1rem' }}>
                    Start Your Simulator <IconRocket style={{ width: '20px' }} />
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-lg" style={{ minWidth: '180px', fontSize: '1.1rem' }}>
                    Login
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Hero Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="glass-card" 
              style={{ 
                marginTop: '6rem', 
                padding: '3rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem',
                textAlign: 'center'
              }}
            >
              <div className="stat-item">
                <div className="stat-number gradient-text" style={{ fontSize: '3.5rem', fontWeight: 800 }}>150K+</div>
                <div className="stat-label" style={{ fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.8rem' }}>Career Paths Simulated</div>
              </div>
              <div className="stat-item" style={{ borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                <div className="stat-number gradient-text" style={{ fontSize: '3.5rem', fontWeight: 800 }}>98%</div>
                <div className="stat-label" style={{ fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.8rem' }}>Success Rate</div>
              </div>
              <div className="stat-item">
                <div className="stat-number gradient-text" style={{ fontSize: '3.5rem', fontWeight: 800 }}>24/7</div>
                <div className="stat-label" style={{ fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.8rem' }}>AI Mentor Presence</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="section-padding" style={{ position: 'relative', background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Smarter Features for <span className="gradient-text">Faster Growth</span></h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Everything you need to master your career in one unified platform.</p>
            </div>

            <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
              {[
                { icon: <IconCpu />, title: "AI Skill Gap Analysis", desc: "Instantly scan your profile and identify exactly what high-paying employers are looking for right now." },
                { icon: <IconTrendingUp />, title: "Market Intelligent Roadmaps", desc: "Dynamic learning paths that evolve based on real-time hiring trends and industry shifts." },
                { icon: <IconBriefcase />, title: "Interview Simulator", desc: "Practice with role-specific career simulations powered by context-aware AI agents." },
                { icon: <IconCode />, title: "Project Suggestions", desc: "Get AI-generated project ideas that prove your real-world readiness beyond just clones." },
                { icon: <IconSearch />, title: "Company Deep-Dives", desc: "Get the inside scoop on culture, tech stacks, and interview patterns for your dream companies." },
                { icon: <IconShield />, title: "Growth Guarantee", desc: "Our data-driven approach ensures you are making tangible progress every single day." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="glass-card" 
                  style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  <div style={{ background: 'var(--accent-bg)', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-light)' }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ fontSize: '1.4rem' }}>{feature.title}</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 style={{ fontSize: '3rem', marginBottom: '2.5rem' }}>From Ambition to <span className="gradient-text">Reality</span> in 3 Steps</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  {[
                    { step: "01", title: "Build Your Digital Twin", desc: "Input your skills and goals. Our AI creates a comprehensive baseline map of your career potential." },
                    { step: "02", title: "Simulate & Strategize", desc: "Run simulations of different career trajectories to find the path with the highest ROI." },
                    { step: "03", title: "Execute with Precision", desc: "Follow your roadmap with daily tasks, resources, and 24/7 guidance from your AI mentor." }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '2rem' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 900, opacity: 0.1, color: 'var(--accent)', lineHeight: 1 }}>{item.step}</div>
                      <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                        <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card"
                style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
              >
                  <div className="float-animation" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '100px' }}>🤖</div>
                    <div className="glass-card" style={{ padding: '1rem 2rem', marginTop: '2.25rem', display: 'inline-block' }}>
                       <span style={{ fontWeight: 700 }}>AI Career Analysis Active...</span>
                    </div>
                  </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="section-padding">
          <div className="container">
            <div className="glass-card" style={{ 
              padding: '6rem 2rem', 
              background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', 
              color: '#fff',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 900 }}>Ready to Shape Your Future?</h2>
                <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '3.5rem', maxWidth: '600px', margin: '0 auto' }}>
                  Join the next generation of top performers. Start your career simulation today.
                </p>
                <Link to="/signup" className="btn btn-outline" style={{ background: '#fff', color: 'var(--accent)', border: 'none', fontSize: '1.2rem', padding: '1rem 3rem', borderRadius: 'var(--radius-full)' }}>
                  Get Started for Free
                </Link>
              </div>
              {/* Orbs */}
              <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '300px', height: '300px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(60px)' }} />
              <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '300px', height: '300px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(60px)' }} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
