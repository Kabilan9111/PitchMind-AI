import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── 11 fielder position dots + delivery arc curves ── */

// Standard cricket field positions (normalised -1..1 in xz plane)
const FIELD_POSITIONS = [
  { name: 'Slip',         x:  0.9,  z: -0.5,  color: '#0ea5e9' },
  { name: 'Gully',        x:  0.7,  z:  0.4,  color: '#0ea5e9' },
  { name: 'Point',        x:  1.2,  z:  1.0,  color: '#10b981' },
  { name: 'Cover',        x:  0.6,  z:  1.5,  color: '#10b981' },
  { name: 'Mid-Off',      x:  0.1,  z:  2.0,  color: '#10b981' },
  { name: 'Mid-On',       x: -0.1,  z:  2.0,  color: '#10b981' },
  { name: 'Mid-Wicket',   x: -0.7,  z:  1.6,  color: '#10b981' },
  { name: 'Square Leg',   x: -1.2,  z:  1.0,  color: '#0ea5e9' },
  { name: 'Fine Leg',     x: -0.9,  z: -0.4,  color: '#0ea5e9' },
  { name: 'Third Man',    x:  0.5,  z: -1.8,  color: '#8b5cf6' },
  { name: 'Bowler',       x:  0.0,  z: -1.2,  color: '#f59e0b' },
]

// Delivery arc: series of points from bowler → pitch → target zone
function buildArcPoints(startX, endX, curveHeight) {
  const pts = []
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    const x = startX + (endX - startX) * t
    const y = Math.sin(t * Math.PI) * curveHeight
    pts.push(new THREE.Vector3(x, y, -1.2 + t * 3.2))
  }
  return pts
}

const arcPaths = [
  buildArcPoints(0, -0.4, 0.8),
  buildArcPoints(0,  0.3, 0.7),
  buildArcPoints(0, -0.15, 1.0),
]

export default function FieldPlacements({ progress }) {
  const groupRef = useRef()
  const dotRefs = useRef([])
  const arcRefs = useRef([])

  // Pre-build arc geometries
  const arcGeometries = useMemo(() =>
    arcPaths.map(pts => {
      const geo = new THREE.BufferGeometry().setFromPoints(pts)
      return geo
    }),
  [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()

    // Scene 3: progress 0.55 → 0.80
    const fadeIn = Math.max(0, Math.min(1, (progress - 0.55) / 0.08))
    const fadeOut = Math.max(0, 1 - (progress - 0.78) / 0.05)
    const scene3Opacity = fadeIn * fadeOut

    groupRef.current.visible = scene3Opacity > 0.01

    // Stagger each dot appearance
    dotRefs.current.forEach((dot, i) => {
      if (!dot) return
      const delay = i * 0.06
      const dotFade = Math.max(0, Math.min(1, (fadeIn - delay) / 0.08))
      if (dot.material) dot.material.opacity = dotFade * fadeOut

      // Pulse scale
      const pulse = 1 + Math.sin(t * 2 + i * 0.8) * 0.08
      dot.scale.setScalar(pulse * dotFade)
    })

    // Stagger arc appearance
    arcRefs.current.forEach((arc, i) => {
      if (!arc) return
      const delay = 0.3 + i * 0.12
      const arcFade = Math.max(0, Math.min(1, (fadeIn - delay) / 0.10))
      if (arc.material) arc.material.opacity = arcFade * 0.7 * fadeOut
    })
  })

  return (
    <group ref={groupRef} scale={[1.6, 1.6, 1.6]} position={[0, -0.5, 0]}>
      {/* Fielder dots */}
      {FIELD_POSITIONS.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => (dotRefs.current[i] = el)}
          position={[pos.x, 0.02, pos.z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[0.06, 16]} />
          <meshBasicMaterial color={pos.color} transparent opacity={0} />
        </mesh>
      ))}

      {/* Outer rings on each fielder */}
      {FIELD_POSITIONS.map((pos, i) => (
        <mesh
          key={`ring-${i}`}
          position={[pos.x, 0.02, pos.z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.08, 0.11, 16]} />
          <meshBasicMaterial color={pos.color} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Delivery arcs */}
      {arcGeometries.map((geo, i) => (
        <line
          key={`arc-${i}`}
          ref={(el) => (arcRefs.current[i] = el)}
          geometry={geo}
        >
          <lineBasicMaterial
            color={i === 0 ? '#0ea5e9' : i === 1 ? '#10b981' : '#8b5cf6'}
            transparent
            opacity={0}
            linewidth={2}
          />
        </line>
      ))}

      {/* Ground plane ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[1.9, 2.0, 64]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
