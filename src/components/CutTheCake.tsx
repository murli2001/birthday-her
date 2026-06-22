import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './CutTheCake.css'

export function CutTheCake() {
  const { ref, visible } = useInView()
  const [cut, setCut] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [cutLine, setCutLine] = useState<number | null>(null)
  const cakeRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (cut || !cakeRef.current) return
    const rect = cakeRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = (x / rect.width) * 100
    setCutLine(pct)

    if (pct > 35 && pct < 65) {
      setCut(true)
      setDragging(false)
    }
  }

  return (
    <section className="section cake-section" ref={ref}>
      <p className="section-label">Interactive</p>
      <h2 className="section-title">Cut the cake!</h2>

      <motion.div
        className="cake-area"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <div
          ref={cakeRef}
          className={`cake ${cut ? 'cut' : ''} ${dragging ? 'dragging' : ''}`}
          onMouseDown={() => !cut && setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onMouseMove={(e) => dragging && handleMove(e.clientX)}
          onTouchStart={() => !cut && setDragging(true)}
          onTouchEnd={() => setDragging(false)}
          onTouchMove={(e) => {
            if (dragging && e.touches[0]) handleMove(e.touches[0].clientX)
          }}
        >
          {!cut ? (
            <>
              <div className="cake-layers">
                <div className="layer layer-top">
                  <div className="candles">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="mini-candle">
                        <span className="mini-flame" />
                      </span>
                    ))}
                  </div>
                </div>
                <div className="layer layer-mid" />
                <div className="layer layer-bot" />
                <div className="cake-plate" />
              </div>
              {cutLine !== null && dragging && (
                <div className="cut-indicator" style={{ left: `${cutLine}%` }} />
              )}
            </>
          ) : (
            <>
              <motion.div
                className="cake-half left"
                initial={{ x: 0 }}
                animate={{ x: -30 }}
                transition={{ type: 'spring', stiffness: 120 }}
              >
                <div className="layer layer-top half" />
                <div className="layer layer-mid half" />
                <div className="layer layer-bot half" />
              </motion.div>
              <motion.div
                className="cake-half right"
                initial={{ x: 0 }}
                animate={{ x: 30 }}
                transition={{ type: 'spring', stiffness: 120 }}
              >
                <div className="layer layer-top half" />
                <div className="layer layer-mid half" />
                <div className="layer layer-bot half" />
              </motion.div>
            </>
          )}
        </div>
      </motion.div>

      <p className="section-sub cake-hint">
        {cut ? '✨ Perfect slice!' : 'Drag across the cake to cut a slice'}
      </p>

      <AnimatePresence>
        {cut && (
          <motion.div
            className="cake-celebration"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p>🎉 You cut the cake! Here&apos;s your slice!</p>
            <div className="slices">🍰 🍰 🍰</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
