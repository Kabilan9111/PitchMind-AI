import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

/* ── Reference-matched analytics card styles ── */
const CARD_STYLE = {
  background: 'rgba(6,11,26,0.75)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: 10,
  padding: '14px 18px',
  marginBottom: 8,
}

/* Mini sparkline SVG */
function Sparkline({ color = '#0ea5e9' }) {
  return (
    <svg width="64" height="22" viewBox="0 0 64 22" fill="none" style={{ opacity: 0.7 }}>
      <polyline
        points="0,18 8,14 16,16 24,8 32,12 40,6 48,10 56,4 64,8"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round"
      />
    </svg>
  )
}

/* Circular gauge */
function CircularGauge({ value = 75, color = '#0ea5e9' }) {
  const r = 14
  const circ = 2 * Math.PI * r
  const dash = (value / 100) * circ
  return (
    <svg width="38" height="38" viewBox="0 0 38 38">
      <circle cx="19" cy="19" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
      <circle cx="19" cy="19" r={r} fill="none" stroke={color} strokeWidth="2.5"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
        transform="rotate(-90 19 19)" style={{ transition: 'stroke-dasharray 1s ease' }}
      />
    </svg>
  )
}

/* Analytics card — BALL SPEED */
function BallSpeedCard() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.52rem', letterSpacing: '0.16em', color: '#64748b', fontWeight: 600, marginBottom: 4 }}>BALL SPEED</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.9rem', color: '#f0f4ff', lineHeight: 1 }}>142.6</span>
          <span style={{ fontSize: '0.6rem', color: '#64748b', marginLeft: 5 }}>km/h</span>
        </div>
        <Sparkline color="#0ea5e9" />
      </div>
    </div>
  )
}

/* Analytics card — SPIN RATE */
function SpinRateCard() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.52rem', letterSpacing: '0.16em', color: '#64748b', fontWeight: 600, marginBottom: 4 }}>SPIN RATE</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.9rem', color: '#f0f4ff', lineHeight: 1 }}>2150</span>
          <span style={{ fontSize: '0.6rem', color: '#64748b', marginLeft: 5 }}>RPM</span>
        </div>
        <CircularGauge value={72} color="#0ea5e9" />
      </div>
    </div>
  )
}

/* Analytics card — IMPACT FORCE */
function ImpactForceCard() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.52rem', letterSpacing: '0.16em', color: '#64748b', fontWeight: 600, marginBottom: 4 }}>IMPACT FORCE</div>
      <div>
        <span style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.9rem', color: '#f0f4ff', lineHeight: 1 }}>1.28</span>
        <span style={{ fontSize: '0.6rem', color: '#64748b', marginLeft: 5 }}>kN</span>
      </div>
    </div>
  )
}

/* Analytics card — WIN PROBABILITY */
function WinProbCard() {
  return (
    <div style={{ ...CARD_STYLE, marginBottom: 0 }}>
      <div style={{ fontSize: '0.52rem', letterSpacing: '0.16em', color: '#64748b', fontWeight: 600, marginBottom: 10 }}>WIN PROBABILITY</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
        <div>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.6rem', color: '#f59e0b', lineHeight: 1 }}>65%</span>
          <div style={{ fontSize: '0.52rem', color: '#f59e0b', fontWeight: 600, marginTop: 2 }}>CSK</div>
        </div>
        <div>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.6rem', color: '#ef4444', lineHeight: 1 }}>35%</span>
          <div style={{ fontSize: '0.52rem', color: '#ef4444', fontWeight: 600, marginTop: 2 }}>RCB</div>
        </div>
      </div>
      {/* Probability bar */}
      <div style={{ height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 2, overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: '65%', background: '#f59e0b', borderRadius: '2px 0 0 2px' }} />
        <div style={{ width: '35%', background: '#ef4444', borderRadius: '0 2px 2px 0' }} />
      </div>
      <Sparkline color="#f59e0b" />
    </div>
  )
}

export default function HeroSection() {
  const sectionRef  = useRef(null)
  const textRef     = useRef(null)
  const cardsRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        y: -50, opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: '60% top', scrub: 1.8 },
      })
      gsap.to(cardsRef.current, {
        y: -30, opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: '50% top', scrub: 1.5 },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#060b1a', minHeight: 600 }}
    >
      {/* ── High-fidelity static background image ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'url(/images/hero-batsman.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 20%',
        opacity: 0.85
      }} />

      {/* ── Left gradient veil for text legibility ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(105deg, rgba(6,11,26,0.97) 0%, rgba(6,11,26,0.82) 38%, rgba(6,11,26,0.30) 65%, transparent 100%)',
      }} />
      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '28%', zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to top, #060b1a 0%, transparent 100%)',
      }} />

      {/* ── LEFT — headline & CTAs ── */}
      <div
        ref={textRef}
        style={{
          position: 'absolute', left: '5%', top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10, maxWidth: 480,
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: '0.62rem', letterSpacing: '0.18em', color: '#4d9fff', fontWeight: 600 }}>
            AI-POWERED CRICKET INTELLIGENCE
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(3.8rem, 8.5vw, 7.5rem)',
            letterSpacing: '-0.03em',
            lineHeight: 0.9,
            color: '#ffffff',
            margin: 0,
            textTransform: 'uppercase',
          }}
        >
          THE GAME.
          <br />REVEALED.
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36 }}
          style={{ marginTop: 22, fontSize: 'clamp(0.82rem, 1.4vw, 0.95rem)', lineHeight: 1.65, color: '#8899aa', maxWidth: 320 }}
        >
          AI-powered cricket intelligence for teams, analysts, coaches and fans.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: 30, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}
        >
          <a href="#features"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 26px',
              background: '#1a6eff',
              color: '#fff',
              borderRadius: 6,
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              textTransform: 'uppercase',
              boxShadow: '0 0 24px rgba(26,110,255,0.45)',
              transition: 'background 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background='#0052e0'; e.currentTarget.style.boxShadow='0 0 36px rgba(26,110,255,0.65)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background='#1a6eff'; e.currentTarget.style.boxShadow='0 0 24px rgba(26,110,255,0.45)' }}
          >
            Explore Analytics <ArrowRight size={14} />
          </a>
          <a href="#ball"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 22px',
              background: 'rgba(255,255,255,0.06)',
              color: '#c0cce0',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 6,
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: '0.82rem',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor='rgba(255,255,255,0.25)'; e.currentTarget.style.background='rgba(255,255,255,0.1)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; e.currentTarget.style.background='rgba(255,255,255,0.06)' }}
          >
            <Play size={13} fill="currentColor" /> Watch Trailer
          </a>
        </motion.div>
      </div>

      {/* ── RIGHT — analytics cards stack ── */}
      <div
        ref={cardsRef}
        style={{
          position: 'absolute', right: '2.5%', top: '12%',
          zIndex: 10, width: 220,
        }}
      >
        {[BallSpeedCard, SpinRateCard, ImpactForceCard, WinProbCard].map((Card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card />
          </motion.div>
        ))}
      </div>

      {/* ── Scroll indicator (left edge) ── */}
      <div style={{
        position: 'absolute', left: '1.4%', top: '50%', transform: 'translateY(-50%)',
        zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        opacity: 0.4,
      }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            width: 3, height: i === 1 ? 16 : 8, borderRadius: 2,
            background: i === 1 ? '#1a6eff' : '#334155',
          }} />
        ))}
        <span style={{
          fontSize: '0.46rem', letterSpacing: '0.18em', color: '#475569',
          fontWeight: 600, writingMode: 'vertical-lr', marginTop: 4,
        }}>SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}
