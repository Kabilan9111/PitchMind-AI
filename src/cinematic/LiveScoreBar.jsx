import { motion } from 'framer-motion'

/* CSK/RCB team badge placeholders */
function TeamBadge({ abbr, color, bg }) {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: '50%',
      background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 900, fontSize: '0.55rem', color,
      border: '2px solid rgba(255,255,255,0.15)',
      flexShrink: 0,
    }}>
      {abbr}
    </div>
  )
}

export default function LiveScoreBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: '#0a1020',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 5%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72,
        gap: 24,
        flexWrap: 'wrap',
      }}
    >
      {/* Live indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: '#ef4444',
          display: 'block',
          boxShadow: '0 0 8px #ef4444',
          animation: 'liveDot 1.4s ease-in-out infinite',
        }} />
        <span style={{
          fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.13em', color: '#94a3b8',
        }}>
          LIVE MATCH
        </span>
      </div>

      {/* Match scores */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 28, flex: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* CSK */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <TeamBadge abbr="CSK" color="#f59e0b" bg="rgba(245,158,11,0.15)" />
          <div>
            <div style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.3rem', color: '#f0f4ff', lineHeight: 1 }}>
              186/4
            </div>
            <div style={{ fontSize: '0.52rem', color: '#475569', fontWeight: 600, letterSpacing: '0.06em' }}>
              18.3 OVERS
            </div>
          </div>
        </div>

        {/* VS separator */}
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', letterSpacing: '0.1em' }}>VS</div>

        {/* RCB */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <TeamBadge abbr="RCB" color="#ef4444" bg="rgba(239,68,68,0.15)" />
          <div>
            <div style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '1.3rem', color: '#f0f4ff', lineHeight: 1 }}>
              172/6
            </div>
            <div style={{ fontSize: '0.52rem', color: '#475569', fontWeight: 600, letterSpacing: '0.06em' }}>
              20.0 OVERS
            </div>
          </div>
        </div>
      </div>

      {/* Required runs */}
      <div style={{
        textAlign: 'right', flexShrink: 0,
        padding: '8px 18px',
        background: 'rgba(26,110,255,0.08)',
        border: '1px solid rgba(26,110,255,0.18)',
        borderRadius: 6,
      }}>
        <div style={{ fontSize: '0.5rem', color: '#4d9fff', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 3 }}>
          CSK NEED
        </div>
        <div style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 800, fontSize: '0.85rem', color: '#f0f4ff', whiteSpace: 'nowrap' }}>
          13 RUNS IN 9 BALLS
        </div>
      </div>

      <style>{`
        @keyframes liveDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.7)} }
      `}</style>
    </motion.div>
  )
}
