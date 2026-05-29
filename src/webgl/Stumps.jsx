import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Stump cylinders that explode into fragments on impact ── */
const STUMP_COUNT = 3
const FRAG_PER_STUMP = 8
const TOTAL_FRAGS = STUMP_COUNT * FRAG_PER_STUMP

const stumpPositions = [-0.38, 0, 0.38]

export default function Stumps({ progress }) {
  const groupRef = useRef()
  const fragMeshRef = useRef()

  // Fragment velocities (random but seeded)
  const velocities = useMemo(() => {
    const arr = []
    for (let i = 0; i < TOTAL_FRAGS; i++) {
      const angle = (i / TOTAL_FRAGS) * Math.PI * 2 + Math.random() * 0.5
      const speed = 0.03 + Math.random() * 0.08
      arr.push({
        vx: Math.cos(angle) * speed,
        vy: (0.05 + Math.random() * 0.12),
        vz: Math.sin(angle) * speed * 0.5,
        rx: (Math.random() - 0.5) * 0.15,
        ry: (Math.random() - 0.5) * 0.15,
        rz: (Math.random() - 0.5) * 0.15,
      })
    }
    return arr
  }, [])

  // Fragment instanced mesh initial positions
  const fragMatrix = useMemo(() => {
    const dummy = new THREE.Object3D()
    const matrices = []
    for (let s = 0; s < STUMP_COUNT; s++) {
      for (let f = 0; f < FRAG_PER_STUMP; f++) {
        const t = f / FRAG_PER_STUMP
        dummy.position.set(stumpPositions[s], t * 1.1 - 0.2, 0)
        dummy.updateMatrix()
        matrices.push(dummy.matrix.clone())
      }
    }
    return matrices
  }, [])

  useFrame(() => {
    if (!groupRef.current || !fragMeshRef.current) return

    // Stump visibility: 0 → 8%, fade in; 10% → 12%, explode starts
    const preImpact = progress < 0.10
    const impactT = Math.max(0, Math.min(1, (progress - 0.10) / 0.04))

    groupRef.current.visible = preImpact || impactT < 0.99

    // Entrance: stumps appear at start
    const stumpOpacity = Math.min(1, progress / 0.04)
    groupRef.current.children.forEach((child) => {
      if (child.material) child.material.opacity = stumpOpacity
    })

    // Fragment explosion
    const dummy = new THREE.Object3D()
    for (let i = 0; i < TOTAL_FRAGS; i++) {
      const v = velocities[i]
      const t = impactT
      const ease = 1 - Math.pow(1 - t, 2)
      dummy.position.copy(fragMatrix[i].decompose(dummy.position, dummy.quaternion, dummy.scale).position || new THREE.Vector3())
      // Re-extract original position
      const s = Math.floor(i / FRAG_PER_STUMP)
      const f = i % FRAG_PER_STUMP
      const baseY = (f / FRAG_PER_STUMP) * 1.1 - 0.2
      dummy.position.set(
        stumpPositions[s] + v.vx * ease * 15,
        baseY + v.vy * ease * 15,
        v.vz * ease * 15
      )
      dummy.rotation.set(v.rx * ease * 30, v.ry * ease * 30, v.rz * ease * 30)
      dummy.scale.setScalar(Math.max(0.01, 1 - ease * 0.6))
      dummy.updateMatrix()
      fragMeshRef.current.setMatrixAt(i, dummy.matrix)
    }
    fragMeshRef.current.instanceMatrix.needsUpdate = true

    // Fade everything out at 20%
    const fade = Math.max(0, 1 - (progress - 0.18) / 0.07)
    if (fragMeshRef.current.material) {
      fragMeshRef.current.material.opacity = fade * (impactT > 0 ? 1 : stumpOpacity)
    }
  })

  return (
    <group ref={groupRef}>
      {/* Original stumps (shown before impact) */}
      {stumpPositions.map((x, i) => (
        <mesh key={i} position={[x, 0.4, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.1, 8]} />
          <meshStandardMaterial
            color="#f0e6c8"
            roughness={0.6}
            metalness={0.1}
            transparent
          />
        </mesh>
      ))}
      {/* Bail */}
      <mesh position={[0, 0.98, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.55, 6]} />
        <meshStandardMaterial color="#f0e6c8" roughness={0.6} transparent />
      </mesh>

      {/* Explosion fragments */}
      <instancedMesh ref={fragMeshRef} args={[null, null, TOTAL_FRAGS]}>
        <boxGeometry args={[0.04, 0.14, 0.04]} />
        <meshStandardMaterial
          color="#f0e6c8"
          emissive="#ffaa44"
          emissiveIntensity={0.4}
          transparent
          roughness={0.5}
        />
      </instancedMesh>
    </group>
  )
}
