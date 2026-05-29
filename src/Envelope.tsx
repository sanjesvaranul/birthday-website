import React, { useState, useRef } from 'react'
import VideoModal from "./VideoModal";
import styles from './Envelope.module.css'

const CORRECT_PIN = '0212'

const Envelope: React.FC = () => {
  const [pinInput, setPinInput] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [showError, setShowError] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const envelopeRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4)
    setPinInput(value)

    if (value.length === 4) {
      if (value === CORRECT_PIN) {
        setShowError(false)
        handleEnvelopeOpen()
      } else {
        setShowError(true)
        setPinInput('')
      }
    }
  }

  const handleEnvelopeOpen = () => {
    setIsOpen(true)
    // Trigger animation and then open modal
    setTimeout(() => {
      setShowModal(true)
    }, 800)
  }

  const handleModalClose = () => {
    setShowModal(false)
  }

  return (
    <section className={styles.section} aria-labelledby="envelope-heading">
      <div className={styles.container}>
        <span className="section-label">surprise</span>
        <h2 id="envelope-heading" className={styles.title}>
          There's something <em>Inside</em>
        </h2>
        <p className={styles.subtitle}>
          Enter the PIN to reveal the surprise (Hint: A special date)
        </p>

        {/* ── Envelope ── */}
        <div className={styles.envelopeWrapper}>
          <div
            ref={envelopeRef}
            className={`${styles.envelope} ${isOpen ? styles.envelopeOpen : ''}`}
            aria-label="Birthday envelope"
          >
            {/* Envelope body */}
            <div className={styles.envelopeBody}>
              {/* Back flap */}
              <div className={styles.backFlap}>
                <div className={styles.backFlapFold} />
              </div>

              {/* Front flap */}
              <div className={`${styles.frontFlap} ${isOpen ? styles.frontFlapOpen : ''}`}>
                <div className={styles.frontFlapFold} />
                {/* Seal lock icon */}
                <div className={styles.seal} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" width="32" height="32">
                    <rect x="6" y="11" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9 11V8a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="12" cy="16" r="1" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {/* Letter inside */}
              <div className={styles.letter}>
                <p className={styles.letterText}>Open me! 💌</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── PIN Input ── */}
        <div className={styles.pinSection}>
          <label htmlFor="pin-input" className={styles.pinLabel}>
            Enter the 4-digit PIN:
          </label>
          <div
  className={styles.pinInputWrapper}
  onClick={() => inputRef.current?.focus()}
>
            <div className={styles.pinInputContainer}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={styles.pinDigit}>
                  {pinInput[i] || ''}
                </div>
              ))}
              <input
                ref={inputRef}
                id="pin-input"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={pinInput}
                onChange={handlePinChange}
                placeholder="0000"
                className={styles.pinInput}
                disabled={isOpen}
                aria-label="Enter PIN"
                autoComplete="off"
              />
            </div>
          </div>

          {showError && (
            <div className={styles.error} role="alert" aria-live="polite">
              ❌ Incorrect PIN. Try again!
            </div>
          )}
          {isOpen && (
            <div className={styles.success} role="status" aria-live="polite">
              ✅ PIN correct! Opening the surprise...
            </div>
          )}
        </div>

        {/* ── Hint ── */}
        <p className={styles.hint}>
          💡 Hint: Think of a special date in the format MMDD
        </p>
      </div>

      {/* ── Video Modal ── */}
      {showModal && <VideoModal onClose={handleModalClose} />}
    </section>
  )
}

export default Envelope
