import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell
} from 'recharts'
import { Map, Layers, Target } from 'lucide-react'

/* ── Wagon Wheel (SVG) ── */
function WagonWheel() {
  const shots = [
    { angle: 30, length: 70, runs: 6, color: '#ef4444' },
    { angle: 60, length: 55, runs: 4, color: '#0ea5e9' },
    { angle: 90, length: 80, runs: 6, color: '#ef4444' },
    { angle: 120, length: 45, runs: 2, color: '#10b981' },
    { angle: 150, length: 65, runs: 4, color: '#0ea5e9' },
    { angle: 200, length: 75, runs: 6, color: '#ef4444' },
    { angle: 240, length: 50, runs: 1, color: '#f59e0b' },
    { angle: 270, length: 85, runs: 6, color: '#ef4444' },
    { angle: 310, length: 60, runs: 4, color: '#0ea5e9' },
    { angle: 340, length: 40, runs: 2, color: '#10b981' },
  ]

  const cx = 120, cy = 120, maxLen = 90

  return (
    <svg width="240" height="240" viewBox="0 0 240 240">
      {/* Field circles */}
      <circle cx={cx} cy={cy} r={95} fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.2)" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={60} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={cx} cy={cy} r={30} fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.3)" strokeWidth={1} />

      {/* Pitch */}
      <rect x={112} y={95} width={16} height={50} rx={3} fill="rgba(245,158,11,0.2)" stroke="rgba(245,158,11,0.4)" strokeWidth={1} />

      {/* Shot lines */}
      {shots.map((s, i) => {
        const rad = (s.angle * Math.PI) / 180
        const len = (s.length / 100) * maxLen
        const x2 = cx + Math.cos(rad) * len
        const y2 = cy + Math.sin(rad) * len
        return (
          <motion.line
            key={i}
            x1={cx} y1={cy} x2={x2} y2={y2}
            stroke={s.color}
            strokeWidth={s.runs >= 6 ? 2.5 : s.runs >= 4 ? 2 : 1.5}
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          />
        )
      })}

      {/* Batsman dot */}
      <circle cx={cx} cy={cy} r={5} fill="#f0f4ff" />

      {/* Legend */}
      {[
        { color: '#ef4444', label: '6s' },
        { color: '#0ea5e9', label: '4s' },
        { color: '#10b981', label: '1-3' },
      ].map((l, i) => (
        <g key={l.label} transform={`translate(${8 + i * 58}, 224)`}>
          <rect width={8} height={8} rx={2} fill={l.color} />
          <text x={12} y={8} fill="var(--color-text-secondary)" fontSize={9} fontFamily="Inter">{l.label}</text>
        </g>
      ))}
    </svg>
  )
}

