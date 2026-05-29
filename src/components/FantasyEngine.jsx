import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Crown, Shield, Shuffle, Star, TrendingUp, Zap } from 'lucide-react'

const fantasyXI = [
  { name: 'Virat Kohli', role: 'BAT', team: 'RCB', pts: 124, tag: 'Captain', tagColor: '#f59e0b', confidence: 96 },
  { name: 'MS Dhoni', role: 'WK', team: 'CSK', pts: 108, tag: 'Safe', tagColor: '#10b981', confidence: 91 },
  { name: 'Rohit Sharma', role: 'BAT', team: 'MI', pts: 118, tag: 'Differential', tagColor: '#8b5cf6', confidence: 88 },
  { name: 'Hardik Pandya', role: 'ALL', team: 'MI', pts: 102, tag: 'Safe', tagColor: '#10b981', confidence: 85 },
  { name: 'Jasprit Bumrah', role: 'BOWL', team: 'MI', pts: 98, tag: 'Vice-Cap', tagColor: '#0ea5e9', confidence: 94 },
  { name: 'KL Rahul', role: 'WK', team: 'LSG', pts: 94, tag: 'Safe', tagColor: '#10b981', confidence: 82 },
  { name: 'Rashid Khan', role: 'BOWL', team: 'GT', pts: 96, tag: 'Differential', tagColor: '#8b5cf6', confidence: 87 },
  { name: 'Shubman Gill', role: 'BAT', team: 'GT', pts: 92, tag: 'Safe', tagColor: '#10b981', confidence: 80 },
  { name: 'Ravindra Jadeja', role: 'ALL', team: 'CSK', pts: 90, tag: 'Safe', tagColor: '#10b981', confidence: 79 },
  { name: 'Suryakumar Yadav', role: 'BAT', team: 'MI', pts: 88, tag: 'Risky', tagColor: '#ef4444', confidence: 72 },
  { name: 'Mohammed Siraj', role: 'BOWL', team: 'RCB', pts: 84, tag: 'Differential', tagColor: '#8b5cf6', confidence: 76 },
]

const roleColors = {
  BAT: '#0ea5e9',
  WK: '#f59e0b',
  ALL: '#10b981',
  BOWL: '#8b5cf6',
}

const features = [
  {
    icon: <Crown size={20} />,
    color: '#f59e0b',
    title: 'Captain & Vice Captain AI',
    desc: 'ML model analyzes form, matchups, venue, pitch conditions, and toss impact to recommend optimal captaincy choices.',
  },
  {
    icon: <Shuffle size={20} />,
    color: '#8b5cf6',
    title: 'Differential Picks',
    desc: 'Identify low-ownership, high-ceiling players for edge in large contests. Updated every 30 minutes.',
  },
  {
    icon: <Shield size={20} />,
    color: '#10b981',
    title: 'Safest XI',
    desc: 'Conservative team optimized for consistent returns. Perfect for small-league consistency strategies.',
  },
  {
    icon: <Zap size={20} />,
    color: '#0ea5e9',
    title: 'Live AI Scoring',
    desc: 'Real-time fantasy point projections recalculated every delivery based on current match conditions.',
  },
]

export default function FantasyEngine() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="fantasy" className="section-pad" ref={ref} style={{ position: 'relative' }}>
      {/* Gradient bg */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(139,92,246,0.06) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#a78bfa', marginBottom: 12 }}>
            ◆ FANTASY AI ENGINE
          </div>
          <h2 className="text-section-title mb-4">
            Fantasy{' '}
            <span style={{
              background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Domination
            </span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 540, lineHeight: 1.7 }}>
            AI-powered fantasy suggestions — captain picks, differential selections, safest XI, and real-time scoring projections.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>

          {/* AI Safest XI */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 24 }}
          >
            <div className="flex items-center justify-between mb-5">
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                AI RECOMMENDED XI
              </div>
              <div style={{
                fontSize: '0.65rem', fontWeight: 700, color: '#f59e0b',
                background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)',
                padding: '3px 10px', borderRadius: '100px',
              }}>
                ✦ OPTIMIZED
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {fantasyXI.map((player, i) => (
                <motion.div
                  key={player.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: player.tag === 'Captain'
                      ? 'rgba(245,158,11,0.08)'
                      : player.tag === 'Vice-Cap'
                      ? 'rgba(14,165,233,0.06)'
                      : 'rgba(255,255,255,0.02)',
                    border: player.tag === 'Captain'
                      ? '1px solid rgba(245,158,11,0.25)'
                      : '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  {/* Rank */}
                  <span style={{ fontSize: '0.62rem', color: 'var(--color-text-muted)', width: 16, textAlign: 'right', flexShrink: 0 }}>
                    {i + 1}
                  </span>

                  {/* Role badge */}
                  <span style={{
                    fontSize: '0.58rem', fontWeight: 700, padding: '2px 6px',
                    borderRadius: 4, background: `${roleColors[player.role]}20`,
                    color: roleColors[player.role], flexShrink: 0,
                  }}>
                    {player.role}
                  </span>

                  {/* Name */}
                  <span style={{ flex: 1, fontSize: '0.8rem', fontWeight: 600, color: '#e2e8f0', minWidth: 0 }}>
                    {player.name}
                  </span>

                  {/* Tag */}
                  <span style={{
                    fontSize: '0.58rem', fontWeight: 700, padding: '2px 8px',
                    borderRadius: '100px', background: `${player.tagColor}15`,
                    color: player.tagColor, flexShrink: 0,
                  }}>
                    {player.tag}
                  </span>

                  {/* Points */}
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 700,
                    fontSize: '0.8rem', color: '#f0f4ff', flexShrink: 0, minWidth: 32,
                    textAlign: 'right',
                  }}>
                    {player.pts}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feature Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.7 }}
                className="glass-card"
                style={{
                  padding: '20px 24px',
                  borderColor: `${feat.color}1a`,
                  display: 'flex',
                  gap: 16,
                  alignItems: 'flex-start',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${feat.color}15`,
                  border: `1px solid ${feat.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: feat.color, flexShrink: 0,
                }}>
                  {feat.icon}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: '#f0f4ff', marginBottom: 6 }}>
                    {feat.title}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* CTA Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.7 }}
              style={{
                padding: '24px 28px',
                borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(14,165,233,0.1) 100%)',
                border: '1px solid rgba(139,92,246,0.25)',
                textAlign: 'center',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: '1.2rem', color: '#f0f4ff', marginBottom: 8,
              }}>
                ANALYZE. ADAPT. DOMINATE.
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: 16 }}>
                Join 12,000+ fantasy players winning with PitchMind AI
              </p>
              <a
                href="#"
                className="btn-primary"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                <Star size={14} fill="currentColor" />
                Start Free Trial
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
