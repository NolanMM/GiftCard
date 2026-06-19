"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { AnimatePresence, motion } from "motion/react"
import { LoveLetterReveal } from "@/components/love-letter-reveal"

const EnvelopeScene = dynamic(
  () => import("@/components/envelope-scene").then((m) => m.EnvelopeScene),
  { ssr: false },
)

export default function Page() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState(false)

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      {/* soft elegant backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 18%, oklch(0.99 0.002 90) 0%, oklch(0.95 0.002 90) 45%, oklch(0.9 0.003 90) 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.16 0 0) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* header */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
          A Letter
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
          15 · 07 · 2026
        </span>
      </header>

      {/* 3D stage */}
      <div className="absolute inset-0 z-10">
        <EnvelopeScene
          opened={opened}
          onOpen={() => setOpened(true)}
          onOpened={() => setRevealed(true)}
        />
      </div>

      {/* intro copy */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.4 } }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="pointer-events-none absolute inset-x-0 top-[6%] z-20 flex flex-col items-center px-6 text-center"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
              For my love
            </p>
            <h1 className="mt-4 text-balance font-serif text-5xl font-light italic leading-none text-foreground sm:text-7xl">
              Melanie
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* controls */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-5 px-6"
          >
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Drag to spin it · then open
            </p>
            <button
              onClick={() => setOpened(true)}
              className="rounded-full bg-foreground px-8 py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-background transition-transform hover:scale-105 active:scale-95"
            >
              Open the letter
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* the reveal */}
      <LoveLetterReveal
        show={revealed}
        onClose={() => {
          setRevealed(false)
          setOpened(false)
        }}
      />
    </main>
  )
}
