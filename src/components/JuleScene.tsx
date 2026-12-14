import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import type { Group } from 'three'

type PanelCardProps = {
  position: [number, number, number]
  rotation: [number, number, number]
  size: [number, number]
  tint: string
  variant: 'dashboard' | 'chat' | 'game' | 'points'
}

function PanelCard({ position, rotation, size, tint, variant }: PanelCardProps) {
  const group = useRef<Group>(null)
  const [width, height] = size
  const left = -width / 2
  const top = height / 2

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + position[0]) * 0.045
    }
  })

  return (
    <group ref={group} position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[width, height, 0.055]} />
        <meshPhysicalMaterial color="#07182a" roughness={0.24} metalness={0.48} clearcoat={1} transparent opacity={0.94} />
      </mesh>
      <mesh position={[0, top - 0.015, 0.032]}>
        <boxGeometry args={[width - 0.04, 0.018, 0.012]} />
        <meshBasicMaterial color={tint} />
      </mesh>
      <mesh position={[left + 0.13, top - 0.14, 0.04]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshBasicMaterial color={tint} />
      </mesh>
      <mesh position={[left + 0.22, top - 0.14, 0.04]}>
        <boxGeometry args={[width * 0.28, 0.025, 0.012]} />
        <meshBasicMaterial color="#a9c7e4" transparent opacity={0.75} />
      </mesh>
      <mesh position={[width / 2 - 0.14, top - 0.14, 0.04]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#31dda8" />
      </mesh>

      {variant === 'dashboard' && (
        <>
          {[0, 1, 2].map((index) => (
            <group key={index} position={[left + 0.3 + index * (width * 0.29), top - 0.48, 0.04]}>
              <mesh>
                <boxGeometry args={[width * 0.24, 0.3, 0.018]} />
                <meshBasicMaterial color={index === 1 ? '#102d49' : '#0b2239'} />
              </mesh>
              <mesh position={[-width * 0.065, 0.07, 0.012]}>
                <boxGeometry args={[width * 0.055, 0.035, 0.01]} />
                <meshBasicMaterial color={index === 1 ? '#ff77d5' : tint} />
              </mesh>
              <mesh position={[0.015, -0.035, 0.012]}>
                <boxGeometry args={[width * 0.14, 0.018, 0.01]} />
                <meshBasicMaterial color="#54718c" />
              </mesh>
              <mesh position={[0.015, -0.09, 0.012]}>
                <boxGeometry args={[width * 0.1, 0.018, 0.01]} />
                <meshBasicMaterial color="#263f59" />
              </mesh>
            </group>
          ))}
          {[0, 1, 2].map((index) => (
            <mesh key={index} position={[left + 0.44, top - 0.93 - index * 0.14, 0.04]}>
              <boxGeometry args={[width * (0.66 - index * 0.09), 0.035, 0.012]} />
              <meshBasicMaterial color={index === 0 ? '#237fc1' : '#1a3852'} />
            </mesh>
          ))}
        </>
      )}

      {variant === 'chat' && (
        <>
          {[0, 1, 2].map((index) => (
            <group key={index} position={[left + 0.15, top - 0.34 - index * 0.17, 0.04]}>
              <mesh>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshBasicMaterial color={index === 1 ? '#f05ab7' : tint} />
              </mesh>
              <mesh position={[0.23, 0, 0]}>
                <boxGeometry args={[width * 0.48, 0.025, 0.01]} />
                <meshBasicMaterial color="#8ba9c4" transparent opacity={0.8} />
              </mesh>
              <mesh position={[0.19, -0.045, 0]}>
                <boxGeometry args={[width * 0.38, 0.018, 0.01]} />
                <meshBasicMaterial color="#2a4965" />
              </mesh>
            </group>
          ))}
        </>
      )}

      {variant === 'game' && (
        <>
          {Array.from({ length: 9 }, (_, index) => {
            const column = index % 3
            const row = Math.floor(index / 3)
            const active = index === 4 || index === 8
            return (
              <mesh key={index} position={[left + 0.3 + column * 0.19, top - 0.37 - row * 0.14, 0.045]}>
                <boxGeometry args={[0.13, 0.095, 0.015]} />
                <meshBasicMaterial color={active ? tint : '#102940'} />
              </mesh>
            )
          })}
          <mesh position={[width * 0.22, top - 0.55, 0.04]}>
            <boxGeometry args={[width * 0.32, 0.035, 0.012]} />
            <meshBasicMaterial color="#d5e8ff" />
          </mesh>
          <mesh position={[width * 0.22, top - 0.66, 0.04]}>
            <boxGeometry args={[width * 0.24, 0.02, 0.012]} />
            <meshBasicMaterial color="#43617d" />
          </mesh>
        </>
      )}

      {variant === 'points' && (
        <>
          {[0, 1, 2, 3].map((index) => (
            <group key={index} position={[left + 0.22 + index * 0.2, top - 0.3, 0.04]}>
              <mesh position={[0, -0.24 + index * 0.025, 0]}>
                <boxGeometry args={[0.1, 0.28 + index * 0.05, 0.02]} />
                <meshBasicMaterial color={index === 3 ? '#ff77d5' : tint} transparent opacity={0.86} />
              </mesh>
              <mesh position={[0, -0.44, 0]}>
                <boxGeometry args={[0.12, 0.018, 0.01]} />
                <meshBasicMaterial color="#45617a" />
              </mesh>
            </group>
          ))}
        </>
      )}
    </group>
  )
}

function LayeredInterface() {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.12
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.32) * 0.035
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.035} floatIntensity={0.16}>
      <group ref={group} scale={0.92}>
        <PanelCard
          position={[0, 0, -0.55]}
          rotation={[0.04, -0.06, 0]}
          size={[2.75, 1.95]}
          tint="#258fe5"
          variant="dashboard"
        />
        <PanelCard
          position={[-1.28, 0.58, 0.12]}
          rotation={[0.04, 0.2, -0.1]}
          size={[1.42, 0.98]}
          tint="#36c8ff"
          variant="chat"
        />
        <PanelCard
          position={[1.25, 0.45, 0.2]}
          rotation={[-0.06, -0.2, 0.08]}
          size={[1.15, 1.03]}
          tint="#b44cff"
          variant="points"
        />
        <PanelCard
          position={[0.08, -0.98, 0.48]}
          rotation={[0.08, 0.04, -0.025]}
          size={[1.78, 0.88]}
          tint="#ffbd3c"
          variant="game"
        />
        <mesh position={[0.18, 0.72, 0.45]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshPhysicalMaterial
            color="#ffbd28"
            metalness={0.34}
            roughness={0.2}
            emissive="#a74a08"
            emissiveIntensity={0.8}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0.18, 0.72, 0.45]}>
          <torusGeometry args={[0.31, 0.012, 8, 64]} />
          <meshBasicMaterial color="#ff9b4c" />
        </mesh>
        <mesh rotation={[0.9, 0.4, -0.6]}>
          <torusGeometry args={[2.15, 0.012, 8, 120]} />
          <meshBasicMaterial color="#239eff" transparent opacity={0.72} />
        </mesh>
        <mesh rotation={[0.35, -0.8, 0.5]}>
          <torusGeometry args={[2.35, 0.009, 8, 120]} />
          <meshBasicMaterial color="#dc52dd" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

export default function JuleScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[3, 4, 5]} intensity={16} color="#47bbff" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#b84cff" />
      <Sparkles count={85} scale={[7, 5, 4]} size={1.5} speed={0.35} color="#65caff" />
      <LayeredInterface />
    </Canvas>
  )
}
