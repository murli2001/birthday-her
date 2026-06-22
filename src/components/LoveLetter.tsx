import { motion } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import { Lily } from './flowers/FlowerIcons'
import './LoveLetter.css'

export function LoveLetter() {
  const { ref, visible } = useInView()
  const { letter } = content

  return (
    <section className="section letter-section" ref={ref}>
      <p className="section-label">💌 From my heart</p>
      <h2 className="section-title">A letter I wrote for you</h2>

      <motion.div
        className="letter-card"
        initial={{ opacity: 0, y: 40 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <p className="letter-date">{letter.date}</p>
        <p className="letter-salutation">{letter.salutation}</p>

        <div className="letter-body">
          {letter.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.15 }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <motion.p
          className="letter-signature"
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          {letter.signature}
        </motion.p>

        <span className="letter-flower" aria-hidden="true">
          <Lily variant="pink" size={44} />
        </span>
      </motion.div>
    </section>
  )
}
