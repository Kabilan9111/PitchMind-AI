import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Holographic cricket pitch grid plane ── */
const gridVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const gridFragmentShader = /* glsl */ `
  uniform float time;
  uniform float opacity;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Grid lines
    float gridX = step(0.97, fract(vUv.x * 8.0));
    float gridY = step(0.97, fract(vUv.y * 18.0));
    float grid = max(gridX, gridY);

    // Crease lines (thick)
    float crease1 = step(0.985, 1.0 - abs(vUv.y - 0.2));
    float crease2 = step(0.985, 1.0 - abs(vUv.y - 0.8));
    float creases = max(crease1, crease2);

    // Center strip highlight
    float center = 1.0 - smoothstep(0.0, 0.08, abs(vUv.x - 0.5));

    // Scan line effect
    float scan = 0.5 + 0.5 * sin(vUv.y * 80.0 - time * 3.0);
    float scanLine = scan * 0.04;

    // Edge fade
    float edgeX = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    float edgeY = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
    float edgeFade = edgeX * edgeY;

    vec3 gridCol = vec3(0.05, 0.65, 0.92) * (grid + creases * 1.5) * 1.2;
    vec3 centerCol = vec3(0.05, 0.73, 0.51) * center * 0.15;
    vec3 baseCol = gridCol + centerCol;

    float alpha = (grid * 0.9 + creases * 0.95 + scanLine + center * 0.08) * edgeFade * opacity;

    gl_FragColor = vec4(baseCol + scanLine * vec3(0.1, 0.5, 0.8), alpha);
  }
`

export default function HoloPitch({ progress }) {
  const meshRef = useRef()
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      opacity: { value: 0 },
    }),
    []
  )

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    uniforms.time.value = clock.getElapsedTime()

    // Scene 2: fade in at 25–32%, fade out at 50–58%
    const fadeIn = Math.max(0, Math.min(1, (progress - 0.25) / 0.07))
    const fadeOut = Math.max(0, 1 - (progress - 0.50) / 0.08)
    uniforms.opacity.value = fadeIn * fadeOut
    meshRef.current.visible = uniforms.opacity.value > 0.01
  })

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.5, 0]}
    >
      <planeGeometry args={[4, 10, 1, 1]} />
      <shaderMaterial
        vertexShader={gridVertexShader}
        fragmentShader={gridFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}
