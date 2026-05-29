import { forwardRef, useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Play, BarChart3, TrendingUp, Zap, Activity, ChevronDown } from 'lucide-react'

/* ── Floating Live Panel ── */
function LivePanel() {
  const [winProb, setWinProb] = useState(67)
  const [runs, setRuns] = useState(164)
  const [wickets, setWickets] = useState(3)
  const [overs, setOvers] = useState(18.4)

  // Simulate live data ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setWinProb(prev => Math.min(95, Math.max(30, prev + (Math.random() - 0.48) * 4)))
      setRuns(prev => prev + Math.floor(Math.random() * 3))
      setOvers(prev => parseFloat((prev + 0.1).toFixed(1)) >= 20 ? 18.4 : parseFloat((prev + 0.1).toFixed(1)))
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const prob = Math.round(winProb)

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: 1.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card float-animation"
      style={{
        position: 'absolute',
        right: '5%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 260,
        padding: '20px',
        zIndex: 20,
        border: '1px solid rgba(14,165,233,0.2)',
        boxShadow: '0 0 60px rgba(14,165,233,0.12), 0 20px 60px rgba(0,0,0,0.5)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="live-dot" />
            <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', color: '#ef4444' }}>LIVE</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', color: '#f0f4ff' }}>
            CSK vs RCB
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: '#f0f4ff' }}>
            {runs}/{wickets}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>{overs} overs</div>
        </div>
      </div>

      {/* Win Probability Bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span style={{ fontSize: '0.68rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>WIN PROBABILITY</span>
          <span style={{ fontSize: '0.68rem', color: '#0ea5e9', fontWeight: 700 }}>AI</span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${prob}%` }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(to right, #0ea5e9, #10b981)',
              borderRadius: 3,
            }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#0ea5e9' }}>CSK {prob}%</span>
          <span style={{ fontSize: '0.68rem', color: 'var(--color-text-secondary)' }}>RCB {100 - prob}%</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        {[
          { label: 'Run Rate', value: '8.91', icon: <TrendingUp size={10} /> },
          { label: 'Required', value: '11.4', icon: <Activity size={10} /> },
          { label: 'Pressure', value: 'HIGH', icon: <Zap size={10} /> },
          { label: 'Toss Edge', value: '+12%', icon: <BarChart3 size={10} /> },
        ].map(stat => (
          <div
            key={stat.label}
            style={{
              background: 'rgba(14,165,233,0.06)',
              border: '1px solid rgba(14,165,233,0.12)',
              borderRadius: 8,
              padding: '8px 10px',
            }}
          >
            <div className="flex items-center gap-1 mb-1" style={{ color: 'var(--color-text-secondary)' }}>
              {stat.icon}
              <span style={{ fontSize: '0.6rem', letterSpacing: '0.06em', fontWeight: 600 }}>{stat.label}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.85rem', color: '#f0f4ff' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* AI Prediction */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(14,165,233,0.12), rgba(16,185,129,0.06))',
          border: '1px solid rgba(14,165,233,0.2)',
          borderRadius: 10,
          padding: '10px 12px',
        }}
      >
        <div style={{ fontSize: '0.6rem', color: '#10b981', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 3 }}>
          ◆ AI PREDICTION
        </div>
        <div style={{ fontSize: '0.75rem', color: '#f0f4ff', fontWeight: 600, lineHeight: 1.4 }}>
          CSK projected to win by 18 runs. Key threat: Kohli next.
        </div>
      </div>
    </motion.div>
  )
}

/* ── Particle Dot ── */
function Particle({ delay, x, y, size }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: Math.random() > 0.5 ? '#0ea5e9' : '#10b981',
        opacity: 0,
        filter: 'blur(0.5px)',
      }}
      animate={{
        opacity: [0, 0.7, 0],
        scale: [0, 1, 0],
        y: [0, -40],
      }}
      transition={{
        delay,
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        ease: 'easeOut',
      }}
    />
  )
}

/* ── Main Hero ── */
const HeroSection = forwardRef(function HeroSection(_, ref) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 4,
    size: Math.random() * 3 + 1,
  }))

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Video Background ── */}
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/videos/poster.jpg"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        >
          <source src="/videos/cricket-hero.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay layers */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(2,4,9,0.55) 0%, rgba(2,4,9,0.4) 40%, rgba(2,4,9,0.75) 80%, rgba(2,4,9,1) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 30% 50%, rgba(14,165,233,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 40% 40% at 70% 30%, rgba(16,185,129,0.05) 0%, transparent 60%)',
        }} />
      </motion.div>

      {/* ── Particle Layer ── */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {particles.map(p => (
          <Particle key={p.id} {...p} />
        ))}
        {/* Animated scan line */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, overflow: 'hidden', height: '100%' }}>
          <div className="scan-line" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
        </div>
      </div>

      {/* ── Grid Overlay ── */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* ── Content ── */}
      <motion.div
        style={{ opacity }}
        className="container-max relative z-10 w-full"
      >
        <div style={{ maxWidth: 780, paddingTop: '80px' }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-8"
            style={{
              background: 'rgba(14,165,233,0.1)',
              border: '1px solid rgba(14,165,233,0.25)',
              borderRadius: '100px',
              padding: '6px 16px 6px 10px',
            }}
          >
            <span className="live-dot" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#38bdf8', letterSpacing: '0.06em' }}>
              REAL-TIME AI CRICKET INTELLIGENCE
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-display text-hero mb-6"
            style={{ color: '#f0f4ff' }}
          >
            WHERE DATA MEETS{' '}
            <span className="gradient-text-premium text-glow-blue">
              CRICKETING
            </span>
            <br />
            <span className="gradient-text-emerald">EXCELLENCE</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.7,
              maxWidth: 620,
              marginBottom: '2.5rem',
            }}
          >
            AI-powered cricket intelligence platform delivering{' '}
            <span style={{ color: '#38bdf8', fontWeight: 500 }}>predictive analytics</span>,{' '}
            player insights, match forecasting,{' '}
            <span style={{ color: '#34d399', fontWeight: 500 }}>anomaly detection</span>, and strategic dominance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <a href="#analytics" className="btn-primary flex items-center gap-2" style={{ textDecoration: 'none' }}>
              <BarChart3 size={16} />
              Explore Analytics
            </a>
            <a href="#live-match" className="btn-ghost flex items-center gap-2" style={{ textDecoration: 'none' }}>
              <Play size={16} />
              View Match Intelligence
            </a>
          </motion.div>

          {/* Micro Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap gap-8"
          >
            {[
              { value: '98.2%', label: 'Prediction Accuracy' },
              { value: '2.1M+', label: 'Balls Analyzed' },
              { value: '340+', label: 'Players Tracked' },
              { value: '<50ms', label: 'Real-time Latency' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.5rem',
                  color: '#f0f4ff',
                  letterSpacing: '-0.02em',
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Floating Live Panel ── */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{ zIndex: 20 }}>
        <div style={{ position: 'relative', height: '100%', maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <LivePanel />
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
          EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} color="var(--color-text-muted)" />
        </motion.div>
      </motion.div>
    </section>
  )
})

export default HeroSection
