import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import { submitWishes } from '../lib/submitWishes'
import './FourWishes.css'

const WISH_PROMPTS = [
  'Something you dream of…',
  'Something for us…',
  'Something just for you…',
  'Something wild or silly…',
]

export function FourWishes() {
  const { ref, visible } = useInView()
  const [wishes, setWishes] = useState(['', '', '', ''])
  const [sealed, setSealed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const allFilled = wishes.every((w) => w.trim().length > 0)

  const updateWish = (index: number, value: string) => {
    setWishes((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
    setError(false)
  }

  const handleSeal = async () => {
    if (!allFilled || submitting || sealed) return
    setSubmitting(true)
    setError(false)

    const { ok } = await submitWishes(wishes.map((w) => w.trim()))

    setSubmitting(false)
    if (ok) {
      setSealed(true)
    } else {
      setError(true)
    }
  }

  return (
    <section className="section wishes-section" ref={ref}>
      <p className="section-label">✦ Just between you ✦</p>
      <h2 className="section-title">Make your 4 wishes</h2>
      <p className="section-sub wishes-privacy">
        Write anything your heart wants — travel, us, dreams, silly stuff.
        <strong> He won&apos;t see a single word.</strong>
      </p>

      <motion.p
        className="wishes-aside"
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        &ldquo;I genuinely have no idea what you&apos;ll write here — and that&apos;s the
        magic.&rdquo;
      </motion.p>

      <motion.div
        className="wishes-lock-badge"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.25 }}
      >
        <span aria-hidden="true">🔒</span>
        Private · only you know these
      </motion.div>

      <AnimatePresence mode="wait">
        {!sealed ? (
          <motion.div
            key="form"
            className="wishes-form"
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {wishes.map((wish, i) => (
              <label key={i} className="wish-field">
                <span className="wish-number">Wish {i + 1}</span>
                <textarea
                  value={wish}
                  onChange={(e) => updateWish(i, e.target.value)}
                  placeholder={WISH_PROMPTS[i]}
                  rows={2}
                  maxLength={280}
                  disabled={submitting}
                />
              </label>
            ))}

            {error && (
              <p className="wishes-error">
                Couldn&apos;t seal them right now — please try once more ✨
              </p>
            )}

            <button
              type="button"
              className="pill-btn primary wishes-submit"
              onClick={handleSeal}
              disabled={!allFilled || submitting}
            >
              {submitting ? 'Sealing…' : 'Lock my wishes away ✨'}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="sealed"
            className="wishes-sealed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120 }}
          >
            <motion.div
              className="sealed-envelope"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              ✉️
            </motion.div>
            <h3 className="sealed-title">Your wishes are sealed</h3>
            <p className="sealed-text">
              They&apos;re tucked away safely — known only to you.
              <br />
              He&apos;ll never find out. 🤫
            </p>
            <div className="sealed-sparkles" aria-hidden="true">
              ✦ ✦ ✦
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.footer
        className="site-footer"
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        Made with love for {content.partnerFirstName} ✨
      </motion.footer>
    </section>
  )
}
