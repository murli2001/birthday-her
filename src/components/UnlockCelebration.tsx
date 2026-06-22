import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'
import { FlowerIcon, type FlowerKind } from './flowers/FlowerIcons'
import './UnlockCelebration.css'

type Props = { onComplete: () => void }

type Particle = {
  id: number
  x: number
  y: number
  color: string
  size: number
  angle: number
  distance: number
  delay: number
}

type FloatingFlower = {
  id: number
  kind: FlowerKind
  x: number
  size: number
  delay: number
  drift: number
  duration: number
}

const FLOWER_KINDS: FlowerKind[] = ['white-lily', 'pink-lily', 'red-flower', 'white-lily', 'pink-lily', 'red-flower']

export function UnlockCelebration({ onComplete }: Props) {
  const [phase, setPhase] = useState<'burst' | 'reveal' | 'done'>('burst')

  const sparks = useMemo<Particle[]>(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        x: i % 2 === 0 ? 15 + Math.random() * 20 : 65 + Math.random() * 20,
        y: 30 + Math.random() * 40,
        color: ['#ffd166', '#ff6b35', '#f4a5b8', '#fff', '#e74c3c', '#ff4757'][i % 6],
        size: 4 + Math.random() * 6,
        angle: Math.random() * 360,
        distance: 80 + Math.random() * 160,
        delay: Math.random() * 0.35,
      })),
    [],
  )

  const confetti = useMemo<Particle[]>(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -5 - Math.random() * 10,
        color: ['#f4a5b8', '#ffd166', '#fff', '#e74c3c', '#ffb3c6', '#c44d6a'][i % 6],
        size: 5 + Math.random() * 4,
        angle: 0,
        distance: 0,
        delay: 0.2 + Math.random() * 0.8,
      })),
    [],
  )

  const flowers = useMemo<FloatingFlower[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        kind: FLOWER_KINDS[i % FLOWER_KINDS.length],
        x: 5 + Math.random() * 90,
        size: 28 + Math.random() * 24,
        delay: 0.4 + Math.random() * 1.2,
        drift: -20 + Math.random() * 40,
        duration: 3.5 + Math.random() * 2,
      })),
    [],
  )

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setPhase('reveal'), 1800)
    const doneTimer = window.setTimeout(() => setPhase('done'), 5200)
    const exitTimer = window.setTimeout(onComplete, 5800)

    return () => {
      clearTimeout(revealTimer)
      clearTimeout(doneTimer)
      clearTimeout(exitTimer)
    }
  }, [onComplete])

  return (
    <motion.div
      className="unlock-celebration"
      initial={{ opacity: 0 }}
      animate={{ opacity: phase === 'done' ? 0 : 1 }}
      transition={{ duration: phase === 'done' ? 0.6 : 0.3 }}
      aria-live="polite"
    >
      <div className="celebration-flash" aria-hidden="true" />

      {/* Firecracker sparks */}
      {sparks.map((p) => (
        <motion.span
          key={`spark-${p.id}`}
          className="spark"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0, 1.5, 0.5, 0],
            x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
            y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
          }}
          transition={{ duration: 1.2, delay: p.delay, ease: 'easeOut' }}
        />
      ))}

      {/* Side firecracker bursts */}
      {[0, 1].map((side) => (
        <motion.div
          key={side}
          className={`cracker-burst ${side === 0 ? 'left' : 'right'}`}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 1, 0.6, 0], scale: [0.3, 1.2, 1, 0.8] }}
          transition={{ duration: 1.4, delay: 0.15 + side * 0.1 }}
          aria-hidden="true"
        >
          ✦
        </motion.div>
      ))}

      {/* Confetti rain */}
      {confetti.map((c) => (
        <motion.span
          key={`conf-${c.id}`}
          className="confetti-piece"
          style={{
            left: `${c.x}%`,
            background: c.color,
            width: c.size,
            height: c.size * 0.6,
          }}
          initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            opacity: [0, 1, 1, 0.8],
            rotate: 360 + Math.random() * 360,
            x: -30 + Math.random() * 60,
          }}
          transition={{ duration: 2.8 + Math.random(), delay: c.delay, ease: 'linear' }}
        />
      ))}

      {/* Lilies & red flowers */}
      {flowers.map((f) => (
        <motion.div
          key={`flower-${f.id}`}
          className="floating-flower"
          style={{ left: `${f.x}%`, width: f.size }}
          initial={{ y: '110vh', opacity: 0, rotate: -15 + Math.random() * 30 }}
          animate={{
            y: '-20vh',
            opacity: [0, 1, 1, 0.6],
            rotate: [-15, 10, -5, 8],
            x: f.drift,
          }}
          transition={{ duration: f.duration, delay: f.delay, ease: 'easeInOut' }}
        >
          <FlowerIcon kind={f.kind} size={f.size} />
        </motion.div>
      ))}

      {/* Happy Birthday reveal */}
      <AnimatePresence>
        {phase === 'reveal' && (
          <motion.div
            className="celebration-text"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="celebration-label"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              ✦ A birthday made just for you ✦
            </motion.p>
            <motion.p
              className="celebration-script"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
            >
              Happy Birthday,
            </motion.p>
            <motion.h1
              className="celebration-name"
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.55, type: 'spring', stiffness: 120, damping: 14 }}
            >
              {content.partnerFirstName}
            </motion.h1>
            <motion.div
              className="celebration-garland"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              aria-hidden="true"
            >
              <FlowerIcon kind="white-lily" size={36} />
              <FlowerIcon kind="pink-lily" size={42} />
              <FlowerIcon kind="red-flower" size={32} />
              <FlowerIcon kind="pink-lily" size={38} />
              <FlowerIcon kind="white-lily" size={36} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
