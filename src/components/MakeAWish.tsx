import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './MakeAWish.css'

export function MakeAWish() {
  const { ref, visible } = useInView()
  const [blown, setBlown] = useState(false)

  return (
    <section className="section wish" ref={ref}>
      <p className="section-label">✦ Make a wish ✦</p>
      <h2 className="section-title">Make a Birthday Wish</h2>
      <p className="section-sub">
        Close your eyes, think of something beautiful, and blow out the candle. ✨
      </p>

      <motion.div
        className="wish-candle-wrap"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <div className="candle">
          <AnimatePresence>
            {!blown && (
              <motion.div
                className="flame"
                exit={{ opacity: 0, scale: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <span className="flame-inner" />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="candle-body" />
        </div>
      </motion.div>

      <motion.button
        type="button"
        className="pill-btn"
        onClick={() => setBlown(true)}
        disabled={blown}
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
      >
        🎂 Make my wish!
      </motion.button>

      <AnimatePresence>
        {blown && (
          <motion.p
            className="wish-done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ✨ Your wish is on its way ✨
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  )
}
