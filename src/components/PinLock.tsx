import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'
import './PinLock.css'

type Props = { onUnlock: () => void }

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'] as const

export function PinLock({ onUnlock }: Props) {
  const [digits, setDigits] = useState<string[]>([])
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleKey = (key: string) => {
    if (success) return

    if (key === 'del') {
      setDigits((d) => d.slice(0, -1))
      setError(false)
      return
    }
    if (!key || digits.length >= 4) return

    const next = [...digits, key]
    setDigits(next)

    if (next.length === 4) {
      if (next.join('') === content.pin) {
        setSuccess(true)
        setTimeout(onUnlock, 700)
      } else {
        setError(true)
        setShake(true)
        setTimeout(() => {
          setDigits([])
          setShake(false)
        }, 600)
      }
    }
  }

  return (
    <motion.div
      className="pin-lock"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: success ? 0 : 1, scale: success ? 1.05 : 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: success ? 0.5 : 0.4 }}
    >
      <motion.div
        className="pin-mascot"
        animate={success ? { scale: [1, 1.3, 0], rotate: [0, 10, -10] } : { y: [0, -6, 0] }}
        transition={success ? { duration: 0.5 } : { duration: 2.5, repeat: Infinity }}
      >
        🐱
      </motion.div>

      <h2 className="pin-title">A surprise is waiting</h2>
      <p className="pin-sub">Enter the secret code</p>
      <p className="pin-hint">{content.pinHint}</p>

      <motion.div
        className="pin-dots"
        animate={shake ? { x: [-8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`pin-dot ${digits[i] ? 'filled' : ''} ${error ? 'error' : ''} ${success ? 'success' : ''}`}
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {error && !success && (
          <motion.p
            className="pin-error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            Not quite — try again
          </motion.p>
        )}
      </AnimatePresence>

      <div className={`pin-keypad ${success ? 'disabled' : ''}`}>
        {KEYS.map((key, i) => {
          if (key === '') return <span key={i} className="pin-key empty" />
          return (
            <button
              key={i}
              type="button"
              className={`pin-key ${key === 'del' ? 'del' : ''}`}
              onClick={() => handleKey(key === 'del' ? 'del' : key)}
              aria-label={key === 'del' ? 'Delete' : key}
              disabled={success}
            >
              {key === 'del' ? '⌫' : key}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
