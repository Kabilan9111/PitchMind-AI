import { useRef, useEffect, lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrollStore } from './useScrollStore'
import { ChevronDown, Zap, Activity, Brain } from 'lucide-react'

/* ─── Lazy-load the heavy WebGL canvas ──────────────── */
const WebGLScene = lazy(() => import('./WebGLScene'))

/* ─── Utility ───────────────────────────────────────── */
const lerp01 = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)))

/* ═══════════════════════════════════════════════════════
   HERO CONTENT — always visible at page load
   Cricket ball is the background; this is the foreground.
   No conditional rendering. No Framer Motion initial opacity.
   Uses CSS keyframe animations for entrance only.
═══════════════════════════════════════════════════════ */
function HeroContent({ progress }) {
  /* Fade + slide up as user scrolls into the cinematic sequence */
  const opacity  = Math.max(0, 1 - progress / 0.16)
  const translateY = progress * -48   /* parallax: content moves up */

  return (
    <div
      style={{
        /* Fill the sticky viewport, sit above the canvas */
        position:  'absolute',
        top:       0,
        left:      0,
        right:     0,
        bottom:    0,
        zIndex:    20,

        /* Layout */
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        textAlign:      'center',
        padding:        '80px 24px 72px',

        /* Driven purely by scroll — no Framer Motion here */
        opacity,
        transform:    `translateY(${translateY}px)`,
        pointerEvents: opacity < 0.05 ? 'none' : 'auto',

        /* Smooth out the parallax */
        willChange: 'transform, opacity',
      }}
    >

      {/* ── Live badge ─────────────────────────────────── */}
      <div style={{ animation: 'pmFadeDown 0.5s 0.05s both', marginBottom: 28 }}>
        <div style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            8,
          padding:        '7px 18px',
          background:     'rgba(14,165,233,0.12)',
          border:         '1px solid rgba(14,165,233,0.35)',
          borderRadius:   100,
        }}>
          <span style={{
            width:        6,
            height:       6,
            borderRadius: '50%',
            background:   '#10b981',
            boxShadow:    '0 0 8px #10b981',
            display:      'block',
            animation:    'pmPulse 1.6s ease-in-out infinite',
          }} />
          <span style={{
            fontSize:      '0.65rem',
            fontWeight:    700,
            letterSpacing: '0.13em',
            color:         '#7dd3fc',
          }}>
            LIVE · AI CRICKET INTELLIGENCE
          </span>
        </div>
      </div>

      {/* ── Main headline ──────────────────────────────── */}
      <h1
        style={{
          animation:     'pmFadeUp 0.7s 0.15s both',
          fontFamily:    'Outfit, sans-serif',
          fontWeight:    900,
          fontSize:      'clamp(2.4rem, 7.5vw, 5.2rem)',
          letterSpacing: '-0.04em',
          lineHeight:    1.03,
          color:         '#f0f4ff',
          maxWidth:      880,
          margin:        0,
        }}
      >
        The AI That{' '}
        <span style={{
          background:           'linear-gradient(90deg, #0ea5e9 0%, #10b981 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor:  'transparent',
          backgroundClip:       'text',
        }}>
          Thinks Cricket
        </span>
      </h1>

      {/* ── Sub-headline ───────────────────────────────── */}
      <p
        style={{
          animation:  'pmFadeUp 0.7s 0.28s both',
          marginTop:  20,
          color:      '#94a3b8',
          fontSize:   'clamp(0.95rem, 2.2vw, 1.12rem)',
          lineHeight: 1.68,
          maxWidth:   520,
          marginBottom: 0,
        }}
      >
        Real-time ball telemetry. Predictive match analytics.
        Tactical field intelligence — powered by artificial intelligence.
      </p>

      {/* ── CTA row ────────────────────────────────────── */}
      <div
        style={{
          animation:      'pmFadeUp 0.6s 0.42s both',
          marginTop:      36,
          display:        'flex',
          gap:            14,
          flexWrap:       'wrap',
          justifyContent: 'center',
        }}
      >
        {/* Primary */}
        <a
          href="#live-match"
          style={{
            display:        'inline-flex',
            alignItems:     'center',
            gap:            8,
            padding:        '14px 32px',
            background:     'linear-gradient(135deg, #0ea5e9, #0284c7)',
            color:          '#ffffff',
            borderRadius:   100,
            fontFamily:     'Outfit, sans-serif',
            fontWeight:     700,
            fontSize:       '0.93rem',
            letterSpacing:  '0.02em',
            textDecoration: 'none',
            boxShadow:      '0 0 28px rgba(14,165,233,0.45)',
            transition:     'transform 0.2s, box-shadow 0.2s',
            whiteSpace:     'nowrap',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform  = 'translateY(-2px) scale(1.03)'
            e.currentTarget.style.boxShadow  = '0 8px 48px rgba(14,165,233,0.6)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform  = 'translateY(0) scale(1)'
            e.currentTarget.style.boxShadow  = '0 0 28px rgba(14,165,233,0.45)'
          }}
        >
          <Zap size={15} />
          Explore Analytics
        </a>

        {/* Secondary */}
        <a
          href="#players"
          style={{
            display:        'inline-flex',
            alignItems:     'center',
            gap:            8,
            padding:        '14px 32px',
            background:     'rgba(255,255,255,0.05)',
            color:          '#e2e8f0',
            border:         '1px solid rgba(255,255,255,0.15)',
            borderRadius:   100,
            fontFamily:     'Outfit, sans-serif',
            fontWeight:     600,
            fontSize:       '0.93rem',
            textDecoration: 'none',
            backdropFilter: 'blur(16px)',
            transition:     'border-color 0.2s, background 0.2s, transform 0.2s',
            whiteSpace:     'nowrap',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(14,165,233,0.55)'
            e.currentTarget.style.background  = 'rgba(14,165,233,0.09)'
            e.currentTarget.style.transform   = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            e.currentTarget.style.background  = 'rgba(255,255,255,0.05)'
            e.currentTarget.style.transform   = 'translateY(0)'
          }}
        >
          <Activity size={15} />
          View Match Intelligence
        </a>
      </div>

      {/* ── Live stat chips ────────────────────────────── */}
      <div
        style={{
          animation:      'pmFadeUp 0.6s 0.58s both',
          marginTop:      48,
          display:        'flex',
          gap:            40,
          flexWrap:       'wrap',
          justifyContent: 'center',
        }}
      >
        {[
          { val: '142',   unit: 'KPH', label: 'Ball Speed' },
          { val: '94.7',  unit: '%',   label: 'AI Accuracy' },
          { val: '1,840', unit: 'RPM', label: 'Spin Rate'  },
        ].map((s) => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily:         'Space Grotesk, monospace',
              fontWeight:         800,
              fontSize:           '1.45rem',
              color:              '#0ea5e9',
              textShadow:         '0 0 20px rgba(14,165,233,0.5)',
              fontVariantNumeric: 'tabular-nums',
            }}>
              {s.val}
              <span style={{ fontSize: '0.68rem', color: '#475569', marginLeft: 4, fontWeight: 600 }}>
                {s.unit}
              </span>
            </div>
            <div style={{ fontSize: '0.58rem', color: '#475569', letterSpacing: '0.08em', marginTop: 3 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* ── Scroll hint ────────────────────────────────── */}
      <div style={{
        position:       'absolute',
        bottom:         '5%',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        gap:            6,
        animation:      'pmFadeIn 0.8s 1.1s both',
        pointerEvents:  'none',
      }}>
        <span style={{ fontSize: '0.55rem', letterSpacing: '0.16em', color: '#1e293b', fontWeight: 700 }}>
          SCROLL TO EXPERIENCE
        </span>
        <ChevronDown size={13} color="#1e293b" style={{ animation: 'pmBounce 1.8s ease-in-out infinite' }} />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   TELEMETRY OVERLAY — Scene 2 (23–57%)
═══════════════════════════════════════════════════════ */
const TELEMETRY = [
  { label: 'BALL SPEED',    value: '142',   unit: 'KPH', color: '#0ea5e9' },
  { label: 'SPIN RATE',     value: '1,840', unit: 'RPM', color: '#10b981' },
  { label: 'IMPACT FORCE',  value: '2.4',   unit: 'kN',  color: '#0ea5e9' },
  { label: 'TRAJ ACCURACY', value: '94.7',  unit: '%',   color: '#8b5cf6' },
  { label: 'SEAM ANGLE',    value: '18.3',  unit: '°',   color: '#10b981' },
  { label: 'AI CONFIDENCE', value: '98.1',  unit: '%',   color: '#0ea5e9' },
]

function TelemetryPanel({ stat, i, dir }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: dir === 'left' ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: dir === 'left' ? -24 : 24 }}
      transition={{ delay: i * 0.09, duration: 0.38 }}
      style={{
        padding:     '10px 16px',
        background:  'rgba(2,4,9,0.82)',
        backdropFilter: 'blur(16px)',
        border:      `1px solid ${stat.color}22`,
        borderLeft:  dir === 'left'  ? `2px solid ${stat.color}` : undefined,
        borderRight: dir === 'right' ? `2px solid ${stat.color}` : undefined,
        borderRadius: 4,
        minWidth:    148,
        textAlign:   dir === 'right' ? 'right' : 'left',
      }}
    >
      <div style={{ fontSize: '0.5rem', letterSpacing: '0.14em', color: '#475569', fontWeight: 700 }}>
        {stat.label}
      </div>
      <div style={{
        display:        'flex',
        alignItems:     'baseline',
        gap:            4,
        marginTop:      3,
        justifyContent: dir === 'right' ? 'flex-end' : 'flex-start',
      }}>
        <span style={{
          fontFamily:  'Space Grotesk, monospace',
          fontWeight:  800,
          fontSize:    '1.4rem',
          color:       stat.color,
          textShadow:  `0 0 12px ${stat.color}55`,
        }}>{stat.value}</span>
        <span style={{ fontSize: '0.57rem', color: '#64748b', fontWeight: 600 }}>{stat.unit}</span>
      </div>
      <div style={{ marginTop: 5, height: 1.5, background: 'rgba(255,255,255,0.05)', borderRadius: 1 }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${52 + i * 9}%` }}
          transition={{ delay: 0.28 + i * 0.07, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height:      '100%',
            background:  stat.color,
            borderRadius: 1,
            marginLeft:  dir === 'right' ? 'auto' : 0,
          }}
        />
      </div>
    </motion.div>
  )
}

function TelemetryOverlay({ progress }) {
  const on = progress >= 0.23 && progress <= 0.57
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="telemetry"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}
        >
          <div style={{ position: 'absolute', left: '4%', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {TELEMETRY.slice(0, 3).map((s, i) => <TelemetryPanel key={s.label} stat={s} i={i} dir="left" />)}
          </div>
          <div style={{ position: 'absolute', right: '4%', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {TELEMETRY.slice(3).map((s, i) => <TelemetryPanel key={s.label} stat={s} i={i} dir="right" />)}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ delay: 0.28, duration: 0.45 }}
            style={{ position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}
          >
            <div style={{ fontSize: '0.57rem', letterSpacing: '0.17em', color: '#0ea5e9', fontWeight: 700, marginBottom: 7 }}>
              ◆ AI TELEMETRY ACTIVE ◆
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#10b981', display: 'block', animation: 'pmPulse 1.2s infinite' }} />
              <span style={{ fontSize: '0.59rem', color: '#64748b', letterSpacing: '0.09em' }}>DECODING DELIVERY PATTERN</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ═══════════════════════════════════════════════════════
   STRATEGIC OVERLAY — Scene 3 (57–83%)
═══════════════════════════════════════════════════════ */
function StrategicOverlay({ progress }) {
  const on = progress >= 0.57 && progress <= 0.83
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="strategic"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{ position: 'absolute', inset: 0, zIndex: 15, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: 'center', marginBottom: 28 }}
          >
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.18em', color: '#0ea5e9', fontWeight: 700, marginBottom: 13 }}>◆ THE STRATEGIC EDGE</div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 5vw, 3.4rem)', letterSpacing: '-0.03em', color: '#f0f4ff', lineHeight: 1.08, marginBottom: 10 }}>
              UNCOVER THE{' '}
              <span style={{ background: 'linear-gradient(90deg,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>EDGE.</span>
            </div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(1.1rem, 3vw, 2rem)', color: '#64748b' }}>MASTER THE GAME.</div>
          </motion.div>

          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['ANALYZE.', 'ADAPT.', 'DOMINATE.'].map((word, i) => (
              <motion.div
                key={word}
                initial={{ opacity: 0, scale: 0.78, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.22 + i * 0.16, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(0.9rem, 2.2vw, 1.45rem)', letterSpacing: '0.1em', color: i === 2 ? '#0ea5e9' : '#f0f4ff', padding: '8px 22px', border: `1px solid ${i === 2 ? 'rgba(14,165,233,0.4)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 4, background: i === 2 ? 'rgba(14,165,233,0.07)' : 'rgba(255,255,255,0.02)', backdropFilter: 'blur(8px)' }}
              >
                {word}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ═══════════════════════════════════════════════════════
   END SLATE — Scene 4 (83–100%)
═══════════════════════════════════════════════════════ */
function EndSlate({ progress }) {
  const on    = progress >= 0.83
  const localP = lerp01(progress, 0.83, 1.0)
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="endslate"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'absolute', inset: 0, zIndex: 15, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `rgba(2,4,9,${localP * 0.45})`, pointerEvents: 'none' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}
          >
            <div style={{ width: 46, height: 46, borderRadius: 12, background: 'linear-gradient(135deg,#0ea5e9,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 28px rgba(14,165,233,0.45)' }}>
              <Brain size={22} color="#fff" strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '1.6rem', letterSpacing: '-0.03em', background: 'linear-gradient(135deg,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>PitchMind AI</div>
              <div style={{ fontSize: '0.58rem', color: '#475569', letterSpacing: '0.09em', fontWeight: 600 }}>CRICKET INTELLIGENCE PLATFORM</div>
            </div>
          </motion.div>
          {localP > 0.45 && (
            <div style={{ fontSize: '0.58rem', color: '#1e293b', letterSpacing: '0.13em', fontWeight: 600 }}>
              ↓ SCROLL TO EXPLORE
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ═══════════════════════════════════════════════════════
   IMPACT FLASH — brief flash at ~10-14% scroll
═══════════════════════════════════════════════════════ */
function ImpactFlash({ progress }) {
  const t = lerp01(progress, 0.10, 0.14)
  const op = Math.sin(t * Math.PI) * 0.65
  if (op < 0.01) return null
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 18, pointerEvents: 'none',
      background: `radial-gradient(circle at 50% 45%, rgba(14,165,233,${op}) 0%, rgba(255,255,255,${op * 0.2}) 18%, transparent 55%)`,
      mixBlendMode: 'screen',
    }} />
  )
}

/* ═══════════════════════════════════════════════════════
   PROGRESS BAR — F1-style bottom indicator
═══════════════════════════════════════════════════════ */
function ProgressBar({ progress }) {
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.04)', zIndex: 25, pointerEvents: 'none' }}>
      <div style={{ height: '100%', background: 'linear-gradient(90deg,#0ea5e9,#10b981)', width: `${progress * 100}%`, transition: 'width 0.08s linear' }} />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   SCENE INDICATOR — top-right pip dots
═══════════════════════════════════════════════════════ */
const SCENES = [
  { from: 0,    to: 0.23, label: 'THE PERFECT STRIKE'  },
  { from: 0.23, to: 0.57, label: 'DECODING THE MOMENT' },
  { from: 0.57, to: 0.83, label: 'THE STRATEGIC EDGE'  },
  { from: 0.83, to: 1,    label: 'THE GATEWAY'          },
]

function SceneIndicator({ progress }) {
  const active = SCENES.find((s) => progress >= s.from && progress < s.to) ?? SCENES[3]
  return (
    <div style={{ position: 'absolute', top: 76, right: 18, zIndex: 25, pointerEvents: 'none', textAlign: 'right' }}>
      <div style={{ fontSize: '0.48rem', letterSpacing: '0.13em', color: '#1e293b', fontWeight: 700 }}>{active.label}</div>
      <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', marginTop: 5 }}>
        {SCENES.map((s, i) => (
          <div key={i} style={{ width: 20, height: 1.5, borderRadius: 1, background: progress >= s.to ? '#1e3a5f' : active === s ? '#0ea5e9' : '#0f172a', transition: 'background 0.3s' }} />
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   WEBGL FALLBACK SPINNER
═══════════════════════════════════════════════════════ */
function CanvasFallback() {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020409' }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid rgba(14,165,233,0.25)', borderTopColor: '#0ea5e9', animation: 'pmSpin 0.75s linear infinite' }} />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════ */
export default function CinematicHero() {
  const sectionRef  = useRef(null)
  const progress    = useScrollStore((s) => s.progress)
  const setProgress = useScrollStore((s) => s.setProgress)
  const setMouse    = useScrollStore((s) => s.setMouse)

  /* ── Scroll driver ─────────────────────────────────── */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const tick = () => {
      const rect        = el.getBoundingClientRect()
      const totalScroll = el.offsetHeight - window.innerHeight
      const scrolled    = Math.max(0, -rect.top)
      setProgress(Math.min(1, scrolled / totalScroll))
    }

    window.addEventListener('scroll', tick, { passive: true })
    tick() /* initialize immediately */
    return () => window.removeEventListener('scroll', tick)
  }, [setProgress])

  /* ── Mouse → WebGL lighting ────────────────────────── */
  const onMouseMove = (e) => {
    setMouse(
      (e.clientX / window.innerWidth)  * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1,
    )
  }

  return (
    <section
      ref={sectionRef}
      id="cinematic-hero"
      aria-label="PitchMind AI cinematic hero"
      onMouseMove={onMouseMove}
      style={{ height: '500vh', position: 'relative' }}
    >
      {/* ─── Sticky viewport (100 vh tall, pins while scrolling 500 vh) ─── */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#020409' }}>

        {/* LAYER 0 — WebGL canvas (background, pointer-events disabled) */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}>
          <Suspense fallback={<CanvasFallback />}>
            <WebGLScene />
          </Suspense>
        </div>

        {/* LAYER 1 — Edge vignette (improves text legibility) */}
        <div style={{
          position:       'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex:         1,
          background:     'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(2,4,9,0.72) 100%)',
          pointerEvents:  'none',
        }} />

        {/* LAYER 2 — Hero headline + CTAs (always visible at load, z=20) */}
        <HeroContent progress={progress} />

        {/* LAYER 3 — Cinematic scene overlays (appear at scroll %) */}
        <ImpactFlash      progress={progress} />
        <TelemetryOverlay progress={progress} />
        <StrategicOverlay progress={progress} />
        <EndSlate         progress={progress} />

        {/* LAYER 4 — UI chrome (progress bar + scene dots) */}
        <ProgressBar    progress={progress} />
        <SceneIndicator progress={progress} />
      </div>

      {/* Global CSS keyframe animations — defined once here */}
      <style>{`
        @keyframes pmFadeUp   { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pmFadeDown { from { opacity:0; transform:translateY(-14px)} to { opacity:1; transform:translateY(0) } }
        @keyframes pmFadeIn   { from { opacity:0 } to { opacity:1 } }
        @keyframes pmBounce   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
        @keyframes pmSpin     { to { transform:rotate(360deg) } }
        @keyframes pmPulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.35;transform:scale(.8)} }
      `}</style>
    </section>
  )
}
