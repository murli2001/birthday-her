import { motion } from 'framer-motion'
import './LandingPage.css'

type Props = { onContinue: () => void }

export function LandingPage({ onContinue }: Props) {
  return (
    <motion.div
      className="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onContinue}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onContinue()}
      aria-label="Tap to continue"
    >
      <motion.div
        className="landing-glow"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="landing-envelope"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="landing-heart">♥</span>
      </motion.div>
      <motion.p
        className="landing-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        tap to open
      </motion.p>
    </motion.div>
  )
}
