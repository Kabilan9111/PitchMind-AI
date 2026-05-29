import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── 3000-point GPU particle cloud for data decode scene ── */
const COUNT = 3000

const particleVertexShader = /* glsl */ `
  attribute float aSeed;
  attribute float aSize;
  attribute vec3 aColor;
  uniform float time;
  uniform float scatter;  // 0 = tight cloud, 1 = scattered
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    // Drift motion
    float drift = sin(time * 0.6 + aSeed * 6.2832) * 0.18 * scatter;
    float driftY = cos(time * 0.8 + aSeed * 4.712) * 0.12 * scatter;
    float driftZ = sin(time * 0.5 + aSeed * 3.14 + 1.5) * 0.10 * scatter;

    vec3 pos = position + vec3(drift, driftY, driftZ);

    // Depth-based fade
    float depthFade = 1.0 - abs(pos.z) * 0.08;
    vAlpha = clamp(depthFade, 0.2, 1.0);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (380.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft glowing dot
    float alpha = (1.0 - smoothstep(0.1, 0.5, d)) * vAlpha;
    // Inner bright core
    float core = 1.0 - smoothstep(0.0, 0.15, d);
    vec3 finalCol = vColor + core * 0.5;

    gl_FragColor = vec4(finalCol, alpha * 0.9);
  }
`

export default function DataParticles({ progress }) {
  const pointsRef = useRef()

  const { positions, seeds, sizes, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3)
    const seed = new Float32Array(COUNT)
    const size = new Float32Array(COUNT)
    const col = new Float32Array(COUNT * 3)

    // Two palettes: electric blue + emerald
    const blue = [0.05, 0.65, 0.92]
    const emerald = [0.06, 0.73, 0.51]
    const white = [0.7, 0.85, 1.0]

    for (let i = 0; i < COUNT; i++) {
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 0.5 + Math.random() * 2.5

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      seed[i] = Math.random()
      size[i] = 1.2 + Math.random() * 2.4

      const palette = Math.random()
      const c = palette < 0.55 ? blue : palette < 0.85 ? emerald : white
      col[i * 3] = c[0] + (Math.random() - 0.5) * 0.1
      col[i * 3 + 1] = c[1] + (Math.random() - 0.5) * 0.1
      col[i * 3 + 2] = c[2] + (Math.random() - 0.5) * 0.1
    }

    return { positions: pos, seeds: seed, sizes: size, colors: col }
  }, [])

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      scatter: { value: 1.0 },
    }),
    []
  )

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    uniforms.time.value = clock.getElapsedTime()

    // Scene 2: progress 0.20 → 0.55
    const fadeIn = Math.max(0, Math.min(1, (progress - 0.20) / 0.08))
    const fadeOut = Math.max(0, 1 - (progress - 0.50) / 0.08)

    pointsRef.current.material.opacity = fadeIn * fadeOut
    pointsRef.current.visible = fadeIn > 0.01

    // Scatter: full scatter at entry, converge at end of scene 2
    const converge = Math.max(0, (progress - 0.45) / 0.10)
    uniforms.scatter.value = 1.0 - converge * 0.6

    // Slow rotation
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05
    pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.03) * 0.1
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        vertexColors={false}
      />
    </points>
  )
}
