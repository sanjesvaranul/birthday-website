import { useState, useCallback } from 'react'
import { useIntersectionObserver, useReducedMotion } from './index (1)'
import type { GalleryImage } from './index'
import groupPhoto from './assets/images/group-photo.jpeg'
import sunsetPortrait from './assets/images/sunset-portrait.jpeg'
import corridorCollage from './assets/images/corridor-collage.jpeg'
import paisleyPortrait from './assets/images/paisley-portrait.jpeg'
import styles from './Gallery.module.css'
// ── Gallery data — edit captions to personalise ───────────────────────────────
const IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    src: sunsetPortrait,
    alt: 'Golden hour portrait in a paddy field',
    caption: 'Golden hour magic 🌅',
    width: 960, height: 1280,
  },
  {
    id: 'g2',
    src: groupPhoto,
    alt: 'Three friends on the college ground',
    caption: 'The gang, always together 🖤',
    width: 1561, height: 1512,
  },
  {
    id: 'g3',
    src: paisleyPortrait,
    alt: 'Portrait on a basketball court',
    caption: 'Court side drip 🏀',
    width: 1080, height: 1618,
  },
  {
    id: 'g4',
    src: corridorCollage,
    alt: '4-panel corridor photoshoot collage',
    caption: 'College corridor vibes 🏛️',
    width: 1080, height: 1772,
  },
]
// ─────────────────────────────────────────────────────────────────────────────

interface LightboxProps {
  image: GalleryImage
  total: number
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function Lightbox({ image, total, index, onClose, onPrev, onNext }: LightboxProps) {
  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowLeft') onPrev()
    if (e.key === 'ArrowRight') onNext()
  }, [onClose, onPrev, onNext])

  return (
    <div
      className={styles.lightboxOverlay}
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${total}: ${image.caption}`}
      tabIndex={0}
    >
      <div className={styles.lightboxContent} onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className={styles.lightboxClose} onClick={onClose} aria-label="Close lightbox">
          <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Prev */}
        {total > 1 && (
          <button className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={onPrev} aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}

        <img src={image.src} alt={image.alt} className={styles.lightboxImg} />

        {/* Next */}
        {total > 1 && (
          <button className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={onNext} aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}

        <p className={styles.lightboxCaption}>{image.caption}</p>
        <span className={styles.lightboxCounter}>{index + 1} / {total}</span>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [ref, visible] = useIntersectionObserver<HTMLElement>()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const reduced = useReducedMotion()

  const openLightbox  = (i: number) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage     = () => setLightboxIndex(i => i !== null ? (i - 1 + IMAGES.length) % IMAGES.length : null)
  const nextImage     = () => setLightboxIndex(i => i !== null ? (i + 1) % IMAGES.length : null)

  return (
    <section
      id="gallery"
      ref={ref}
      className={`${styles.gallery} ${visible ? styles.galleryVisible : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className={styles.galleryHeader}>
        <span className="section-label">memories</span>
        <h2 id="gallery-heading" className={styles.galleryTitle}>
          Frames of a <em>beautiful</em> life
        </h2>
        <p className={styles.gallerySubtitle}>Every picture tells the story of you</p>
      </div>

      {/* ── Masonry grid ── */}
      <div className={styles.grid} role="list">
        {IMAGES.map((img, i) => (
          <div
            key={img.id}
            className={styles.gridItem}
            role="listitem"
            style={reduced ? {} : { animationDelay: `${i * 120}ms` }}
          >
            <button
              className={styles.gridBtn}
              onClick={() => openLightbox(i)}
              aria-label={`Open: ${img.caption}`}
              type="button"
            >
              <img
                src={img.src}
                alt={img.alt}
                className={styles.gridImg}
                loading="lazy"
              />
              <div className={styles.gridOverlay}>
                <span className={styles.gridCaption}>{img.caption}</span>
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <Lightbox
          image={IMAGES[lightboxIndex]}
          total={IMAGES.length}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  )
}