/* ── Pitch Map (SVG) ── */
function PitchMap() {
  const zones = [
    { x: 30, y: 20, w: 50, h: 18, label: 'Good Length', intensity: 0.8, color: '#0ea5e9' },
    { x: 30, y: 42, w: 50, h: 18, label: 'Full', intensity: 0.4, color: '#10b981' },
    { x: 30, y: 64, w: 50, h: 18, label: 'Short', intensity: 0.6, color: '#f59e0b' },
    { x: 30, y: 86, w: 50, h: 18, label: 'Yorker', intensity: 0.9, color: '#8b5cf6' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {zones.map((z, i) => (
        <motion.div
          key={z.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.5 }}
          style={{ display: 'flex', gap: 12, alignItems: 'center' }}
        >
          <span style={{ fontSize: '0.65rem', color: 'var(--color-text-secondary)', fontWeight: 600, width: 72, flexShrink: 0 }}>
            {z.label}
          </span>
          <div style={{ flex: 1, height: 20, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${z.intensity * 100}%` }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                height: '100%',
                background: `linear-gradient(to right, ${z.color}88, ${z.color})`,
                borderRadius: 4,
                display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
                paddingRight: 8,
              }}
            >
              <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#fff' }}>{Math.round(z.intensity * 100)}%</span>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const overData = Array.from({ length: 20 }, (_, i) => ({
  over: i + 1,
  runs: Math.floor(6 + Math.random() * 14),
  wickets: Math.random() > 0.75 ? 1 : 0,
}))

function OversTooltip({ active, payload, label }) {
  if (!active || !payload) return null
  return (
    <div className="glass-card" style={{ padding: '8px 12px', border: '1px solid rgba(14,165,233,0.2)' }}>
      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Over {label}</div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0ea5e9' }}>Runs: {payload[0]?.value}</div>
    </div>
  )
}

const tabs = [
  { id: 'wagon', label: 'Wagon Wheel', icon: <Map size={14} /> },
  { id: 'pitch', label: 'Pitch Map', icon: <Target size={14} /> },
  { id: 'overs', label: 'Over Analysis', icon: <Layers size={14} /> },
]

export default function HeatmapAnalytics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeTab, setActiveTab] = useState('wagon')

  return (
    <section id="analytics" className="section-pad" ref={ref} style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 50% 60% at 80% 40%, rgba(14,165,233,0.06) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#0ea5e9', marginBottom: 12 }}>
            ◆ HEATMAPS & ANALYTICS
          </div>
          <h2 className="text-section-title mb-4">
            Visual{' '}
            <span className="gradient-text-blue">Intelligence</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 540, lineHeight: 1.7 }}>
            Interactive wagon wheels, pitch maps, bowling zone heatmaps, and over-by-over pressure analysis.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>

          {/* Tab panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-1.5"
                  style={{
                    padding: '6px 14px',
                    borderRadius: '100px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: activeTab === tab.id ? '1px solid rgba(14,165,233,0.5)' : '1px solid rgba(148,163,184,0.15)',
                    background: activeTab === tab.id ? 'rgba(14,165,233,0.15)' : 'transparent',
                    color: activeTab === tab.id ? '#38bdf8' : 'var(--color-text-secondary)',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'wagon' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ display: 'flex', justifyContent: 'center' }}
              >
                <WagonWheel />
              </motion.div>
            )}

            {activeTab === 'pitch' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginBottom: 16 }}>
                  Bowling Zone Distribution — Bumrah vs CSK
                </div>
                <PitchMap />
              </motion.div>
            )}

            {activeTab === 'overs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: 220 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginBottom: 12 }}>
                  Over-by-Over Runs — CSK Innings
                </div>
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={overData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                    <XAxis dataKey="over" tick={{ fontSize: 9, fill: '#475569' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: '#475569' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<OversTooltip />} />
                    <Bar dataKey="runs" radius={[3, 3, 0, 0]}>
                      {overData.map((entry, index) => (
                        <Cell key={index} fill={entry.runs >= 15 ? '#0ea5e9' : entry.runs >= 10 ? '#38bdf8' : '#1e40af'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            )}
          </motion.div>

          {/* Shot Distribution Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            {/* Shot zones breakdown */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
                SHOT DISTRIBUTION
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { zone: 'Off Side', pct: 42, color: '#0ea5e9', runs: '1,240' },
                  { zone: 'On Side', pct: 35, color: '#10b981', runs: '980' },
                  { zone: 'Straight', pct: 15, color: '#8b5cf6', runs: '440' },
                  { zone: 'Behind', pct: 8, color: '#f59e0b', runs: '210' },
                ].map((z, i) => (
                  <div key={z.zone}>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 500 }}>{z.zone}</span>
                      <span style={{ fontSize: '0.7rem', color: z.color, fontWeight: 700 }}>{z.pct}% · {z.runs} runs</span>
                    </div>
                    <div style={{ height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${z.pct}%` } : {}}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{ height: '100%', background: z.color, borderRadius: 3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bowling Zones */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
                BOWLING ZONES ECONOMY
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                {[
                  { zone: 'Short', eco: '9.2', color: '#ef4444' },
                  { zone: 'Good Len', eco: '6.8', color: '#10b981' },
                  { zone: 'Full', eco: '7.4', color: '#0ea5e9' },
                  { zone: 'Yorker', eco: '5.2', color: '#8b5cf6' },
                  { zone: 'Wide', eco: '10.1', color: '#f59e0b' },
                  { zone: 'Beamer', eco: '14.0', color: '#ef4444' },
                ].map(z => (
                  <div key={z.zone} style={{
                    textAlign: 'center', padding: '12px 8px',
                    borderRadius: 10,
                    background: `${z.color}0a`,
                    border: `1px solid ${z.color}22`,
                  }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: z.color }}>{z.eco}</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{z.zone}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
