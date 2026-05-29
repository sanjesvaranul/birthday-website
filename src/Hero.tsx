import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './index (1)'
const reelVideo = ''
import styles from './Hero.module.css'

// ─── Replace with the birthday person's name & date ───────────────────────────
const BIRTHDAY_NAME = 'MUKILUHHH'          // ← EDIT ME
const BIRTHDAY_AGE  = '20'                 // ← EDIT ME  
const BIRTHDAY_DATE = 'JUNE 02, 2026'       // ← EDIT ME
// ─────────────────────────────────────────────────────────────────────────────

const letters = BIRTHDAY_NAME.split('')

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduced  = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  // Mute + play on mount
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted  = true
    v.loop   = true
    v.volume = 0
    v.play().catch(() => {/* autoplay blocked — video hidden, fallback visible */})
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className={styles.hero} aria-label="Birthday hero banner">
      {/* ── Background video ── */}
      <div className={styles.videoWrap} aria-hidden="true">
        <video
          ref={videoRef}
          className={styles.video}
          playsInline
          autoPlay
          muted
          loop
          preload="auto"
          onCanPlay={() => setLoaded(true)}
        >
          <source src={reelVideo} type="video/mp4" />
        </video>
        <div className={styles.videoOverlay} />
      </div>

      {/* ── Decorative orbs ── */}
      {!reduced && (
        <div className={styles.orbs} aria-hidden="true">
          <div className={`${styles.orb} ${styles.orb1}`} />
          <div className={`${styles.orb} ${styles.orb2}`} />
          <div className={`${styles.orb} ${styles.orb3}`} />
        </div>
      )}

      {/* ── Hero content ── */}
      <div className={`${styles.content} ${loaded ? styles.contentVisible : ''}`}>
        <span className="section-label" aria-hidden="true">celebrating</span>

        {/* ── Animated name ── */}
        <h1 className={styles.name} aria-label={`Happy Birthday ${BIRTHDAY_NAME}`}>
          <span className={styles.nameHappy}>Happy Birthday</span>
          <span className={styles.nameLetters} aria-hidden="true">
            {letters.map((ch, i) => (
              <span
                key={i}
                className={styles.nameLetter}
                style={{ animationDelay: reduced ? '0ms' : `${600 + i * 60}ms` }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
        </h1>

        {/* ── Age badge ── */}
        <div className={styles.ageBadge} aria-label={`Turning ${BIRTHDAY_AGE}`}>
          <span className={styles.ageNumber}>{BIRTHDAY_AGE}</span>
          <span className={styles.ageLabel}>years of<br/>brilliance</span>
        </div>

        {/* ── Date ── */}
        <p className={styles.date}>{BIRTHDAY_DATE}</p>

        {/* ── CTA scroll ── */}
        <a
          href="#gallery"
          className={styles.scrollCta}
          aria-label="Scroll to gallery"
        >
          <span>Explore the memories</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      {/* ── Decorative corner ornament ── */}
      <div className={styles.cornerOrnament} aria-hidden="true">
        <svg viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="28" stroke="var(--amber)" strokeWidth="0.5" strokeDasharray="4 6"/>
          <circle cx="30" cy="30" r="20" stroke="var(--amber)" strokeWidth="0.5" opacity="0.5"/>
          <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
                fontFamily="serif" fontSize="18" fill="var(--amber-light)">✦</text>
        </svg>
      </div>
    </section>
  )
}
