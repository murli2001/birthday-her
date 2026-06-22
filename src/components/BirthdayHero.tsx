import { motion } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import { FlowerIcon, type FlowerKind } from './flowers/FlowerIcons'
import './BirthdayHero.css'

type Props = { fromCelebration?: boolean }

const GARLAND: { kind: FlowerKind; size: number }[] = [
  { kind: 'white-lily', size: 34 },
  { kind: 'pink-lily', size: 40 },
  { kind: 'red-flower', size: 30 },
  { kind: 'white-lily', size: 36 },
  { kind: 'pink-lily', size: 38 },
  { kind: 'red-flower', size: 28 },
  { kind: 'pink-lily', size: 34 },
  { kind: 'white-lily', size: 32 },
]

export function BirthdayHero({ fromCelebration = false }: Props) {
  const { ref, visible } = useInView()
  const show = fromCelebration || visible

  return (
    <section className="section hero" ref={ref}>
      <p className="section-label">✦ A birthday made just for you ✦</p>
      <motion.p
        className="hero-script"
        initial={fromCelebration ? false : { opacity: 0, y: 20 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Happy Birthday,
      </motion.p>
      <motion.h1
        className="hero-name"
        initial={fromCelebration ? false : { opacity: 0, scale: 0.9 }}
        animate={show ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: fromCelebration ? 0 : 0.2 }}
      >
        {content.partnerFirstName}
      </motion.h1>
      <motion.p
        className="section-sub hero-tagline"
        initial={fromCelebration ? false : { opacity: 0 }}
        animate={show ? { opacity: 1 } : {}}
        transition={{ delay: fromCelebration ? 0 : 0.5 }}
      >
        Today is all about celebrating someone truly special
      </motion.p>

      <div className="hero-decor" aria-hidden="true">
        {GARLAND.map((item, i) => (
          <motion.div
            key={i}
            className="hero-decor-item"
            style={{
              left: `${50 + 36 * Math.cos((i / GARLAND.length) * Math.PI * 2)}%`,
              top: `${46 + 30 * Math.sin((i / GARLAND.length) * Math.PI * 2)}%`,
            }}
            initial={fromCelebration ? false : { opacity: 0, scale: 0 }}
            animate={show ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: fromCelebration ? 0 : 0.3 + i * 0.06, type: 'spring' }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.15 }}
            >
              <FlowerIcon kind={item.kind} size={item.size} />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
