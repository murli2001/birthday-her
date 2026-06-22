import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import './PhotoGallery.css'

type Props = {
  variant: 'her' | 'ours'
}

function photoSrc(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

export function PhotoGallery({ variant }: Props) {
  const { ref, visible } = useInView()
  const photos = variant === 'her' ? content.herPhotos : content.ourPhotos
  const [revealed, setRevealed] = useState(0)
  const allRevealed = revealed >= photos.length

  const handleCameraClick = () => {
    if (revealed < photos.length) setRevealed((r) => r + 1)
  }

  const isHer = variant === 'her'

  return (
    <section className={`section gallery-section ${variant}`} ref={ref}>
      <p className="section-label">{isHer ? '📷 Just for you' : '✦ Memories ✦'}</p>
      <h2 className="section-title">
        {isHer ? 'I saved these for you' : 'Our beautiful story'}
      </h2>

      {!isHer && (
        <p className="section-sub">Moments that mean the world to me</p>
      )}

      <motion.button
        type="button"
        className={`camera-btn ${allRevealed ? 'done' : ''}`}
        onClick={handleCameraClick}
        disabled={allRevealed}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2 }}
        aria-label="Reveal next photo"
      >
        <span className="camera-icon">📷</span>
        {!allRevealed && <span className="camera-pulse" />}
      </motion.button>

      <p className="gallery-status">
        {allRevealed
          ? `All photos revealed! · ${photos.length} photos`
          : isHer
            ? 'Click the camera'
            : `${revealed} of ${photos.length} revealed`}
      </p>

      <div className="polaroid-grid">
        <AnimatePresence>
          {photos.slice(0, revealed).map((photo, i) => (
            <motion.figure
              key={photo.src}
              className="polaroid"
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -4 : 4 }}
              animate={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -3 : 3 }}
              transition={{ type: 'spring', stiffness: 100, delay: i * 0.05 }}
            >
              <div className="polaroid-img-wrap">
                <img src={photoSrc(photo.src)} alt={photo.caption} loading="lazy" />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
