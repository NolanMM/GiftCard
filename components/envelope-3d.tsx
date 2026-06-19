"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Line, Text } from "@react-three/drei"
import * as THREE from "three"

const W = 3.4
const H = 2.2
const D = 0.12
const FLAP_DEPTH = 1.28

const PAPER = "#f3f0e8"
const PAPER_DARK = "#e7e2d6"
const INK = "#1c1a17"
const POCKET = "#d8d2c4"

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v))
}

// Euro flap = wide isosceles triangle with a deep V point.
function useFlapGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-W / 2, 0)
    shape.lineTo(W / 2, 0)
    shape.lineTo(0, -FLAP_DEPTH)
    shape.closePath()
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 1,
    })
    geo.computeVertexNormals()
    return geo
  }, [])
}

export function Envelope3D({
  opened,
  onClick,
  onOpened,
}: {
  opened: boolean
  onClick: () => void
  onOpened: () => void
}) {
  const root = useRef<THREE.Group>(null)
  const flap = useRef<THREE.Group>(null)
  const card = useRef<THREE.Group>(null)
  const progress = useRef(0)
  const notified = useRef(false)
  const hover = useRef(false)

  const flapGeo = useFlapGeometry()

  // Fold seams on the back face: 4 lines from corners to center.
  const seams = useMemo<[number, number, number][][]>(() => {
    const z = D / 2 + 0.002
    const c: [number, number, number] = [0, -0.15, z]
    return [
      [[-W / 2, H / 2, z], c],
      [[W / 2, H / 2, z], c],
      [[-W / 2, -H / 2, z], c],
      [[W / 2, -H / 2, z], c],
    ]
  }, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime

    // overall open progress
    progress.current = THREE.MathUtils.damp(progress.current, opened ? 1 : 0, 3.2, dt)
    const p = progress.current

    // flap rotates open during the first portion
    const flapP = clamp01(p / 0.5)
    if (flap.current) {
      // closed: 0 (lying over front). open: swings up & back over the top.
      flap.current.rotation.x = -flapP * Math.PI * 0.92
    }

    // letter rises during the later portion
    const cardP = clamp01((p - 0.35) / 0.65)
    if (card.current) {
      const e = cardP * cardP * (3 - 2 * cardP) // smoothstep
      card.current.position.y = e * (H * 0.92)
      card.current.position.z = D / 2 - 0.02 + e * 0.22
      card.current.rotation.x = -e * 0.04
    }

    // gentle idle float + breathing when closed
    if (root.current) {
      const idle = 1 - p
      root.current.position.y = Math.sin(t * 0.9) * 0.06 * idle
      const targetTilt = hover.current && !opened ? 0.06 : 0
      root.current.rotation.z = THREE.MathUtils.damp(
        root.current.rotation.z,
        Math.sin(t * 0.7) * 0.015 * idle + targetTilt * 0,
        4,
        dt,
      )
    }

    if (p > 0.9 && !notified.current) {
      notified.current = true
      onOpened()
    }
    if (p < 0.1) notified.current = false
  })

  return (
    <group ref={root}>
      {/* interactive envelope */}
      <group
        onClick={(e) => {
          e.stopPropagation()
          if (!opened) onClick()
        }}
        onPointerOver={() => {
          hover.current = true
          if (!opened) document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          hover.current = false
          document.body.style.cursor = "auto"
        }}
      >
        {/* envelope body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[W, H, D]} />
          <meshStandardMaterial color={PAPER} roughness={0.95} metalness={0} />
        </mesh>

        {/* inner pocket (revealed when flap opens) */}
        <mesh position={[0, 0, D / 2 + 0.001]}>
          <planeGeometry args={[W * 0.97, H * 0.97]} />
          <meshStandardMaterial color={POCKET} roughness={1} />
        </mesh>

        {/* fold seams */}
        {seams.map((pts, i) => (
          <Line key={i} points={pts} color={INK} lineWidth={0.8} transparent opacity={0.25} />
        ))}

        {/* recipient name on the body */}
        <Text
          position={[0, -0.62, D / 2 + 0.004]}
          fontSize={0.27}
          color={INK}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.18}
        >
          MELANIE
        </Text>
        <Text
          position={[0, -0.95, D / 2 + 0.004]}
          fontSize={0.1}
          color={INK}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.34}
          fillOpacity={0.55}
        >
          A LETTER FOR YOU
        </Text>

        {/* the letter / card tucked inside */}
        <group ref={card} position={[0, 0, D / 2 - 0.02]}>
          <mesh>
            <planeGeometry args={[W * 0.9, H * 0.86]} />
            <meshStandardMaterial color="#fbfaf5" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0, 0.001]}>
            <planeGeometry args={[W * 0.9 - 0.16, H * 0.86 - 0.16]} />
            <meshStandardMaterial color="#fbfaf5" roughness={0.9} />
          </mesh>
          <Text
            position={[0, 0.18, 0.01]}
            fontSize={0.16}
            color={INK}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.05}
            fillOpacity={0.85}
          >
            our next adventure
          </Text>
          <Text
            position={[0, -0.14, 0.01]}
            fontSize={0.22}
            color={INK}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.22}
          >
            15 · 07 · 2026
          </Text>
        </group>

        {/* Euro flap (hinged at the top edge) */}
        <group ref={flap} position={[0, H / 2, D / 2 + 0.012]}>
          <mesh geometry={flapGeo} castShadow>
            <meshStandardMaterial color={PAPER_DARK} roughness={0.95} side={THREE.DoubleSide} />
          </mesh>
          {/* wax seal near the point */}
          <group position={[0, -FLAP_DEPTH * 0.74, 0.04]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 0.05, 48]} />
              <meshStandardMaterial color={INK} roughness={0.6} />
            </mesh>
            <Text
              position={[0, 0, 0.04]}
              fontSize={0.22}
              color={PAPER}
              anchorX="center"
              anchorY="middle"
            >
              M
            </Text>
          </group>
        </group>
      </group>
    </group>
  )
}
