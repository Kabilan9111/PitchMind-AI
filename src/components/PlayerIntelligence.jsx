import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, MapPin, Star } from 'lucide-react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer
} from 'recharts'

const players = [
  {
    id: 1,
    name: 'Virat Kohli',
    role: 'Top-Order Batter',
    team: 'RCB',
    avatar: '👑',
    form: 'Excellent',
    formTrend: 'up',
    isBatter: true,
    strikeRate: 142.5,
    avg: 54.2,
    recentRuns: [68, 12, 95, 45, 78],
    weakness: 'Short ball outside off stump',
    venue: 'Wankhede: 89 avg',
    rating: 9.4,
    radar: [
      { skill: 'Technique', val: 95 },
      { skill: 'Power', val: 78 },
      { skill: 'Running', val: 88 },
      { skill: 'Finesse', val: 92 },
      { skill: 'Pressure', val: 90 },
      { skill: 'Form', val: 94 },
    ],
    color: '#0ea5e9',
  },
  {
    id: 2,
    name: 'MS Dhoni',
    role: 'Wicketkeeper-Batter',
    team: 'CSK',
    avatar: '⚡',
    form: 'Good',
    formTrend: 'stable',
    isBatter: true,
    strikeRate: 165.1,
    avg: 38.9,
    recentRuns: [18, 56, 32, 74, 29],
    weakness: 'Spin in early phase',
    venue: 'Chepauk: 62 avg',
    rating: 9.1,
    radar: [
      { skill: 'Technique', val: 82 },
      { skill: 'Power', val: 88 },
      { skill: 'Running', val: 72 },
      { skill: 'Finesse', val: 95 },
      { skill: 'Pressure', val: 99 },
      { skill: 'Form', val: 80 },
    ],
    color: '#f59e0b',
  },
  {
    id: 3,
    name: 'Jasprit Bumrah',
    role: 'Pace Bowler',
    team: 'MI',
    avatar: '🎯',
    form: 'Peak',
    formTrend: 'up',
    isBatter: false,
    economy: 6.8,
    wickets: 18,
    recentRuns: null,
    weakness: 'Full tosses on off side',
    venue: 'Mumbai: 7.1 economy',
    rating: 9.8,
    radar: [
      { skill: 'Pace', val: 99 },
      { skill: 'Swing', val: 92 },
      { skill: 'Yorker', val: 98 },
      { skill: 'Cutters', val: 88 },
      { skill: 'Pressure', val: 95 },
      { skill: 'Form', val: 97 },
    ],
    color: '#10b981',
  },
]

const formColors = {
  Excellent: '#10b981',
  Good: '#0ea5e9',
  Peak: '#8b5cf6',
  Average: '#f59e0b',
}

