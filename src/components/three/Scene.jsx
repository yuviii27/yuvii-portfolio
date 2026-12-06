import React, { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const LIGHT_PRESETS = {
  day: {
    sky: ['#CFE8E0', '#F7F5F0'],
    sun: '#FFF3D6',
    sunIntensity: 1.4,
    ambient: '#DCEAE2',
    ambientIntensity: 0.7,
    fog: '#EAF2EC',
    water: '#8FB6AC',
    stars: 0,
  },
  sunset: {
    sky: ['#F3B07A', '#F7F5F0'],
    sun: '#D4A373',
    sunIntensity: 1.1,
    ambient: '#E8C8A0',
    ambientIntensity: 0.55,
    fog: '#F0D9BC',
    water: '#C98F5E',
    stars: 0.3,
  },
  night: {
    sky: ['#101B2E', '#1B3022'],
    sun: '#5A6E9A',
    sunIntensity: 0.25,
    ambient: '#223344',
    ambientIntensity: 0.35,
    fog: '#0D1420',
    water: '#122530',
    stars: 1,
  },
}

function Terrain({ color }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(60, 60, 80, 80)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const h = Math.sin(x * 0.15) * Math.cos(y * 0.15) * 1.4 + Math.sin(x * 0.4 + y * 0.2) * 0.4
      pos.setZ(i, h)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -10]} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.9} metalness={0} flatShading />
    </mesh>
  )
}

function Water({ color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = 0.75 + Math.sin(clock.elapsedTime * 0.6) * 0.05
      ref.current.position.y = -2.15 + Math.sin(clock.elapsedTime * 0.4) * 0.03
    }
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.15, -8]}>
      <planeGeometry args={[70, 70, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.15} metalness={0.3} transparent opacity={0.8} />
    </mesh>
  )
}

function Fireflies({ count = 180, intensity = 1 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40
      arr[i * 3 + 1] = Math.random() * 8 - 1
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t + i) * 0.0015
      arr[i * 3] += Math.cos(t * 0.5 + i) * 0.0015
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.material.opacity = 0.6 * intensity + Math.sin(t * 2) * 0.15 * intensity
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#D4A373" size={0.12} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Stars({ opacity }) {
  const positions = useMemo(() => {
    const count = 600
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 80
      arr[i * 3 + 1] = Math.random() * 30 + 5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 80 - 20
    }
    return arr
  }, [])
  if (opacity <= 0) return null
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.06} transparent opacity={opacity} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function CameraRig({ scrollProgress, mouse }) {
  const { camera } = useThree()
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.4, 6),
        new THREE.Vector3(2, 1.8, 0),
        new THREE.Vector3(-2, 2.2, -8),
        new THREE.Vector3(0, 2.6, -16),
        new THREE.Vector3(1.5, 3, -24),
      ]),
    []
  )
  useFrame(() => {
    const t = Math.min(Math.max(scrollProgress.current, 0), 0.98)
    const pos = curve.getPointAt(t)
    const lookAt = curve.getPointAt(Math.min(t + 0.02, 1))
    camera.position.lerp(
      new THREE.Vector3(pos.x + mouse.current.x * 1.2, pos.y + mouse.current.y * 0.5, pos.z),
      0.06
    )
    camera.lookAt(lookAt.x, lookAt.y - 0.3, lookAt.z)
  })
  return null
}

function SceneContent({ preset, scrollProgress, mouse }) {
  return (
    <>
      <color attach="background" args={[preset.sky[1]]} />
      <fog attach="fog" args={[preset.fog, 8, 45]} />
      <ambientLight color={preset.ambient} intensity={preset.ambientIntensity} />
      <directionalLight
        color={preset.sun}
        intensity={preset.sunIntensity}
        position={[8, 10, 4]}
        castShadow
      />
      <Stars opacity={preset.stars} />
      <Terrain color={preset.water === '#8FB6AC' ? '#7A9A8B' : '#3A4A3A'} />
      <Water color={preset.water} />
      <Fireflies intensity={preset.sunIntensity} />
      <CameraRig scrollProgress={scrollProgress} mouse={mouse} />
    </>
  )
}

export default function Scene({ lightMode = 'day', scrollProgressRef }) {
  const mouse = useRef({ x: 0, y: 0 })
  const internalScroll = useRef(0)
  const progress = scrollProgressRef || internalScroll

  useEffect(() => {
    const handleMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const handleScroll = () => {
      const h = document.documentElement
      progress.current = h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1)
    }
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [progress])

  const preset = LIGHT_PRESETS[lightMode] || LIGHT_PRESETS.day

  return (
    <div className="canvas-fixed">
      <Canvas camera={{ fov: 55, position: [0, 1.4, 6] }} dpr={[1, 1.6]} gl={{ antialias: true }}>
        <SceneContent preset={preset} scrollProgress={progress} mouse={mouse} />
      </Canvas>
    </div>
  )
}
