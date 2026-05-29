import Hero from "./Hero";
import Gallery from "./Gallery";
import Timeline from "./Timeline";
import WishCake from "./WishCake";
import Envelope from "./Envelope";
import styles from './Home.module.css'

export default function Home() {
  return (
    <main id="top">
      <Hero />

      {/* ── Divider flourish ── */}
      <div className={styles.flourish} aria-hidden="true">
        <svg viewBox="0 0 200 20" fill="none" className={styles.flourishSvg}>
          <path d="M0 10 Q50 0 100 10 Q150 20 200 10" stroke="var(--amber)" strokeWidth="0.5" opacity="0.4"/>
          <circle cx="100" cy="10" r="2" fill="var(--amber)" opacity="0.6"/>
        </svg>
      </div>

      <WishCake />

      <div className={styles.flourish} aria-hidden="true">
        <svg viewBox="0 0 200 20" fill="none" className={styles.flourishSvg}>
          <path d="M0 10 Q50 20 100 10 Q150 0 200 10" stroke="var(--amber)" strokeWidth="0.5" opacity="0.3"/>
        </svg>
      </div>

      <Gallery />

      <div className={styles.flourish} aria-hidden="true">
        <svg viewBox="0 0 200 20" fill="none" className={styles.flourishSvg}>
          <path d="M0 10 Q50 0 100 10 Q150 20 200 10" stroke="var(--amber)" strokeWidth="0.5" opacity="0.4"/>
          <circle cx="100" cy="10" r="2" fill="var(--amber)" opacity="0.6"/>
        </svg>
      </div>

      <Timeline />

      <div className={styles.flourish} aria-hidden="true">
        <svg viewBox="0 0 200 20" fill="none" className={styles.flourishSvg}>
          <path d="M0 10 Q50 20 100 10 Q150 0 200 10" stroke="var(--amber)" strokeWidth="0.5" opacity="0.3"/>
        </svg>
      </div>

      <Envelope />
    </main>
  )
}
