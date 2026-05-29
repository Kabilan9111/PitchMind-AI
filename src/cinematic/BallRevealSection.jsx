import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronRight } from 'lucide-react'

export default function BallRevealSection() {
  const sectionRef = useRef(null)
  const textRef    = useRef(null)
  const ballRef    = useRef(null)
  const dataRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      })

      /* Ball emerges from darkness */
      tl.fromTo(
        ballRef.current,
        { scale: 0.8, opacity: 0, filter: 'blur(10px)' },
        { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out' },
        0,
      )

      /* Text block staggers in */
      tl.fromTo(
        textRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: 'expo.out' },
        0.3,
      )

      /* Data overlay staggers in */
      tl.fromTo(
        dataRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 1, ease: 'expo.out' },
        0.8,
      )

      /* Parallax ball on scroll */
      gsap.to(ballRef.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="ball"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(180deg, #020712 0%, #060b1a 50%, #020712 100%)',
        overflow: 'hidden',
        padding: '0 5%',
      }}
    >
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr 1fr',
        alignItems: 'center',
      }}>

        {/* ── LEFT: Text side ── */}
        <div ref={textRef} style={{ position: 'relative', zIndex: 2, paddingRight: 40 }}>
          {/* Label */}
          <div style={{ marginBottom: 20 }}>
            <span style={{ fontSize: '0.62rem', letterSpacing: '0.12em', color: '#4d9fff', fontWeight: 600 }}>
              BEYOND THE SCORECARD
            </span>
          </div>

          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 500,
            fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            color: '#f0f4ff',
            marginBottom: 24,
          }}>
            Every ball has a story.<br/>
            We decode it.
          </div>

          <p style={{
            fontSize: '0.95rem',
            lineHeight: 1.6,
            color: '#8899aa',
            marginBottom: 40,
            maxWidth: 320,
          }}>
            Advanced AI models process millions of data points in real time to give you the unseen edge.
          </p>

          <div>
            <a href="#how-it-works" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              color: '#4d9fff',
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: '0.82rem',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              textTransform: 'uppercase',
            }}>
              SEE HOW IT WORKS 
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 20, height: 20, borderRadius: '50%', border: '1px solid rgba(77,159,255,0.4)',
              }}>
                <ChevronRight size={12} />
              </span>
            </a>
          </div>
        </div>

        {/* ── CENTER: 3D ball ── */}
        <div
          ref={ballRef}
          style={{ position: 'relative', height: 600, opacity: 0 }}
        >
          {/* Radial glow behind ball */}
          <div style={{
            position: 'absolute',
            left: '50%', top: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500, height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          <img
            src="/images/ai-ball.png"
            alt="AI Cricket Ball"
            style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'relative', zIndex: 1 }}
          />
        </div>

        {/* ── RIGHT: Data Overlay ── */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div ref={dataRef} style={{
            position: 'relative',
            padding: '40px',
            opacity: 0,
          }}>
            {/* Corner brackets */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, borderTop: '1px solid rgba(255,255,255,0.2)', borderLeft: '1px solid rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: 16, height: 16, borderTop: '1px solid rgba(255,255,255,0.2)', borderRight: '1px solid rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: 16, height: 16, borderBottom: '1px solid rgba(255,255,255,0.2)', borderLeft: '1px solid rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, borderBottom: '1px solid rgba(255,255,255,0.2)', borderRight: '1px solid rgba(255,255,255,0.2)' }} />

            <div style={{ marginBottom: 30 }}>
              <div style={{ fontSize: '0.55rem', color: '#64748b', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 6 }}>TRAJECTORY</div>
              <div style={{ fontSize: '0.85rem', color: '#8899aa', fontWeight: 500, letterSpacing: '0.04em' }}>PREDICTED</div>
            </div>

            <div style={{ marginBottom: 30 }}>
              <div style={{ fontSize: '0.55rem', color: '#64748b', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 6 }}>LENGTH</div>
              <div style={{ fontSize: '0.85rem', color: '#4d9fff', fontWeight: 500, letterSpacing: '0.04em' }}>FULL</div>
            </div>

            <div>
              <div style={{ fontSize: '0.55rem', color: '#64748b', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 6 }}>OUTCOME</div>
              <div style={{ fontSize: '0.85rem', color: '#4d9fff', fontWeight: 600, letterSpacing: '0.04em', lineHeight: 1.4 }}>
                BOUNDARY<br/>(68%)
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
