import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import './RealGift.css'

export function RealGift() {
  const { ref, visible } = useInView()
  const [opened, setOpened] = useState(false)
  const { gift } = content

  return (
    <section className="section gift-section" ref={ref}>
      <p className="section-label">🎁 Surprise</p>
      <h2 className="section-title">{gift.title}</h2>
      <p className="section-sub">{gift.subtitle}</p>

      <motion.button
        type="button"
        className={`gift-box ${opened ? 'opened' : ''}`}
        onClick={() => setOpened(true)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2, type: 'spring' }}
        aria-label="Open gift"
      >
        <motion.div
          className="gift-lid"
          animate={opened ? { y: -60, rotate: -20, opacity: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          🎀
        </motion.div>
        <div className="gift-body">🎁</div>
      </motion.button>

      <AnimatePresence>
        {opened && (
          <motion.div
            className="gift-reveal"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="gift-message">{gift.message}</p>
            <button type="button" className="pill-btn primary">
              {gift.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!opened && (
        <p className="gift-hint">Tap the gift to open it</p>
      )}
    </section>
  )
}
