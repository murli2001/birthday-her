import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './CatCelebration.css'

const CATS = [
  { emoji: '🐱', label: 'So proud of you' },
  { emoji: '😺', label: 'By my side' },
  { emoji: '😸', label: 'I love you' },
  { emoji: '🙀', label: 'Wants cake' },
]

export function CatCelebration() {
  const { ref, visible } = useInView()

  return (
    <section className="section cats-section" ref={ref}>
      <p className="section-label">Our favourite cats</p>
      <h2 className="section-title">They&apos;re celebrating too!</h2>

      <div className="cats-row">
        {CATS.map((cat, i) => (
          <motion.div
            key={cat.label}
            className="cat-item"
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 + i * 0.1, type: 'spring' }}
          >
            <motion.span
              className="cat-emoji"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
            >
              {cat.emoji}
            </motion.span>
            <span className="cat-label">{cat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
