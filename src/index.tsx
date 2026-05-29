// shared/index.tsx — AnimatedText + Footer exports
import { useIntersectionObserver } from './index (1)'
import animStyles from './AnimatedText.module.css'
import footerStyles from './Footer.module.css'

interface AnimatedTextProps {
  children: React.ReactNode
  tag?: 'div' | 'p' | 'span' | 'section' | 'article'
  delay?: number
  className?: string
}

export function AnimatedText({
  children,
  tag: Tag = 'div',
  delay = 0,
  className = '',
}: AnimatedTextProps) {
  const [ref, visible] = useIntersectionObserver<HTMLDivElement>()

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref}
      className={`${animStyles.animText} ${visible ? animStyles.animTextVisible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function Footer() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '🎂 Birthday Celebration',
        text: 'Check out this special birthday page!',
        url: window.location.href,
      }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(window.location.href)
        .then(() => alert('Link copied! 🔗'))
    }
  }

  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.inner}>
        <div className={footerStyles.divider}>
          <span className={footerStyles.star}>✦</span>
        </div>
        <p className={footerStyles.quote}>
          "May every year bring you closer to your dreams,
          and every day be filled with golden moments."
        </p>
        <button onClick={handleShare} className={footerStyles.shareBtn} type="button">
          Share this page
        </button>
        <p className={footerStyles.copy}>
          Made with ❤️ · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
