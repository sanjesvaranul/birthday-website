import { useState, useId } from 'react'
import { useLocalStorage, useIntersectionObserver, useReducedMotion } from './index (1)'
import type { GuestbookMessage } from './index'
import styles from './Guestbook.module.css'

const EMOJI_OPTIONS = ['🎂','🎉','🎊','❤️','🌟','🥳','🎁','💫','🔥','🙌']

// Pre-seeded messages — optional, remove if you want empty start
const SEED_MESSAGES: GuestbookMessage[] = [
  {
    id: 'seed-1',
    name: 'Your Best Friend',
    message: 'Happy birthday to the most amazing person I know! Every adventure is better with you. Here\'s to many more memories! 🎉',
    emoji: '🥳',
    timestamp: new Date().toISOString(),
  },
]

export default function Guestbook() {
  const [ref, visible] = useIntersectionObserver<HTMLElement>()
  const reduced = useReducedMotion()
  const nameId  = useId()
  const msgId   = useId()
  const emojiId = useId()

  const [messages, setMessages] = useLocalStorage<GuestbookMessage[]>('birthday-guestbook-v1', SEED_MESSAGES)
  const [name,     setName]     = useState('')
  const [message,  setMessage]  = useState('')
  const [emoji,    setEmoji]    = useState('🎉')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]        = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) { setError('Please add your name 👋'); return }
    if (!message.trim()) { setError('Don\'t forget to write your wish! 💬'); return }
    if (message.trim().length < 5) { setError('A little more words please! ✍️'); return }

    const newMsg: GuestbookMessage = {
      id:        `msg-${Date.now()}`,
      name:      name.trim(),
      message:   message.trim(),
      emoji,
      timestamp: new Date().toISOString(),
    }

    setMessages(prev => [newMsg, ...prev])
    setName('')
    setMessage('')
    setEmoji('🎉')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    })

  return (
    <section
      id="guestbook"
      ref={ref}
      className={`${styles.guestbook} ${visible ? styles.visible : ''}`}
      aria-labelledby="guestbook-heading"
    >
      {/* ── Decorative background ── */}
      <div className={styles.bgDecor} aria-hidden="true" />

      <div className={styles.inner}>
        {/* ── Header ── */}
        <div className={styles.header}>
          <span className="section-label">wishes</span>
          <h2 id="guestbook-heading" className={styles.title}>
            Leave a <em>wish</em>
          </h2>
          <p className={styles.subtitle}>Your words will be treasured forever</p>
        </div>

        <div className={styles.columns}>
          {/* ── Form ── */}
          <form
            className={styles.form}
            onSubmit={handleSubmit}
            aria-label="Birthday wish form"
            noValidate
          >
            {/* Name */}
            <div className={styles.field}>
              <label htmlFor={nameId} className={styles.label}>
                Your name
              </label>
              <input
                id={nameId}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name..."
                className={styles.input}
                maxLength={40}
                aria-required="true"
              />
            </div>

            {/* Message */}
            <div className={styles.field}>
              <label htmlFor={msgId} className={styles.label}>
                Your wish
              </label>
              <textarea
                id={msgId}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Write your birthday wish here..."
                className={`${styles.input} ${styles.textarea}`}
                rows={4}
                maxLength={280}
                aria-required="true"
              />
              <span className={styles.charCount}>{message.length}/280</span>
            </div>

            {/* Emoji */}
            <div className={styles.field}>
              <fieldset className={styles.emojiFieldset}>
                <legend className={styles.label}>Pick your vibe</legend>
                <div className={styles.emojiGrid} role="group">
                  {EMOJI_OPTIONS.map(em => (
                    <label key={em} className={styles.emojiLabel}>
                      <input
                        type="radio"
                        name={emojiId}
                        value={em}
                        checked={emoji === em}
                        onChange={() => setEmoji(em)}
                        className={styles.emojiRadio}
                        aria-label={em}
                      />
                      <span className={`${styles.emojiBtn} ${emoji === em ? styles.emojiBtnActive : ''}`}>
                        {em}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Error */}
            {error && (
              <p className={styles.error} role="alert">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`${styles.submitBtn} ${submitted ? styles.submitSuccess : ''}`}
              aria-label="Send birthday wish"
            >
              {submitted ? '✅ Wish sent!' : 'Send wish 🎁'}
            </button>
          </form>

          {/* ── Messages feed ── */}
          <div className={styles.feed} aria-label="Birthday wishes" aria-live="polite">
            {messages.length === 0 ? (
              <p className={styles.emptyState}>Be the first to leave a wish! 🎉</p>
            ) : (
              messages.map((msg, i) => (
                <article
                  key={msg.id}
                  className={styles.card}
                  style={reduced ? {} : { animationDelay: `${i * 80}ms` }}
                  aria-label={`Wish from ${msg.name}`}
                >
                  <div className={styles.cardHeader}>
                    <span className={styles.cardEmoji}>{msg.emoji}</span>
                    <div>
                      <p className={styles.cardName}>{msg.name}</p>
                      <time className={styles.cardDate} dateTime={msg.timestamp}>
                        {formatDate(msg.timestamp)}
                      </time>
                    </div>
                  </div>
                  <p className={styles.cardMsg}>"{msg.message}"</p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
