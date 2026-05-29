import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Target, Zap, Shield } from 'lucide-react'

const stats = [
  { value: '98.2%', label: 'Prediction Accuracy', icon: <Target size={20} />, color: '#0ea5e9' },
  { value: '340+', label: 'Players Tracked', icon: <Brain size={20} />, color: '#10b981' },
  { value: '<50ms', label: 'Live Latency', icon: <Zap size={20} />, color: '#8b5cf6' },
  { value: '99.9%', label: 'Platform Uptime', icon: <Shield size={20} />, color: '#f59e0b' },
]

export default function StatsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} style={{ padding: '0 0 0 0', marginTop: '-1px', position: 'relative', zIndex: 2 }}>
      {/* Gradient separator from hero */}
      <div style={{
        background: 'linear-gradient(to bottom, rgba(2,4,9,0) 0%, var(--color-bg-primary) 100%)',
        height: 80,
        marginTop: -80,
        pointerEvents: 'none',
      }} />

      <div className="container-max py-16">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{
                padding: '28px 28px',
                position: 'relative',
                overflow: 'hidden',
                borderColor: `${stat.color}22`,
              }}
            >
              {/* Glow orb */}
              <div style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${stat.color}18 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              <div style={{ color: stat.color, marginBottom: 12 }}>{stat.icon}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '2.2rem',
                letterSpacing: '-0.03em',
                color: '#f0f4ff',
                lineHeight: 1,
                marginBottom: 6,
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
