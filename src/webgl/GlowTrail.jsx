import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Electric-blue glowing trail behind the ball ── */
const TRAIL_POINTS = 60

const trailVertexShader = /* glsl */ `
  attribute float aAlpha;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const trailFragmentShader = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec3 col = vec3(0.05, 0.65, 0.92);
    gl_FragColor = vec4(col, vAlpha * 0.85);
  }
`

export default function GlowTrail({ progress }) {
  const meshRef = useRef()

  // Build geometry once
  const { geometry, alphaAttr } = useMemo(() => {
    const positions = new Float32Array(TRAIL_POINTS * 3)
    const alphas = new Float32Array(TRAIL_POINTS)
    for (let i = 0; i < TRAIL_POINTS; i++) {
      alphas[i] = i / TRAIL_POINTS
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1))
    return { geometry: geo, alphaAttr: geo.attributes.position }
  }, [])

  // Ball launch: progress 0.13 → 0.25
  const launchStart = 0.13
  const launchEnd = 0.25

  useFrame(({ clock }) => {
    if (!meshRef.current) return

    const t = clock.getElapsedTime()
    const launchT = Math.max(0, Math.min(1, (progress - launchStart) / (launchEnd - launchStart)))
    const fadeIn = launchT
    const fadeOut = Math.max(0, 1 - (progress - 0.22) / 0.06)
    const visible = fadeIn > 0.01 && fadeOut > 0.01

    meshRef.current.visible = visible
    if (!visible) return

    // Animate trail positions: head follows ball, tail lags
    const posArr = alphaAttr.array
    for (let i = 0; i < TRAIL_POINTS; i++) {
      const frac = i / TRAIL_POINTS
      const lagT = Math.max(0, launchT - frac * 0.4)
      const eased = lagT < 0.5
        ? 4 * lagT * lagT * lagT
        : 1 - Math.pow(-2 * lagT + 2, 3) / 2

      posArr[i * 3] = -eased * 0.5 + Math.sin(t * 8 + frac * 2) * 0.015 * frac  // x
      posArr[i * 3 + 1] = Math.sin(frac * 1.5) * 0.08 * launchT                  // y
      posArr[i * 3 + 2] = eased * 3.5                                              // z (forward)
    }
    alphaAttr.needsUpdate = true

    // Fade opacity
    meshRef.current.material.uniforms = meshRef.current.material.uniforms || {}
    meshRef.current.material.opacity = fadeIn * fadeOut
  })

  return (
    <line ref={meshRef} geometry={geometry}>
      <shaderMaterial
        vertexShader={trailVertexShader}
        fragmentShader={trailFragmentShader}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </line>
  )
}
