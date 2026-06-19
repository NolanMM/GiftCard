"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls, ContactShadows } from "@react-three/drei"
import { Envelope3D } from "./envelope-3d"

export function EnvelopeScene({
  opened,
  onOpen,
  onOpened,
}: {
  opened: boolean
  onOpen: () => void
  onOpened: () => void
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, -0.1, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} castShadow />
        <directionalLight position={[-5, 2, -3]} intensity={0.4} />
        <Environment preset="studio" environmentIntensity={0.5} />

        <Envelope3D opened={opened} onClick={onOpen} onOpened={onOpened} />

        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.35}
          scale={9}
          blur={2.6}
          far={4}
          color="#000000"
        />

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={4.2}
          maxDistance={9}
          autoRotate={!opened}
          autoRotateSpeed={0.6}
          rotateSpeed={0.9}
          dampingFactor={0.08}
          enableDamping
        />
      </Suspense>
    </Canvas>
  )
}
