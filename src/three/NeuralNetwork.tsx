import { useRef, useMemo, Suspense, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'

const COLORS = {
  indigo: '#4F46E5',
  cyan: '#22D3EE',
  purple: '#A855F7',
}

type NodeData = {
  position: THREE.Vector3
  layer: number
}

type Connection = {
  from: THREE.Vector3
  to: THREE.Vector3
  speed: number
  offset: number
}

function generateNetwork() {
  const layerSizes = [3, 5, 7, 5, 3]
  const nodes: NodeData[] = []
  const layerStart: number[] = []

  layerSizes.forEach((size, layer) => {
    layerStart.push(nodes.length)
    const x = (layer - 2) * 0.85

    for (let i = 0; i < size; i++) {
      const angle = (i / size) * Math.PI * 2 + layer * 0.4
      const radius = 0.35 + layer * 0.12
      nodes.push({
        position: new THREE.Vector3(
          x,
          Math.cos(angle) * radius,
          Math.sin(angle) * radius
        ),
        layer,
      })
    }
  })

  const connections: Connection[] = []

  for (let l = 0; l < layerSizes.length - 1; l++) {
    const fromStart = layerStart[l]
    const toStart = layerStart[l + 1]
    const fromCount = layerSizes[l]
    const toCount = layerSizes[l + 1]

    for (let i = 0; i < fromCount; i++) {
      const targets = [
        i % toCount,
        (i + 1) % toCount,
        (i + Math.floor(toCount / 2)) % toCount,
      ]

      for (const t of [...new Set(targets)]) {
        connections.push({
          from: nodes[fromStart + i].position.clone(),
          to: nodes[toStart + t].position.clone(),
          speed: 0.3 + Math.random() * 0.4,
          offset: Math.random(),
        })
      }
    }
  }

  return { nodes, connections }
}

function TechCore() {
  const coreRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.15
      ringRef.current.rotation.z = t * 0.4
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.3
      innerRef.current.rotation.z = -t * 0.2
    }
  })

  return (
    <group ref={coreRef}>
      <mesh>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color={COLORS.indigo}
          emissive={COLORS.indigo}
          emissiveIntensity={1.5}
          wireframe
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh ref={innerRef}>
        <boxGeometry args={[0.28, 0.28, 0.28]} />
        <meshStandardMaterial
          color={COLORS.cyan}
          emissive={COLORS.cyan}
          emissiveIntensity={2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, (Math.PI / 3) * i, 0]}>
          <torusGeometry args={[0.55, 0.012, 8, 64]} />
          <meshStandardMaterial
            color={i === 0 ? COLORS.cyan : i === 1 ? COLORS.purple : COLORS.indigo}
            emissive={i === 0 ? COLORS.cyan : i === 1 ? COLORS.purple : COLORS.indigo}
            emissiveIntensity={1.2}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      <mesh ref={ringRef}>
        <torusGeometry args={[0.72, 0.008, 8, 80]} />
        <meshStandardMaterial
          color={COLORS.purple}
          emissive={COLORS.purple}
          emissiveIntensity={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  )
}

function NetworkNodes({ nodes }: { nodes: NodeData[] }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float key={i} speed={1.5} floatIntensity={0.15} rotationIntensity={0}>
          <mesh position={node.position}>
            <sphereGeometry args={[0.045 + node.layer * 0.004, 12, 12]} />
            <meshStandardMaterial
              color={node.layer % 2 === 0 ? COLORS.cyan : COLORS.purple}
              emissive={node.layer % 2 === 0 ? COLORS.cyan : COLORS.purple}
              emissiveIntensity={2}
              transparent
              opacity={0.95}
            />
          </mesh>
          <mesh position={node.position} scale={2.5}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial
              color={node.layer % 2 === 0 ? COLORS.cyan : COLORS.purple}
              transparent
              opacity={0.12}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function NetworkConnections({ connections }: { connections: Connection[] }) {
  return (
    <group>
      {connections.map((conn, i) => (
        <ConnectionLine key={i} connection={conn} index={i} />
      ))}
    </group>
  )
}

function ConnectionLine({ connection, index }: { connection: Connection; index: number }) {
  const pulseRef = useRef<THREE.Mesh>(null)
  const linePoints = useMemo(
    () => [connection.from, connection.to],
    [connection.from, connection.to]
  )

  useFrame((state) => {
    if (!pulseRef.current) return
    const t = (state.clock.elapsedTime * connection.speed + connection.offset) % 1
    pulseRef.current.position.lerpVectors(connection.from, connection.to, t)
    const scale = 0.8 + Math.sin(t * Math.PI) * 0.5
    pulseRef.current.scale.setScalar(scale)
  })

  return (
    <group>
      <Line
        points={linePoints}
        color={index % 3 === 0 ? COLORS.indigo : index % 3 === 1 ? COLORS.cyan : COLORS.purple}
        transparent
        opacity={0.25}
        lineWidth={1}
      />
      <mesh ref={pulseRef} position={connection.from}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshStandardMaterial
          color={COLORS.cyan}
          emissive={COLORS.cyan}
          emissiveIntensity={3}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  )
}

function OrbitParticles({ count = 80 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color(COLORS.indigo),
      new THREE.Color(COLORS.cyan),
      new THREE.Color(COLORS.purple),
    ]

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 1.6 + Math.random() * 1.2
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      const c = palette[i % palette.length]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return [pos, col]
  }, [count])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.04
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.08
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function DataRing() {
  const ringRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.15
    }
  })

  const segments = 12
  const ticks = useMemo(() => {
    return Array.from({ length: segments }, (_, i) => {
      const angle = (i / segments) * Math.PI * 2
      return new THREE.Vector3(Math.cos(angle) * 1.35, Math.sin(angle) * 1.35, 0)
    })
  }, [segments])

  return (
    <group ref={ringRef} rotation={[Math.PI / 2.2, 0.3, 0]}>
      <mesh>
        <torusGeometry args={[1.35, 0.006, 8, 100]} />
        <meshStandardMaterial
          color={COLORS.indigo}
          emissive={COLORS.indigo}
          emissiveIntensity={0.6}
          transparent
          opacity={0.4}
        />
      </mesh>
      {ticks.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.04, 0.015, 0.015]} />
          <meshStandardMaterial
            color={COLORS.cyan}
            emissive={COLORS.cyan}
            emissiveIntensity={1.5}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  )
}

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null)
  const { nodes, connections } = useMemo(() => generateNetwork(), [])
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.current.x * 0.35,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.current.y * 0.2,
        0.05
      )
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.current.x * 0.3,
      0.04
    )
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      mouse.current.y * 0.2,
      0.04
    )
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef} scale={1.15}>
      <TechCore />
      <NetworkNodes nodes={nodes} />
      <NetworkConnections connections={connections} />
      <DataRing />
      <OrbitParticles />
    </group>
  )
}

function Scene() {
  const { gl } = useThree()

  useEffect(() => {
    gl.setClearColor(0x000000, 0)
  }, [gl])

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]} intensity={2} color={COLORS.indigo} />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color={COLORS.cyan} />
      <pointLight position={[0, -4, -2]} intensity={0.8} color={COLORS.purple} />
      <SceneContent />
    </>
  )
}

interface NeuralNetworkProps {
  className?: string
}

export function NeuralNetwork({ className }: NeuralNetworkProps) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
