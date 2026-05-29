import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip
} from 'recharts'
import { Activity, TrendingUp, Zap, BarChart3 } from 'lucide-react'

const momentumData = [
  { over: '1', csk: 6, rcb: 4 },
  { over: '3', csk: 22, rcb: 18 },
  { over: '6', csk: 48, rcb: 44 },
  { over: '10', csk: 82, rcb: 79 },
  { over: '15', csk: 124, rcb: 117 },
  { over: '18', csk: 152, rcb: 141 },
  { over: '19', csk: 164, rcb: 155 },
]

const pressureData = [
  { over: '1', value: 20 }, { over: '3', value: 35 },
  { over: '6', value: 55 }, { over: '10', value: 70 },
  { over: '15', value: 80 }, { over: '18', value: 92 },
  { over: '19', value: 88 },
]

const aiInsights = [
  { icon: <Zap size={14} />, text: 'Kohli showing 94% boundary probability next over', color: '#f59e0b' },
  { icon: <Activity size={14} />, text: 'Powerplay momentum swing: CSK +14 pressure index', color: '#0ea5e9' },
  { icon: <TrendingUp size={14} />, text: 'Death bowling weakness detected in RCB lineup', color: '#10b981' },
  { icon: <BarChart3 size={14} />, text: 'CSK projected final score: 187–196', color: '#8b5cf6' },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null
  return (
    <div className="glass-card" style={{ padding: '10px 14px', border: '1px solid rgba(14,165,233,0.3)' }}>
      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Over {label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ fontSize: '0.8rem', fontWeight: 700, color: p.color }}>
          {p.name.toUpperCase()}: {p.value}
        </div>
      ))}
    </div>
  )
}

export default function LiveMatchSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [liveScore, setLiveScore] = useState({ runs: 164, wickets: 3, overs: '18.4', rr: '8.91' })

  useEffect(() => {
    const t = setInterval(() => {
      setLiveScore(prev => ({
        ...prev,
        runs: prev.runs + Math.floor(Math.random() * 2),
        rr: (prev.runs / 18.4).toFixed(2),
      }))
    }, 3000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="live-match" className="section-pad" ref={ref} style={{ position: 'relative' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="live-dot" />
            <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: '#ef4444' }}>LIVE NOW</span>
          </div>
          <h2 className="text-section-title mb-4">
            Live Match{' '}
            <span className="gradient-text-blue">Intelligence</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 520, lineHeight: 1.7 }}>
            Real-time scorecards, momentum graphs, and AI-powered predictions updated every ball.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>

          {/* Scorecard Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28, gridColumn: 'span 1' }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              SCORECARD
            </div>

            {/* Teams */}
            <div style={{ marginBottom: 20 }}>
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: '#f0f4ff' }}>CSK</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Chennai Super Kings</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: '#0ea5e9', letterSpacing: '-0.03em' }}>
                    {liveScore.runs}/{liveScore.wickets}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>{liveScore.overs} overs</div>
                </div>
              </div>

              <div style={{ height: 1, background: 'var(--color-border)', margin: '12px 0' }} />

              <div className="flex justify-between items-center">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: '#f0f4ff' }}>RCB</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Royal Challengers</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: '#f0f4ff', letterSpacing: '-0.03em' }}>
                    155/6
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>20 overs</div>
                </div>
              </div>
            </div>

            {/* CRR / RRR */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {[
                { label: 'CRR', value: liveScore.rr },
                { label: 'RRR', value: '11.40' },
                { label: 'Target', value: '156' },
              ].map(m => (
                <div key={m.label} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 10,
                  padding: '10px 12px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: '#f0f4ff' }}>{m.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Momentum Graph */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28, gridColumn: 'span 1' }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              MOMENTUM GRAPH
            </div>
            <div style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={momentumData} margin={{ top: 5, right: 0, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradCSK" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradRCB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="over" tick={{ fontSize: 10, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="csk" stroke="#0ea5e9" strokeWidth={2} fill="url(#gradCSK)" name="csk" dot={false} />
                  <Area type="monotone" dataKey="rcb" stroke="#10b981" strokeWidth={2} fill="url(#gradRCB)" name="rcb" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-4 mt-3">
              <div className="flex items-center gap-2"><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ea5e9' }} /><span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>CSK</span></div>
              <div className="flex items-center gap-2"><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} /><span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>RCB</span></div>
            </div>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              AI LIVE INSIGHTS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {aiInsights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.12 }}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: `${insight.color}0d`,
                    border: `1px solid ${insight.color}22`,
                  }}
                >
                  <span style={{ color: insight.color, marginTop: 2, flexShrink: 0 }}>{insight.icon}</span>
                  <span style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5 }}>{insight.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pressure Index */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="glass-card"
            style={{ padding: 28 }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: 16 }}>
              PRESSURE INDEX
            </div>

            {/* Big number */}
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '4rem',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: '#f59e0b',
                textShadow: '0 0 30px rgba(245,158,11,0.4)',
              }}>
                88
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 4, fontWeight: 600 }}>HIGH PRESSURE</div>
            </div>

            {/* Pressure chart */}
            <div style={{ height: 80 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={pressureData} margin={{ top: 0, right: 0, left: -40, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradPressure" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} fill="url(#gradPressure)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Labels */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              {[
                { label: 'Batting Pressure', value: 'HIGH' },
                { label: 'Bowling Pressure', value: 'MEDIUM' },
                { label: 'Toss Impact', value: '+12%' },
                { label: 'Venue Factor', value: '+8%' },
              ].map(m => (
                <div key={m.label} style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>{m.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.8rem', color: '#f59e0b', marginTop: 2 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
