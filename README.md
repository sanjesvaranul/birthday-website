# 🎂 Birthday Website

A personalised, animated birthday celebration website built with React + TypeScript.
**Theme: Golden Hour Editorial** — deep midnight navy, warm amber, and rust earth tones
inspired by Tamil Nadu golden-hour photography and college friendships.

---

## ✅ Asset Inventory

| File | Role | Dimensions | Size |
|------|------|-----------|------|
| `src/assets/images/group-photo.jpeg` | Gallery card 2 + SharedView | 1561×1512 | 250 KB |
| `src/assets/images/sunset-portrait.jpeg` | Gallery hero card 1 + SharedView | 960×1280 | 96 KB |
| `src/assets/images/corridor-collage.jpeg` | Gallery card 4 | 1080×1772 | 186 KB |
| `src/assets/images/paisley-portrait.jpeg` | Gallery card 3 | 1080×1618 | 184 KB |
| `src/assets/video/reel.mp4` | Hero background video (muted, looped) | — | 2.9 MB |

> **Note:** All images are from the birthday person and their friends. No third-party
> stock photos or licensed media are used. Attribution is personal.

### Recommended image optimisation (optional, before deploy)
```bash
# Install squoosh-cli
npm install -g @squoosh/cli

# Optimise all JPEGs to WebP (saves ~60%)
squoosh-cli --webp '{}' src/assets/images/*.jpeg

# Then update imports in Gallery.tsx and other files:
# import groupPhoto from '@/assets/images/group-photo.webp'
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--midnight` | `#0D0D14` | Page background |
| `--navy-mid` | `#1F2937` | Cards & panels |
| `--amber` | `#F59E0B` | Primary accent, highlights |
| `--amber-light` | `#FCD34D` | Text shimmer, glows |
| `--rust` | `#C2410C` | Gradient warm end |
| `--cream` | `#FEF9F0` | Body text |
| `--muted` | `#9CA3AF` | Secondary text |

**Fonts (Google Fonts, loaded in index.html):**
- `Cormorant Garamond` — Display/headings (elegant editorial serif)
- `DM Sans` — Body & UI (clean, modern)
- `Bebas Neue` — Accent numbers (year / age badges)

---

## 🗂 Project Structure

```
birthday-website/
├── index.html                      ← Entry HTML + font preloads
├── vite.config.ts                  ← Vite build config
├── tsconfig.json
├── package.json
├── src/
│   ├── main.tsx                    ← React root
│   ├── App.tsx                     ← Router + grain overlay
│   ├── index.css                   ← Design tokens + global CSS
│   ├── vite-env.d.ts               ← Asset type declarations
│   │
│   ├── assets/
│   │   ├── images/                 ← All JPEG photos
│   │   └── video/                  ← reel.mp4
│   │
│   ├── components/
│   │   ├── Hero/                   ← Full-screen video hero + animated name
│   │   ├── Gallery/                ← Masonry grid + lightbox
│   │   ├── Timeline/               ← Vertical scroll-triggered timeline
│   │   ├── Guestbook/              ← Form + localStorage messages feed
│   │   ├── Navigation/             ← Sticky header + mobile drawer
│   │   └── shared/                 ← AnimatedText + Footer helpers
│   │
│   ├── pages/
│   │   ├── Home.tsx                ← Assembles all sections
│   │   └── SharedView.tsx          ← Lightweight public share page (/shared)
│   │
│   ├── hooks/
│   │   └── index.ts                ← useIntersectionObserver, useLocalStorage,
│   │                                   useReducedMotion
│   └── types/
│       └── index.ts                ← GalleryImage, TimelineEntry, GuestbookMessage
```

---

## ✏️ Personalisation Checklist

Before running, open these files and fill in the `← EDIT ME` placeholders:

| File | What to change |
|------|---------------|
| `src/components/Hero/Hero.tsx` | `BIRTHDAY_NAME`, `BIRTHDAY_AGE`, `BIRTHDAY_DATE` |
| `src/components/Timeline/Timeline.tsx` | `TIMELINE` array — update years, titles, descriptions |
| `src/components/Guestbook/Guestbook.tsx` | `SEED_MESSAGES` — change or remove the placeholder message |
| `index.html` | `<title>`, `og:title`, `og:description` meta tags |

