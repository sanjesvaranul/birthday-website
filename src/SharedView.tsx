import { Link } from 'react-router-dom'
//import sunsetPortrait from '@/assets/images/sunset-portrait.jpeg'
//import groupPhoto     from '@/assets/images/group-photo.jpeg'
import styles from './SharedView.module.css'

/**
 * /shared — A lightweight, public-safe view of the birthday page.
 * Useful when you want to share a clean link without exposing the full site.
 * No guestbook is shown here (to avoid drive-by messages).
 */
export default function SharedView() {
  return (
    <main className={styles.shared}>
      <div className={styles.card}>
        {/* ── Hero photo ── */}
        <div>
  <h2>Birthday Photos</h2>
  <p>Photos not available.</p>
</div>

        {/* ── Text ── */}
        <div className={styles.content}>
          <span className={styles.confetti} aria-hidden="true">🎊</span>
          <h1 className={styles.title}>Happy Birthday!</h1>
          <p className={styles.subtitle}>
            Someone special is celebrating today.
            Join in and leave a birthday wish.
          </p>

          <div className={styles.actions}>
            <Link to="/#guestbook" className={styles.ctaBtn}>
              Leave a wish 🎁
            </Link>
            <Link to="/" className={styles.secondaryBtn}>
              View full site →
            </Link>
          </div>
        </div>
      </div>

      {/* Ambient glow */}
      <div className={styles.glow} aria-hidden="true" />
    </main>
  )
}
