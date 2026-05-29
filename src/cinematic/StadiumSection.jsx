import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Brain } from 'lucide-react'

/* Reusing the Stadium SVG from previous implementation for the background */
function StadiumViz() {
  return (
    <div style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      backgroundImage: 'url(/images/stadium-bg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: 0.5
    }} />
  )
}

function TeamLogo({ name }) {
  return (
    <div style={{
      width: 60, height: 60,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '0.4rem', color: '#64748b', textAlign: 'center',
      lineHeight: 1.2,
    }}>
      {name}
    </div>
  )
}

export default function StadiumSection() {
  const sectionRef  = useRef(null)
  const contentRef  = useRef(null)
  const footerRef   = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Content reveal */
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        }
      )

      /* Footer reveal */
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 95%', toggleActions: 'play none none reverse' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="stadium"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 600,
        background: 'linear-gradient(180deg, #020712 0%, #030814 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <StadiumViz />
      
      {/* ── Content Center ── */}
      <div
        ref={contentRef}
        style={{
          position: 'relative', zIndex: 10,
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '0.62rem', letterSpacing: '0.18em', color: '#4d9fff', fontWeight: 600, marginBottom: 16 }}>
          ANALYZE. ADAPT. DOMINATE.
        </div>
        
        <h2 style={{
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 300, // Matching the thinner, elegant font from the reference
          fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
          letterSpacing: '0.04em',
          color: '#ffffff',
          margin: '0 0 40px 0',
          textTransform: 'uppercase',
        }}>
          WELCOME TO THE <span style={{ fontWeight: 800 }}>UNSEEN EDGE</span>
        </h2>

        {/* Logo box */}
        <div style={{
          width: 54, height: 54, borderRadius: 12,
          background: 'rgba(26,110,255,0.1)', border: '2px solid #1a6eff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 16,
          boxShadow: '0 0 24px rgba(26,110,255,0.4)',
        }}>
          <Brain size={28} color="#4d9fff" strokeWidth={2.5} />
        </div>

        <div style={{
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 800,
          fontSize: '1.25rem',
          letterSpacing: '-0.02em',
          color: '#ffffff',
          marginBottom: 32,
        }}>
          PITCHMIND <span style={{ color: '#4d9fff' }}>AI</span>
        </div>

        <a href="#features"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 32px',
            background: 'linear-gradient(90deg, #1a6eff, #0044cc)',
            color: '#fff',
            borderRadius: 6,
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 700,
            fontSize: '0.82rem',
            letterSpacing: '0.04em',
            textDecoration: 'none',
            textTransform: 'uppercase',
            boxShadow: '0 0 24px rgba(26,110,255,0.45)',
          }}
        >
          START YOUR JOURNEY <ArrowRight size={14} />
        </a>
      </div>

      {/* ── Footer Logos ── */}
      <div
        ref={footerRef}
        style={{
          position: 'relative', zIndex: 10,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(2,7,18,0.6)',
          backdropFilter: 'blur(10px)',
          padding: '24px 5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontSize: '0.6rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.1em' }}>
          TRUSTED BY
        </div>

        <div style={{ display: 'flex', gap: 32 }}>
          <TeamLogo name="MUMBAI INDIANS" />
          <TeamLogo name="SUPER KINGS" />
          <TeamLogo name="DELHI CAPITALS" />
          <TeamLogo name="RAJASTHAN ROYALS" />
          <TeamLogo name="SUNRISERS" />
        </div>

        <div style={{ fontSize: '0.6rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.1em' }}>
          AND 100+ MORE
        </div>
      </div>
    </section>
  )
}
