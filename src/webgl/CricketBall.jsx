import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useScrollStore } from './useScrollStore'

/* ── Procedural cricket ball with seam shader ── */
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform float compress;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;
    pos.z *= (1.0 - compress * 0.3);  // compress on impact
    vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform float time;
  uniform float lightIntensity;
  uniform vec2 mousePos;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    // Leather base
    vec3 leather = vec3(0.52, 0.07, 0.05);

    // Seam — figure-8 pattern via UV distortion
    float s1 = sin(vUv.x * 6.2832 * 2.0 + sin(vUv.y * 6.2832) * 1.4);
    float s2 = sin(vUv.y * 6.2832 * 2.0 + sin(vUv.x * 6.2832) * 1.4);
    float seam = 1.0 - smoothstep(0.0, 0.08, min(abs(s1), abs(s2)));
    vec3 seamCol = vec3(0.88, 0.82, 0.76);
    vec3 baseCol = mix(leather, seamCol, seam);

    // Panel variation (slightly lighter half)
    float panel = step(0.5, vUv.x);
    baseCol *= 1.0 + panel * 0.06;

    // Key light (driven by mouse)
    vec3 keyDir = normalize(vec3(mousePos.x * 2.0 + 0.5, mousePos.y * 2.0 + 1.0, 1.5));
    float NdotL = max(dot(vNormal, keyDir), 0.0);

    // Rim / electric blue light
    vec3 rimDir = normalize(vec3(-1.0, 0.3, -1.0));
    float rim = pow(1.0 - max(dot(vNormal, rimDir), 0.0), 2.5);
    vec3 rimCol = vec3(0.05, 0.65, 0.9) * rim * 0.7;

    // Specular
    vec3 viewDir = normalize(-vWorldPos);
    vec3 halfDir = normalize(keyDir + viewDir);
    float spec = pow(max(dot(vNormal, halfDir), 0.0), 64.0) * 0.4;

    float ambient = 0.12;
    vec3 finalCol = baseCol * (ambient + NdotL * 0.88 * lightIntensity)
                  + rimCol * lightIntensity
                  + vec3(spec * lightIntensity);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`

export default function CricketBall({ progress }) {
  const meshRef = useRef()
  const matRef = useRef()
  const mouseX = useScrollStore((s) => s.mouseX)
  const mouseY = useScrollStore((s) => s.mouseY)

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      lightIntensity: { value: 0.0 },
      mousePos: { value: new THREE.Vector2(0, 0) },
      compress: { value: 0.0 },
    }),
    []
  )

  useFrame(({ clock }) => {
    if (!meshRef.current || !matRef.current) return
    const t = clock.getElapsedTime()

    uniforms.time.value = t
    uniforms.mousePos.value.set(mouseX, mouseY)

    // Scene 1: progress 0 → 0.25
    const s1 = Math.max(0, Math.min(1, progress / 0.25))

    // Light reveal (floodlights come on)
    const lightUp = Math.min(1, s1 * 3)
    uniforms.lightIntensity.value = lightUp

    // Ball rotation (slow at start, spins on impact ~12% scroll)
    const impactT = Math.max(0, (progress - 0.1) / 0.05)
    const spinSpeed = 0.4 + impactT * 4.0
    meshRef.current.rotation.x = t * spinSpeed * 0.5
    meshRef.current.rotation.y = t * spinSpeed

    // Ball compress on impact (progress 0.10 → 0.13)
    const cRaw = Math.max(0, Math.min(1, (progress - 0.10) / 0.03))
    const compressVal = Math.sin(cRaw * Math.PI) * 0.6
    uniforms.compress.value = compressVal

    // Launch forward after impact (progress 0.13 → 0.22)
    const launchT = Math.max(0, Math.min(1, (progress - 0.13) / 0.09))
    const launchEase = launchT < 0.5
      ? 4 * launchT * launchT * launchT
      : 1 - Math.pow(-2 * launchT + 2, 3) / 2
    meshRef.current.position.z = launchEase * 3.5
    meshRef.current.position.x = launchEase * -0.5

    // Fade out at 20–25%
    const fade = Math.max(0, 1 - (progress - 0.20) / 0.05)
    if (matRef.current) matRef.current.opacity = fade
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
      <sphereGeometry args={[0.9, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  )
}
