"use client"

import { AnimatePresence, motion } from "motion/react"
import { FlightTicket } from "./flight-ticket"

export function LoveLetterReveal({
  show,
  onClose,
}: {
  show: boolean
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-30 overflow-y-auto bg-background/95 backdrop-blur-md"
        >
          <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center px-5 py-16 sm:py-24">
            {/* opening flourish */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground"
            >
              UnSealed
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-balance text-center font-serif text-5xl font-light italic leading-tight sm:text-6xl"
            >
              Dearest Melanie
            </motion.h1>

            {/* the letter */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9 }}
              className="mt-10 w-full max-w-xl rounded-2xl border border-border bg-card px-7 py-9 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.5)] sm:px-12 sm:py-12"
            >
              <div className="space-y-5 text-pretty font-serif text-xl leading-relaxed text-foreground/90 sm:text-2xl">
                <p>
                  There are a thousand little things I love about us, and not nearly enough words to
                  hold them all. So instead of words, I wanted to give you somewhere new to make
                  more of them.
                </p>
                <p>
                  Pack light. You&apos;re trading the city for the sea, chasing sunsets, salt air,
                  and slow mornings with no plans but each other.
                </p>
                <p>
                  Wherever this little plane takes us, I just want to keep going everywhere with
                  you.
                </p>
              </div>
              <p className="mt-9 text-right font-serif text-2xl italic text-foreground">
                - Forever yours -
              </p>
            </motion.div>

            {/* divider */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="my-14 flex items-center gap-4 text-muted-foreground"
            >
              <span className="h-px w-12 bg-border" />
              <span className="font-mono text-[11px] uppercase tracking-[0.35em]">
                Your boarding pass
              </span>
              <span className="h-px w-12 bg-border" />
            </motion.div>

            {/* the ticket */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 1, duration: 0.9, ease: "easeOut" }}
              className="w-full"
            >
              <FlightTicket />
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              onClick={onClose}
              className="mt-16 rounded-full border border-foreground/20 px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Seal it back up
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