function FormBar({ runs }) {
  const max = Math.max(...runs)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 36 }}>
      {runs.map((r, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${(r / max) * 100}%` }}
          transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            flex: 1,
            background: r === max ? '#0ea5e9' : 'rgba(148,163,184,0.25)',
            borderRadius: '3px 3px 0 0',
            minHeight: 4,
          }}
        />
      ))}
    </div>
  )
}

function TrendIcon({ trend }) {
  if (trend === 'up') return <TrendingUp size={12} color="#10b981" />
  if (trend === 'down') return <TrendingDown size={12} color="#ef4444" />
  return <Minus size={12} color="#94a3b8" />
}

function StatGrid({ player }) {
  const stats = player.isBatter
    ? [
        { label: 'Strike Rate', val: player.strikeRate },
        { label: 'Batting Avg', val: player.avg },
      ]
    : [
        { label: 'Economy', val: player.economy },
        { label: 'Wickets', val: player.wickets },
      ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
      {stats.map(s => (
        <div
          key={s.label}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 10,
            padding: '10px 14px',
          }}
        >
          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
            {s.label}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.2rem',
              color: player.color,
              marginTop: 2,
            }}
          >
            {s.val}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function PlayerIntelligence() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState(players[0])

  return (
    <section id="players" className="section-pad" ref={ref} style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 50% at 100% 50%, rgba(16,185,129,0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 64 }}
        >
          <div
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#10b981',
              marginBottom: 12,
            }}
          >
            ◆ PLAYER INTELLIGENCE
          </div>
          <h2 className="text-section-title" style={{ marginBottom: 16 }}>
            Deep Player <span className="gradient-text-emerald">Analytics</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 540, lineHeight: 1.7 }}>
            AI-powered player profiling — form analysis, weakness detection, venue-specific
            patterns, and predictive performance modeling.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }}
        >
          {/* Player selector list */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            {players.map((player, i) => {
              const isActive = selected.id === player.id
              return (
                <motion.button
                  key={player.id}
                  onClick={() => setSelected(player)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  whileHover={{ scale: 1.01, x: 4 }}
                  style={{
                    padding: '18px 20px',
                    cursor: 'pointer',
                    border: isActive
                      ? `1px solid ${player.color}55`
                      : '1px solid rgba(148,163,184,0.1)',
                    background: isActive ? `${player.color}0a` : 'rgba(6,18,42,0.55)',
                    boxShadow: isActive ? `0 0 30px ${player.color}15` : 'none',
                    borderRadius: 16,
                    transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
                    width: '100%',
                    textAlign: 'left',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${player.color}22, ${player.color}44)`,
                        border: `2px solid ${player.color}33`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.4rem',
                        flexShrink: 0,
                      }}
                    >
                      {player.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color: '#f0f4ff',
                        }}
                      >
                        {player.name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--color-text-muted)',
                          marginTop: 2,
                        }}
                      >
                        {player.role} · {player.team}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          justifyContent: 'flex-end',
                          marginBottom: 4,
                        }}
                      >
                        <Star size={10} color="#f59e0b" fill="#f59e0b" />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f0f4ff' }}>
                          {player.rating}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          color: formColors[player.form] || '#94a3b8',
                          background: `${formColors[player.form] || '#94a3b8'}18`,
                          padding: '2px 8px',
                          borderRadius: '100px',
                        }}
                      >
                        {player.form}
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="glass-card"
              style={{ padding: 28, border: `1px solid ${selected.color}22` }}
            >
              {/* Player header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${selected.color}30, ${selected.color}60)`,
                    border: `2px solid ${selected.color}55`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                    flexShrink: 0,
                  }}
                >
                  {selected.avatar}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      color: '#f0f4ff',
                    }}
                  >
                    {selected.name}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginTop: 4,
                    }}
                  >
                    <TrendIcon trend={selected.formTrend} />
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                      {selected.role} · {selected.team}
                    </span>
                  </div>
                </div>
              </div>

              {/* Radar chart */}
              <div style={{ height: 200, marginBottom: 16 }}>
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <RadarChart data={selected.radar}>
                    <PolarGrid stroke="rgba(148,163,184,0.15)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <Radar
                      dataKey="val"
                      stroke={selected.color}
                      fill={selected.color}
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Stats — always a separate component, no ternary-in-JSX */}
              <StatGrid player={selected} />

              {/* Recent form bars */}
              {selected.recentRuns && (
                <div style={{ marginBottom: 14 }}>
                  <div
                    style={{
                      fontSize: '0.65rem',
                      color: 'var(--color-text-muted)',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    RECENT SCORES
                  </div>
                  <FormBar runs={selected.recentRuns} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    {selected.recentRuns.map((r, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '0.65rem',
                          color: 'var(--color-text-secondary)',
                          flex: 1,
                          textAlign: 'center',
                        }}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Weakness & Venue */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(239,68,68,0.06)',
                    border: '1px solid rgba(239,68,68,0.2)',
                  }}
                >
                  <AlertTriangle
                    size={14}
                    color="#ef4444"
                    style={{ marginTop: 1, flexShrink: 0 }}
                  />
                  <span style={{ fontSize: '0.75rem', color: '#fca5a5', lineHeight: 1.5 }}>
                    {selected.weakness}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(14,165,233,0.06)',
                    border: '1px solid rgba(14,165,233,0.2)',
                  }}
                >
                  <MapPin size={14} color="#0ea5e9" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.75rem', color: '#7dd3fc', lineHeight: 1.5 }}>
                    {selected.venue}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
