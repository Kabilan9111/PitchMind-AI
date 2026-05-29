import Navbar from './components/Navbar'
import LandingPage from './cinematic/LandingPage'
import StatsSection from './components/StatsSection'
import LiveMatchSection from './components/LiveMatchSection'
import PlayerIntelligence from './components/PlayerIntelligence'
import PredictionEngine from './components/PredictionEngine'
import HeatmapAnalytics from './components/HeatmapAnalytics'
import FantasyEngine from './components/FantasyEngine'
import FooterSection from './components/FooterSection'

function App() {
  return (
    <div
      style={{
        background: 'var(--color-bg-primary)',
        /* overflow-x: clip does NOT create a scroll container like overflow-x: hidden does,
           so position:sticky inside children still works correctly. */
        overflowX: 'clip',
      }}
    >
      {/* Floating navbar — z-50, fixed */}
      <Navbar />

      {/* ── Cinematic landing (4 sections) ── */}
      <LandingPage />

      {/* ── Existing dashboard sections ── */}
      <StatsSection />
      <LiveMatchSection />
      <PlayerIntelligence />
      <PredictionEngine />
      <HeatmapAnalytics />
      <FantasyEngine />
      <FooterSection />
    </div>
  )
}

export default App
