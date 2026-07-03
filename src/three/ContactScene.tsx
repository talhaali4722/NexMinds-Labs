import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function FloatingGeometry() {
  const mesh1 = useRef<THREE.Mesh>(null)
  const mesh2 = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.2
      mesh1.current.rotation.y = t * 0.15
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = -t * 0.15
      mesh2.current.rotation.z = t * 0.1
    }
  })

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={mesh1} position={[-1.5, 0.5, 0]}>
          <octahedronGeometry args={[0.5]} />
          <MeshDistortMaterial
            color="#4F46E5"
            distort={0.3}
            speed={3}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={mesh2} position={[1.5, -0.5, -1]}>
          <tetrahedronGeometry args={[0.4]} />
          <MeshDistortMaterial
            color="#A855F7"
            distort={0.2}
            speed={2}
            transparent
            opacity={0.5}
          />
        </mesh>
      </Float>
      <Float speed={1} floatIntensity={0.3}>
        <mesh position={[0, 1, -2]}>
          <torusGeometry args={[0.6, 0.05, 16, 32]} />
          <meshStandardMaterial color="#22D3EE" transparent opacity={0.4} />
        </mesh>
      </Float>
    </>
  )
}

export function ContactScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#4F46E5" />
        <pointLight position={[-5, -5, 5]} intensity={0.4} color="#22D3EE" />
        <FloatingGeometry />
      </Suspense>
    </Canvas>
  )
}
