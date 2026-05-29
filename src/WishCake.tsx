import { useState } from 'react'
import styles from './WishCake.module.css'

interface Candle {
  id: number
  isLit: boolean
}

const WishCake: React.FC = () => {
  const [candles, setCandles] = useState<Candle[]>(
    Array.from({ length: 3 }, (_, i) => ({ id: i, isLit: true }))
  )
  const [showMessage, setShowMessage] = useState(false)

  const handleBlowCandles = () => {
    setCandles(prev => prev.map(candle => ({ ...candle, isLit: false })))
    setShowMessage(true)
  }

  const resetCandles = () => {
    setCandles(prev => prev.map(candle => ({ ...candle, isLit: true })))
    setShowMessage(false)
  }

  return (
    <section className={styles.section} aria-labelledby="wish-heading">
      <div className={styles.container}>
        <span className="section-label">make a wish</span>
        <h2 id="wish-heading" className={styles.title}>
          Blow the <em>Candles</em>
        </h2>
        <p className={styles.subtitle}>Make a wish and light up the moment</p>

        {/* ── Cake with candles ── */}
        <div className={styles.cakeWrapper}>
          {/* Candles */}
          <div className={styles.candles}>
            {candles.map((candle) => (
              <div key={candle.id} className={styles.candleContainer}>
                {candle.isLit && (
                  <div className={styles.flame}>
                    <div className={`${styles.flamePart} ${styles.flameOuter}`} />
                    <div className={`${styles.flamePart} ${styles.flameMiddle}`} />
                    <div className={`${styles.flamePart} ${styles.flameInner}`} />
                  </div>
                )}
                <div className={styles.candleBody} />
                <div className={styles.candleWick} />
              </div>
            ))}
          </div>

          {/* Cake Layers */}
          <div className={styles.cakeBody}>
            <div className={styles.layer1}>
              <div className={styles.layerFrosting} />
            </div>
            <div className={styles.layer2}>
              <div className={styles.layerFrosting} />
            </div>
            <div className={styles.layer3}>
              <div className={styles.layerFrosting} />
            </div>
          </div>

          {/* Cake Base */}
          <div className={styles.cakeBase} />
        </div>

        {/* ── Buttons ── */}
        <div className={styles.controls}>
          <button
            onClick={handleBlowCandles}
            className={styles.blowButton}
            disabled={!candles.some(c => c.isLit)}
            type="button"
            aria-label="Blow out the candles"
          >
            <span className={styles.blowEmoji}>🌬️</span>
            Blow the Candles
          </button>
          {!candles.some(c => c.isLit) && (
            <button
              onClick={resetCandles}
              className={styles.resetButton}
              type="button"
              aria-label="Reset candles"
            >
              Try Again
            </button>
          )}
        </div>

        {/* ── Wish message ── */}
        {showMessage && (
          <div className={styles.wishMessage} role="status" aria-live="polite">
            <span className={styles.wishEmoji}>✨</span>
            <p>Wish made! May it come true</p>
            <span className={styles.wishEmoji}>✨</span>
          </div>
        )}
      </div>
    </section>
  )
}

export default WishCake
