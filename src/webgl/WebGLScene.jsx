import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'

import CricketBall from './CricketBall'
import Stumps from './Stumps'
import GlowTrail from './GlowTrail'
import DataParticles from './DataParticles'
import HoloPitch from './HoloPitch'
import FieldPlacements from './FieldPlacements'
import { useScrollStore } from './useScrollStore'

function SceneLights({ progress }) {
  // Scene 1 dramatic key light
  const s1 = Math.max(0, 1 - (progress - 0.22) / 0.08)
  // Scene 2 ambient
  const s2 = Math.max(0, Math.min(1, (progress - 0.20) / 0.10))

  return (
    <>
      <ambientLight intensity={0.06 + s2 * 0.12} />

      {/* Scene 1: dramatic spot light */}
      <spotLight
        position={[3, 5, 2]}
        intensity={s1 * 80}
        angle={0.3}
        penumbra={0.4}
        color="#fffbf0"
        castShadow={false}
      />

      {/* Electric blue rim light */}
      <pointLight
        position={[-3, 1, -2]}
        intensity={(s1 * 0.6 + s2 * 0.4) * 12}
        color="#0ea5e9"
        distance={12}
      />

      {/* Scene 2: data field ambient */}
      <pointLight
        position={[0, 3, 0]}
        intensity={s2 * 6}
        color="#10b981"
        distance={8}
      />

      {/* Scene 3: field illumination */}
      <pointLight
        position={[0, 5, 0]}
        intensity={Math.max(0, (progress - 0.55) / 0.1) * 8}
        color="#0ea5e9"
        distance={12}
      />
    </>
  )
}

function SceneContent() {
  const progress = useScrollStore((s) => s.progress)

  return (
    <>
      <SceneLights progress={progress} />

      {/* Starfield — always visible, subtle */}
      <Stars
        radius={30}
        depth={50}
        count={800}
        factor={2}
        saturation={0.3}
        fade
        speed={0.3}
      />

      {/* SCENE 1 — The Strike */}
      <CricketBall progress={progress} />
      <Stumps progress={progress} />
      <GlowTrail progress={progress} />

      {/* SCENE 2 — Data Decode */}
      <DataParticles progress={progress} />
      <HoloPitch progress={progress} />

      {/* SCENE 3 — Strategic Edge */}
      <FieldPlacements progress={progress} />
    </>
  )
}

export default function WebGLScene() {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      camera={{ position: [0, 1.2, 5], fov: 50, near: 0.1, far: 200 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
    >
      <Suspense fallback={null}>
        <AdaptiveDpr pixelated />
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
