import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function DistortedSphere({ mouse }) {
  const meshRef = useRef()
  const reduced = useReducedMotion()

  useFrame((state, delta) => {
    if (!meshRef.current) return
    // Auto rotation
    meshRef.current.rotation.y += delta * (reduced ? 0.1 : 0.35)
    meshRef.current.rotation.x += delta * 0.08

    // Mouse parallax
    const targetX = mouse.current.x * 0.3
    const targetY = mouse.current.y * 0.3
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.04
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.04
  })

  return (
    <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={1.4}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#496BFF"
          emissive="#2a3a9a"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.85}
          distort={reduced ? 0.15 : 0.45}
          speed={reduced ? 0.3 : 1.6}
        />
      </mesh>
    </Float>
  )
}

function Particles({ count = 220 }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#7b8fff"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

export default function Hero3D() {
  const mouse = useRef({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1
    const y = -(e.clientY / window.innerHeight) * 2 + 1
    mouse.current = { x, y }
  }

  return (
    <div
      className="hero-3d"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-5, -2, -3]} intensity={1.5} color="#496BFF" />
        <pointLight position={[3, 4, 2]} intensity={0.8} color="#7b8fff" />
        <Suspense fallback={null}>
          <DistortedSphere mouse={mouse} />
          <Particles />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      <div className="hero-3d-glow" />
    </div>
  )
}
