import { useState, useEffect } from 'react'
import styles from './Navigation.module.css'

const NAV_LINKS = [
  { href: '#gallery',   label: 'Gallery'   },
  { href: '#timeline',  label: 'Story'     },
]

export default function Navigation() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [activeHash, setActiveHash] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection-based active section tracking
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1))
    const observers: IntersectionObserver[] = []

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveHash(`#${id}`) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const handleNav = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}
      role="banner"
    >
      <a href="#top" className={styles.logo} aria-label="Back to top">
        <span className={styles.logoEmoji}>✦</span>
        <span className={styles.logoText}>Birthday</span>
      </a>

      {/* Desktop nav */}
      <nav aria-label="Main navigation" className={styles.desktop}>
        <ul role="list" className={styles.navList}>
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                className={`${styles.navLink} ${activeHash === link.href ? styles.navLinkActive : ''}`}
                onClick={() => handleNav(link.href)}
                type="button"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile hamburger */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
        onClick={() => setMenuOpen(o => !o)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        type="button"
      >
        <span /><span /><span />
      </button>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          className={styles.drawer}
          aria-label="Mobile navigation"
        >
          <ul role="list">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <button
                  className={`${styles.drawerLink} ${activeHash === link.href ? styles.drawerLinkActive : ''}`}
                  onClick={() => handleNav(link.href)}
                  type="button"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