---

## 🚀 Running Locally

### Prerequisites
- **Node.js ≥ 18** — [nodejs.org](https://nodejs.org)
- **npm ≥ 9** (comes with Node)

### Quick start
```bash
# 1. Clone / unzip the project
cd birthday-website

# 2. Install dependencies
npm install

# 3. Start dev server (hot reload)
npm run dev
# → opens at http://localhost:5173

# 4. Build for production
npm run build
# → output in ./dist/

# 5. Preview production build locally
npm run preview
# → opens at http://localhost:4173
```

---

## 🌐 Deployment

### Option 1 — Vercel (recommended, free)
```bash
npm install -g vercel
vercel          # follow prompts; auto-detects Vite
# Production URL will be printed
```
No extra config needed. Vercel handles SPA routing automatically.

### Option 2 — Netlify (free)
```bash
npm run build

# Drag-and-drop: go to app.netlify.com → Sites → drag the ./dist folder
# OR via CLI:
npm install -g netlify-cli
netlify deploy --prod --dir dist
```
Add a `public/_redirects` file for SPA routing:
```
/*    /index.html   200
```

### Option 3 — GitHub Pages
```bash
# In package.json, set:
# "homepage": "https://<username>.github.io/<repo-name>"
# In vite.config.ts, set:
# base: '/<repo-name>/'

npm install --save-dev gh-pages
npm run deploy:gh   # runs build + gh-pages -d dist
```

---

## ♿ Accessibility Features

- ARIA `role`, `aria-label`, `aria-modal`, `aria-live` on all interactive elements
- Full keyboard navigation: lightbox (←/→/Esc), nav links, guestbook form
- `:focus-visible` ring in amber on all focusable elements
- `prefers-reduced-motion` — all CSS animations respect the OS setting
- `prefers-contrast: high` — bumps amber/cream contrast
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<time>`
- Screen-reader-only labels via `.visually-hidden`

---

## 🗺 Component Diagram

```
App
├── Navigation          (sticky header, active-section tracking)
└── Home (page)
    ├── Hero            (video bg, animated name letters, age badge)
    ├── Gallery         (masonry grid, Lightbox modal)
    │   └── Lightbox    (prev/next/close, keyboard nav)
    ├── Timeline        (vertical spine, scroll-triggered items)
    │   └── TimelineItem (intersection-observed cards)
    └── Guestbook       (form + localStorage feed)
        └── Footer      (quote, share button)

/shared (page)
└── SharedView          (hero cards, CTA link to guestbook)
```

---

## 📅 Phased Roadmap

| Phase | Feature | Status |
|-------|---------|--------|
| MVP | Hero + Gallery + Timeline + Guestbook | ✅ Done |
| MVP | localStorage persistence | ✅ Done |
| MVP | Mobile-first responsive design | ✅ Done |
| MVP | Accessibility (ARIA, keyboard, a11y) | ✅ Done |
| MVP | Shareable `/shared` view | ✅ Done |
| Phase 2 | Backend guestbook (Supabase / Firebase) | 🔜 |
| Phase 2 | Password-protected admin to delete messages | 🔜 |
| Phase 2 | Confetti burst on page load | 🔜 |
| Phase 2 | Music player (Tamil/indie birthday tracks) | 🔜 |
| Phase 3 | WhatsApp share deep-link | 🔜 |
| Phase 3 | PWA (offline, installable) | 🔜 |

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3 | UI framework |
| react-dom | ^18.3 | DOM rendering |
| react-router-dom | ^6.26 | SPA routing |
| vite | ^5.4 | Build tool |
| typescript | ^5.5 | Type safety |

No external animation libraries, no heavy UI kits — everything is custom CSS Modules.

---

## 🤝 Credits

All photographs are personal photos shared with permission.
No stock images, licensed fonts beyond Google Fonts, or copyrighted media were used.

---

*Built with ❤️ — Happy Birthday!* 🎂
