import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Share2, GitBranch, ExternalLink, Mail, ChevronRight } from 'lucide-react'

const footerLinks = {
  Product: ['Live Match Intelligence', 'Player Analytics', 'Match Prediction', 'Fantasy AI Engine', 'Heatmaps'],
  Platform: ['API Access', 'Mobile App', 'Integrations', 'Data Export', 'Webhooks'],
  Company: ['About PitchMind', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
}

export default function FooterSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer ref={ref} style={{ borderTop: '1px solid var(--color-border)', position: 'relative', overflow: 'hidden' }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 800, height: 300,
        background: 'radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max" style={{ paddingTop: 80, paddingBottom: 40 }}>

        {/* Top — CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{
            padding: '60px 40px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(16,185,129,0.05) 100%)',
            border: '1px solid rgba(14,165,233,0.15)',
            marginBottom: 80,
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: -60, right: -60,
            width: 200, height: 200, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#38bdf8', marginBottom: 16 }}>
            UNCOVER THE EDGE
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            letterSpacing: '-0.03em', color: '#f0f4ff', marginBottom: 16,
          }}>
            Master the Game with{' '}
            <span className="gradient-text-blue">AI Intelligence</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', maxWidth: 480, margin: '0 auto 28px' }}>
            Join thousands of analysts, teams, and fantasy players leveraging PitchMind AI.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a href="#" className="btn-primary flex items-center gap-2" style={{ textDecoration: 'none' }}>
              Start Free Trial <ChevronRight size={14} />
            </a>
            <a href="#" className="btn-ghost" style={{ textDecoration: 'none' }}>
              Request Demo
            </a>
          </div>
        </motion.div>

        {/* Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 40,
            marginBottom: 60,
          }}
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Brain size={18} color="#fff" strokeWidth={2.5} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem' }} className="gradient-text-premium">
                PitchMind AI
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', lineHeight: 1.7, maxWidth: 200 }}>
              AI-powered cricket intelligence for the next generation of analysts and strategists.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { Icon: Share2, href: '#' },
                { Icon: GitBranch, href: '#' },
                { Icon: ExternalLink, href: '#' },
                { Icon: Mail, href: '#' },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ scale: 1.1, color: '#0ea5e9' }}
                  style={{
                    width: 34, height: 34, borderRadius: 8, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--color-text-secondary)',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: '#f0f4ff', marginBottom: 16 }}>
                {category.toUpperCase()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--color-text-muted)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.color = '#f0f4ff'}
                    onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <div style={{
          height: 1, background: 'var(--color-border)', marginBottom: 28,
        }} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-between items-center gap-4"
        >
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            © 2025 PitchMind AI. All rights reserved.
          </span>
          <div className="flex items-center gap-2">
            <span className="live-dot" style={{ width: 6, height: 6 }} />
            <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
              All systems operational
            </span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            Built with AI · Powered by Data
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
