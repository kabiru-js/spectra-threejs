'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Line, OrbitControls, RoundedBox, Text } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const sources = ['Security Ops', 'Workforce', 'Sites & Assets', 'Patrols', 'Incidents', 'Clients', 'Vehicles', 'Sensors / IoT', 'Documents / Reports', 'External Data', 'Workflows']
const capabilities = ['Pattern Recognition', 'Risk Detection', 'Anomaly Detection', 'Predictive Analysis', 'Incident Intelligence', 'Recommendations', 'Forecasting', 'Automated Insights']
const flow = ['DATA SOURCES', 'BASTIONOS DATA LAYER', 'OPERATIONAL MODEL', 'NAPOLEON ML', 'AI-ASSISTED DECISIONS', 'WORKFLOWS & AUTOMATION', 'REAL-WORLD OPERATIONS']

function AnimatedPulse({ from, to, delay = 0 }: { from: [number, number, number]; to: [number, number, number]; delay?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * 0.22 + delay) % 1
    if (ref.current) ref.current.position.lerpVectors(new THREE.Vector3(...from), new THREE.Vector3(...to), t)
  })
  return <mesh ref={ref}><sphereGeometry args={[0.055, 10, 10]} /><meshBasicMaterial color="#8b5cf6" /></mesh>
}

function Platform() {
  return <group>
    <RoundedBox args={[6.7, .26, 4.2]} radius={.08} position={[0, -.7, 0]}><meshStandardMaterial color="#f0ecff" metalness={.15} roughness={.7} /></RoundedBox>
    <RoundedBox args={[6.25, .3, 3.8]} radius={.06} position={[0, -.42, 0]}><meshStandardMaterial color="#dcd3ff" metalness={.2} roughness={.6} /></RoundedBox>
    <RoundedBox args={[5.9, .36, 3.45]} radius={.06} position={[0, -.08, 0]}><meshStandardMaterial color="#ffffff" metalness={.3} roughness={.45} /></RoundedBox>
    <Text position={[0, .16, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={.38} color="#171221" anchorX="center" anchorY="middle">BASTIONOS</Text>
    <Text position={[0, .16, -.42]} rotation={[-Math.PI / 2, 0, 0]} fontSize={.105} color="#7c6fa7" anchorX="center" anchorY="middle">INTELLIGENCE OPERATING SYSTEM</Text>
  </group>
}

function SourceNode({ label, position, index, onSelect, selected }: { label: string; position: [number, number, number]; index: number; onSelect: () => void; selected: boolean }) {
  return <group position={position} onClick={onSelect}>
    <Line points={[[0, -.2, 0], [0, -.95, 0]]} color="#9e8ed8" lineWidth={.7} transparent opacity={.45} />
    <mesh position={[0, -.08, 0]}><boxGeometry args={[.62, .1, .42]} /><meshStandardMaterial color={selected ? '#8b5cf6' : '#ffffff'} emissive={selected ? '#6d28d9' : '#000000'} emissiveIntensity={selected ? .4 : 0} /></mesh>
    <Text position={[0, .06, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={.075} color={selected ? '#ffffff' : '#312450'} anchorX="center" anchorY="middle" maxWidth={.55}>{label}</Text>
    <AnimatedPulse from={[0, -.18, 0]} to={[0, -.88, 0]} delay={index / 12} />
  </group>
}

function Napoleon({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = Math.sin(clock.getElapsedTime() * .4) * .06 })
  return <group ref={ref} position={[0, 1.35, 0]}>
    <mesh><octahedronGeometry args={[.7, 1]} /><meshStandardMaterial color="#6d28d9" emissive="#5b21b6" emissiveIntensity={active ? 1 : .45} wireframe /></mesh>
    <mesh scale={.55}><icosahedronGeometry args={[.7, 1]} /><meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={.5} /></mesh>
    <Text position={[0, .05, .72]} fontSize={.19} color="#24104c" anchorX="center" anchorY="middle">NAPOLEON</Text>
    <Text position={[0, -.17, .72]} fontSize={.075} color="#7c6fa7" anchorX="center" anchorY="middle">PROPRIETARY ML INTELLIGENCE</Text>
    {capabilities.map((label, i) => {
      const a = (i / capabilities.length) * Math.PI * 2
      const p: [number, number, number] = [Math.cos(a) * 1.35, Math.sin(a) * .68 + .05, Math.sin(a) * .34]
      return <group key={label} position={p}><Line points={[[0, 0, 0], [Math.cos(a) * -.55, Math.sin(a) * -.28, 0]]} color="#a78bfa" lineWidth={.5} transparent opacity={.5} /><Html center distanceFactor={7}><div className="capability-card">{label}</div></Html></group>
    })}
  </group>
}

function Scene() {
  const [selected, setSelected] = useState('')
  const nodes = useMemo(() => sources.map((label, i) => { const a = (i / sources.length) * Math.PI * 2; return { label, position: [Math.cos(a) * 2.55, .45 + (i % 2) * .16, Math.sin(a) * 1.45] as [number, number, number] } }), [])
  return <>
    <color attach="background" args={['#ffffff']} />
    <ambientLight intensity={1.5} /><directionalLight position={[4, 7, 5]} intensity={3} color="#ffffff" /><pointLight position={[0, 2, 0]} intensity={10} distance={7} color="#8b5cf6" />
    <gridHelper args={[18, 36, '#e5defb', '#f1eff8']} rotation={[0, 0, 0]} position={[0, -1, 0]} />
    <Platform />
    {nodes.map((node, i) => <SourceNode key={node.label} {...node} index={i} selected={selected === node.label} onSelect={() => setSelected(node.label)} />)}
    <Napoleon active={Boolean(selected)} />
    <Line points={[[0, .3, 0], [0, 1.05, 0]]} color="#8b5cf6" lineWidth={1.2} transparent opacity={.75} />
    <OrbitControls enablePan={false} minDistance={5} maxDistance={11} minPolarAngle={Math.PI / 3.4} maxPolarAngle={Math.PI / 2.1} />
  </>
}

export default function Page() {
  return <main className="architecture-shell">
    <header className="scene-header"><div><div className="eyebrow">SPECTRA TECHNOLOGIES / SYSTEMS ARCHITECTURE</div><h1>BASTIONOS <span>×</span> NAPOLEON</h1><p>Operational reality, organized. Intelligence, activated.</p></div><div className="status"><i /> LIVE MODEL<br /><small>INTERACTIVE 3D VIEW</small></div></header>
    <div className="scene-wrap"><Canvas camera={{ position: [7.2, 5.4, 7.2], fov: 38 }} dpr={[1, 2]}><Scene /></Canvas><div className="scene-hint">DRAG TO ROTATE · SCROLL TO ZOOM · SELECT A NODE</div></div>
    <section className="flow-strip" aria-label="Architecture flow">{flow.map((item, i) => <div className="flow-item" key={item}><span>{item}</span>{i < flow.length - 1 && <b>→</b>}</div>)}</section>
    <footer className="scene-footer"><span>BASTIONOS organizes the operational world.</span><span>NAPOLEON transforms data into intelligence and action.</span></footer>
  </main>
}
