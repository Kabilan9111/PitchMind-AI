import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import HeroSection from './HeroSection'
import LiveScoreBar from './LiveScoreBar'
import BallRevealSection from './BallRevealSection'
import FeaturesSection from './FeaturesSection'
import StadiumSection from './StadiumSection'

gsap.registerPlugin(ScrollTrigger)

export default function LandingPage() {
  const lenisRef = useRef(null)

  useEffect(() => {
    /* ── Lenis smooth scroll ── */
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    /* ── Sync GSAP ScrollTrigger with Lenis ── */
    lenis.on('scroll', ScrollTrigger.update)
    const gsapTick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(gsapTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(gsapTick)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div id="landing-root" style={{ background: '#020712', color: '#f0f4ff', overflowX: 'hidden' }}>
      <HeroSection />
      <LiveScoreBar />
      <BallRevealSection />
      <FeaturesSection />
      <StadiumSection />
    </div>
  )
}
