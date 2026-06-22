import { motion } from 'framer-motion'
import { content } from '../content'
import { useInView } from '../hooks/useInView'
import './MusicPlayer.css'

export function MusicPlayer() {
  const { ref, visible } = useInView()
  const embedUrl = `https://open.spotify.com/embed/track/${content.spotifyTrackId}?utm_source=generator&theme=0`

  return (
    <section className="section music-section" ref={ref}>
      <p className="section-label">🎵 For you</p>
      <h2 className="section-title">Playing just for you</h2>
      <p className="section-sub">The song that makes me think of you</p>

      <motion.div
        className="music-note"
        animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        ♪
      </motion.div>

      <motion.div
        className="spotify-wrap"
        initial={{ opacity: 0, y: 24 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.25, duration: 0.6 }}
      >
        <iframe
          src={embedUrl}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title={`${content.spotifyTrackName} by ${content.spotifyArtist}`}
        />
      </motion.div>
    </section>
  )
}
