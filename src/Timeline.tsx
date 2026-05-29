import { useIntersectionObserver, useReducedMotion } from './index (1)'
import type { TimelineEntry } from './index'
import styles from './Timeline.module.css'

// ── Timeline data — personalise all entries ──────────────────────────────────
const TIMELINE: TimelineEntry[] = [
  {
    id: 't1',
    year: '2006',
    title: 'The Beginning',
    description: 'A star was born. The world just didn\'t know it yet. From day one, you brought something special to every room you entered.',
    emoji: '🌟',
    highlight: false,
  },
  {
    id: 't2',
    year: '2023',
    title: 'The College Chapter',
    description: 'Only done something little special more to gooo.',
    emoji: '📚',
    highlight: false,
  },
  {
    id: 't3',
    year: '2025',
    title: 'The Homies',
    description: 'Ended up going out without mee.',
    emoji: '😭',
    highlight: true,
  },
  {
    id: 't4',
    year: '2025',
    title: 'Sathana\'s Era Started',
    description: 'May you guys END UP TOGETHER ALWAYS.',
    emoji: '💖',
    highlight: false,
  },
  {
    id: 't5',
    year: '2026',
    title: 'Today — A New Chapter',
    description: 'Another trip around the sun. More adventures ahead, more laughter to share, more memories to make. Happy Birthday! 🎂',
    emoji: '🎉',
    highlight: true,
  },
]
// ─────────────────────────────────────────────────────────────────────────────

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const [ref, visible] = useIntersectionObserver<HTMLLIElement>({ threshold: 0.2 })
  const reduced        = useReducedMotion()
  const isLeft         = index % 2 === 0

  return (
    <li
      ref={ref}
      className={`
        ${styles.item}
        ${visible ? styles.itemVisible : ''}
        ${isLeft ? styles.itemLeft : styles.itemRight}
        ${entry.highlight ? styles.itemHighlight : ''}
      `}
      style={reduced ? {} : { transitionDelay: `${index * 100}ms` }}
    >
      {/* ── Year node on the spine ── */}
      <div className={styles.node} aria-hidden="true">
        <span className={styles.nodeEmoji}>{entry.emoji}</span>
      </div>

      {/* ── Card ── */}
      <div className={styles.card}>
        <span className={styles.cardYear}>{entry.year}</span>
        <h3 className={styles.cardTitle}>{entry.title}</h3>
        <p className={styles.cardDesc}>{entry.description}</p>
        {entry.highlight && (
          <div className={styles.cardGlow} aria-hidden="true" />
        )}
      </div>
    </li>
  )
}

export default function Timeline() {
  const [ref, visible] = useIntersectionObserver<HTMLElement>()

  return (
    <section
      id="timeline"
      ref={ref}
      className={`${styles.timeline} ${visible ? styles.timelineVisible : ''}`}
      aria-labelledby="timeline-heading"
    >
      <div className={styles.header}>
        <span className="section-label">the journey</span>
        <h2 id="timeline-heading" className={styles.title}>
          Years written<br/><em>in gold</em>
        </h2>
        <p className={styles.subtitle}>Every chapter that brought you here</p>
      </div>

      {/* ── Spine ── */}
      <div className={styles.spineWrap} aria-hidden="true">
        <div className={styles.spine} />
      </div>

      <ol className={styles.list} aria-label="Birthday timeline">
        {TIMELINE.map((entry, i) => (
          <TimelineItem key={entry.id} entry={entry} index={i} />
        ))}
      </ol>
    </section>
  )
}
