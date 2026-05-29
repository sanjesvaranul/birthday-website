import { useEffect, useRef } from 'react'
import styles from './VideoModal.module.css'
import birthdayVideo from "./assets/video/birthday-surprise.mp4";

interface VideoModalProps {
  onClose: () => void
}

const VideoModal: React.FC<VideoModalProps> = ({ onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'auto'
    }
  }, [onClose])

  // Auto-play video on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn('Autoplay prevented:', err)
      })
    }
  }, [videoRef])

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    onClose()
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only close if clicking the backdrop itself, not the content
    if (e.target === modalRef.current) {
      handleClose()
    }
  }

  return (
    <div
      ref={modalRef}
      className={styles.modal}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-title"
      tabIndex={-1}
    >
      <div className={styles.content}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          className={styles.closeButton}
          aria-label="Close video"
          type="button"
          title="Press ESC to close"
        >
          <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
            <path
              d="M18 6 6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Video Container */}
        <div className={styles.videoContainer}>
          <video
            ref={videoRef}
            className={styles.video}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            aria-label="Birthday surprise video"
          >
            <source src={birthdayVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Info Text */}
        <div className={styles.info}>
          <p id="video-title">🎁 Your Birthday Surprise</p>
          <span className={styles.hint}>Press ESC or click outside to close</span>
        </div>
      </div>
    </div>
  )
}

export default VideoModal
