import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { useRef, useState } from 'react'
import type { Group, Mesh } from 'three'

function Core() {
  const group = useRef<Group>(null)
  const ring1 = useRef<Mesh>(null)
  const ring2 = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08
    }
    if (ring1.current) ring1.current.rotation.z -= delta * 0.22
    if (ring2.current) ring2.current.rotation.z += delta * 0.16
  })

  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}>
      <group
        ref={group}
        scale={hovered ? 1.08 : 1}
        onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <mesh>
          <icosahedronGeometry args={[1.22, 2]} />
          <meshPhysicalMaterial color="#0a84ff" roughness={0.18} metalness={0.72} clearcoat={1} emissive="#062866" emissiveIntensity={0.8} />
        </mesh>
        <mesh scale={0.66}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhysicalMaterial color="#ffb400" roughness={0.24} metalness={0.3} emissive="#9d4e00" emissiveIntensity={0.35} />
        </mesh>
        <mesh ref={ring1} rotation={[1.12, 0.15, 0]}>
          <torusGeometry args={[1.72, 0.045, 16, 120]} />
          <meshStandardMaterial color="#24a9ff" emissive="#1496ff" emissiveIntensity={2} />
        </mesh>
        <mesh ref={ring2} rotation={[0.42, 0.75, 0]}>
          <torusGeometry args={[2.02, 0.038, 16, 120]} />
          <meshStandardMaterial color="#ec52cf" emissive="#b52ba0" emissiveIntensity={1.8} />
        </mesh>
      </group>
    </Float>
  )
}

export default function JuleScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 4, 5]} intensity={18} color="#47bbff" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#b84cff" />
      <Sparkles count={70} scale={[7, 5, 4]} size={1.4} speed={0.25} color="#65caff" />
      <Core />
    </Canvas>
  )
}
