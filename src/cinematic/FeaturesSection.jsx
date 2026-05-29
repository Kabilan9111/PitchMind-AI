import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronRight } from 'lucide-react'

const CARD_STYLE = {
  background: '#040814',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: 12,
  padding: '24px',
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  height: 340,
}

/* Card 1: Player Intelligence */
function CardPlayer() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.6rem', color: '#4d9fff', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>PLAYER INTELLIGENCE</div>
      <div style={{ fontSize: '0.85rem', color: '#8899aa', lineHeight: 1.4, marginBottom: 'auto', maxWidth: 180 }}>Deep player insights that go beyond stats.</div>
      
      <div style={{ marginTop: 'auto', position: 'relative', zIndex: 2 }}>
        <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 600, marginBottom: 2 }}>V. KOHLI</div>
        <div style={{ fontSize: '0.55rem', color: '#ef4444', fontWeight: 600, marginBottom: 6 }}>RCB</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '1.8rem', fontWeight: 800, color: '#f0f4ff' }}>93*</span>
          <span style={{ fontSize: '0.75rem', color: '#8899aa' }}>(52)</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: '0.5rem', color: '#64748b', letterSpacing: '0.1em' }}>STRIKE RATE</div>
          <div style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '1.2rem', fontWeight: 700, color: '#f0f4ff' }}>178.8</div>
        </div>
      </div>
      {/* Decorative gradient for player image placeholder */}
      <div style={{ position: 'absolute', bottom: -20, right: -20, width: 200, height: 200, background: 'radial-gradient(circle at bottom right, rgba(239,68,68,0.2), transparent 70%)', zIndex: 1 }} />
      {/* Mock player silhouette */}
      <div style={{ position: 'absolute', bottom: 0, right: -10, width: 140, height: 180, background: 'linear-gradient(to top, #000, transparent)', zIndex: 1 }} />
    </div>
  )
}

/* Card 2: Match Predictions */
function CardPredictions() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.6rem', color: '#4d9fff', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>MATCH PREDICTIONS</div>
      <div style={{ fontSize: '0.85rem', color: '#8899aa', lineHeight: 1.4, marginBottom: 'auto', maxWidth: 180 }}>AI-powered predictions you can trust.</div>
      
      <div style={{ marginTop: 'auto' }}>
        <div style={{ fontSize: '0.5rem', color: '#64748b', letterSpacing: '0.1em', marginBottom: 8 }}>WIN PROBABILITY</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: '0.65rem', color: '#f59e0b', fontWeight: 600 }}>CSK</div>
            <div style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '1.8rem', fontWeight: 800, color: '#f0f4ff', lineHeight: 1 }}>65%</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.65rem', color: '#ef4444', fontWeight: 600 }}>RCB</div>
            <div style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '1.8rem', fontWeight: 800, color: '#f0f4ff', lineHeight: 1 }}>35%</div>
          </div>
        </div>
        {/* Mock line chart */}
        <div style={{ height: 40, width: '100%', position: 'relative' }}>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
            {/* RCB line */}
            <polyline points="0,35 20,30 40,32 60,38 80,30 100,25" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0,35 L20,30 L40,32 L60,38 L80,30 L100,25 L100,40 L0,40 Z" fill="rgba(239,68,68,0.1)" />
            {/* CSK line */}
            <polyline points="0,20 20,15 40,20 60,10 80,15 100,5" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0,20 L20,15 L40,20 L60,10 L80,15 L100,5 L100,40 L0,40 Z" fill="rgba(245,158,11,0.1)" />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* Card 3: Heatmaps & Analytics */
function CardHeatmaps() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.6rem', color: '#4d9fff', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>HEATMAPS & ANALYTICS</div>
      <div style={{ fontSize: '0.85rem', color: '#8899aa', lineHeight: 1.4, marginBottom: 'auto', maxWidth: 180 }}>Visualize patterns.<br/>Find weaknesses.</div>
      
      {/* Mock 3D pitch heatmap */}
      <div style={{ marginTop: 'auto', position: 'relative', height: 160, margin: '0 -24px -24px -24px' }}>
        <div style={{
          position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%) perspective(400px) rotateX(60deg)',
          width: 140, height: 260, background: '#111b2b', border: '1px solid #1e293b',
          backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(239,68,68,0.8) 0%, transparent 40%), radial-gradient(circle at 30% 60%, rgba(245,158,11,0.7) 0%, transparent 40%), radial-gradient(circle at 70% 70%, rgba(16,185,129,0.5) 0%, transparent 40%)'
        }} />
        {/* floating tools */}
        <div style={{ position: 'absolute', right: 20, top: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ width: 24, height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.1)' }} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* Card 4: Fantasy AI Engine */
function CardFantasy() {
  return (
    <div style={CARD_STYLE}>
      <div style={{ fontSize: '0.6rem', color: '#4d9fff', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>FANTASY AI ENGINE</div>
      <div style={{ fontSize: '0.85rem', color: '#8899aa', lineHeight: 1.4, marginBottom: 'auto', maxWidth: 180 }}>Build smarter teams.<br/>Win more.</div>
      
      <div style={{ marginTop: 'auto', position: 'relative', zIndex: 2 }}>
        <div style={{ fontSize: '0.5rem', color: '#64748b', letterSpacing: '0.1em', marginBottom: 4 }}>TOP CAPTAIN PICK</div>
        <div style={{ fontSize: '0.9rem', color: '#f0f4ff', fontWeight: 700, marginBottom: 2 }}>R. JADEJA</div>
        <div style={{ fontSize: '0.55rem', color: '#64748b', fontWeight: 600, marginBottom: 16 }}>CSK • ALL-ROUNDER</div>
        
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '1.8rem', fontWeight: 800, color: '#f0f4ff' }}>9.5</span>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 700 }}>/10</span>
        </div>
        <div style={{ fontSize: '0.5rem', color: '#64748b', letterSpacing: '0.1em' }}>AI RATING</div>
      </div>
      {/* Decorative gradient for player image placeholder */}
      <div style={{ position: 'absolute', bottom: -20, right: -20, width: 200, height: 200, background: 'radial-gradient(circle at bottom right, rgba(245,158,11,0.2), transparent 70%)', zIndex: 1 }} />
      {/* Mock player silhouette */}
      <div style={{ position: 'absolute', bottom: 0, right: -10, width: 140, height: 180, background: 'linear-gradient(to top, #000, transparent)', zIndex: 1 }} />
    </div>
  )
}

export default function FeaturesSection() {
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered card reveal
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="features"
      style={{
        position: 'relative',
        padding: '60px 5% 100px',
        background: '#020712',
        overflow: 'hidden',
      }}
    >
      <div ref={cardsRef} style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        maxWidth: 1400,
        margin: '0 auto',
      }}>
        <div style={{ flex: 1, minWidth: 0 }}><CardPlayer /></div>
        <div style={{ flex: 1, minWidth: 0 }}><CardPredictions /></div>
        <div style={{ flex: 1, minWidth: 0 }}><CardHeatmaps /></div>
        <div style={{ flex: 1, minWidth: 0 }}><CardFantasy /></div>
        
        {/* Next Arrow */}
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, opacity: 0, // Gets animated in with cards
          color: '#8899aa', cursor: 'pointer',
        }}>
          <ChevronRight size={20} />
        </div>
      </div>
    </section>
  )
}
