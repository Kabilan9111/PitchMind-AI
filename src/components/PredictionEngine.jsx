import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine
} from 'recharts'
import { Brain, Target, Lightbulb, ChevronRight, RefreshCw } from 'lucide-react'

const matchups = [
  { label: 'CSK vs RCB', teams: ['CSK', 'RCB'] },
  { label: 'MI vs KKR', teams: ['MI', 'KKR'] },
  { label: 'DC vs SRH', teams: ['DC', 'SRH'] },
]

const generateProbData = () => Array.from({ length: 20 }, (_, i) => ({
  over: i + 1,
  prob: Math.min(90, Math.max(20, 50 + Math.sin(i * 0.5) * 20 + (Math.random() - 0.5) * 15)),
}))

const tactics = [
  { icon: '🎯', title: 'Bowl Short Early', desc: 'Exploit Kohli\'s tendency against short-pitched deliveries in the first 6 overs.', confidence: 87 },
  { icon: '💡', title: 'Spin from Over 10', desc: 'Introduce leg-spin after powerplay — opposition average SR drops to 112 against it.', confidence: 91 },
  { icon: '⚡', title: 'Promote Dhoni at 17', desc: 'Death overs specialist — 165+ SR in overs 17–20, highest in squad.', confidence: 94 },
  { icon: '🔄', title: 'Field Rotation', desc: 'Deep mid-wicket + sweeper cover combination reduces boundaries by 23%.', confidence: 78 },
]

function CustomTooltip2({ active, payload, label }) {
  if (!active || !payload) return null
  const v = Math.round(payload[0]?.value || 0)
  return (
    <div className="glass-card" style={{ padding: '8px 12px', border: '1px solid rgba(139,92,246,0.3)' }}>
      <div style={{ fontSize: '0.68rem', color: 'var(--color-text-secondary)' }}>Over {label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: v > 50 ? '#0ea5e9' : '#f59e0b' }}>{v}%</div>
    </div>
  )
}

export default function PredictionEngine() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [matchup, setMatchup] = useState(0)
  const [probData, setProbData] = useState(generateProbData())
  const [spinning, setSpinning] = useState(false)

  const refreshPrediction = () => {
    setSpinning(true)
    setTimeout(() => {
      setProbData(generateProbData())
      setSpinning(false)
    }, 800)
  }

  const lastProb = Math.round(probData[probData.length - 1]?.prob || 67)
  const team1 = matchups[matchup].teams[0]
  const team2 = matchups[matchup].teams[1]

  return (
    <section id="predictions" className="section-pad" ref={ref} style={{ position: 'relative' }}>
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 20% 60%, rgba(139,92,246,0.06) 0%, transparent 60%)',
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
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#8b5cf6', marginBottom: 12 }}>
            ◆ PREDICTION ENGINE
          </div>
          <h2 className="text-section-title mb-4">
            AI Match{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #6d28d9)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Forecasting
            </span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 540, lineHeight: 1.7 }}>
            Deep learning models trained on 2.1M+ balls — delivering win probability, projected scores, and tactical recommendations.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>

          {/* Win Probability Chart */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28, gridColumn: 'span 2' }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 8 }}>
                  WIN PROBABILITY FORECAST
                </div>
                <div className="flex gap-2">
                  {matchups.map((m, i) => (
                    <button
                      key={m.label}
                      onClick={() => { setMatchup(i); setProbData(generateProbData()) }}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: matchup === i ? '1px solid rgba(139,92,246,0.5)' : '1px solid rgba(148,163,184,0.15)',
                        background: matchup === i ? 'rgba(139,92,246,0.15)' : 'transparent',
                        color: matchup === i ? '#a78bfa' : 'var(--color-text-secondary)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={refreshPrediction}
                style={{
                  padding: '8px', borderRadius: 10, cursor: 'pointer',
                  background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
                  color: '#a78bfa', transition: 'all 0.2s',
                }}
              >
                <motion.div animate={{ rotate: spinning ? 360 : 0 }} transition={{ duration: 0.8 }}>
                  <RefreshCw size={16} />
                </motion.div>
              </button>
            </div>

            <div style={{ display: 'flex', gap: 40, marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>{team1} WIN PROB</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', color: '#a78bfa', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {lastProb}%
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>{team2} WIN PROB</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', color: '#64748b', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {100 - lastProb}%
                </div>
              </div>
            </div>

            <div style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart data={probData} margin={{ top: 5, right: 0, left: -30, bottom: 0 }}>
                  <XAxis dataKey="over" tick={{ fontSize: 10, fill: '#475569' }} axisLine={false} tickLine={false} label={{ value: 'Over', position: 'insideBottom', offset: -2, fill: '#475569', fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10, fill: '#475569' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <ReferenceLine y={50} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
                  <Tooltip content={<CustomTooltip2 />} />
                  <Line
                    type="monotone"
                    dataKey="prob"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 4, fill: '#a78bfa', stroke: '#8b5cf6', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Projected Score */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              PROJECTED FINAL SCORE
            </div>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>{team1}</div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: '3.5rem', letterSpacing: '-0.04em',
                background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                187–196
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>Projected range</div>

              <div style={{ height: 1, background: 'var(--color-border)', margin: '20px 0' }} />

              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Confidence</div>
              <div style={{
                height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', margin: '0 20px',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '87%' } : {}}
                  transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ height: '100%', background: 'linear-gradient(to right, #8b5cf6, #a78bfa)', borderRadius: 3 }}
                />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: '#a78bfa', marginTop: 8 }}>87%</div>
            </div>
          </motion.div>

          {/* Tactical Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              TACTICAL RECOMMENDATIONS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {tactics.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'rgba(139,92,246,0.05)',
                    border: '1px solid rgba(139,92,246,0.15)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span style={{ fontSize: '1.1rem' }}>{t.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div className="flex justify-between items-center mb-1">
                        <span style={{ fontWeight: 600, fontSize: '0.8rem', color: '#f0f4ff' }}>{t.title}</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa' }}>{t.confidence}%</span>
                      </div>
                      <p style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{t.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
