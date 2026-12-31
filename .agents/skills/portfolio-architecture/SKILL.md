---
name: portfolio-architecture
description: Defines the architecture, file structure, tech stack, responsive breakpoints, theming system, and component conventions for the davidabe.dev portfolio site.
---

# Portfolio Architecture & Component Standards

This skill documents the architecture, conventions, and design patterns used in
David Abe's portfolio at **davidabe.dev**.

---

## 1. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (Vite) |
| Language | JavaScript (`.jsx` files, not TypeScript) |
| Styling | Tailwind CSS + CSS custom properties for theming |
| Hosting | Vercel (static SPA + serverless API functions) |
| Contact API | Vercel Serverless Function (`api/contact.js`) → Resend |
| Domain | `www.davidabe.dev` (Name.com → Vercel) |
| Email sender | `hello@davidabe.dev` via Resend (verified domain) |

---

## 2. Project Structure

```
david-portfolio/
├── .agents/skills/         # Agent skills (tracked in Git)
├── api/
│   └── contact.js          # Serverless contact form handler (Resend)
├── public/                 # Static assets (copied to dist/ at build)
│   ├── demos/              # Illustrative Open Source terminal demo SVGs
│   │   ├── benchpress-demo.svg
│   │   ├── faultline-demo.svg
│   │   └── tattle-demo.svg
│   ├── 404.html            # Custom 404 page (noindex)
│   ├── apple-touch-icon.png
│   ├── david-abe-cv.pdf    # Downloadable CV
│   ├── favicon-*.png       # Favicons (16x16, 32x32)
│   ├── favicon.svg         # SVG favicon (primary)
│   ├── og-image.png        # Open Graph preview image (1200x630)
│   ├── robots.txt          # Search & AI crawler rules
│   └── sitemap.xml         # Generated sitemap (prebuild)
├── scripts/
│   └── generate-sitemap.mjs # Updates public/sitemap.xml lastmod on build
├── seo/
│   └── crawl-content.html  # Static profile HTML injected into #root at build
├── src/
│   ├── assets/             # Images bundled by Vite (david.jpeg)
│   ├── components/         # Layout components
│   │   ├── GitHubActivity.jsx   # Live GitHub contribution graph
│   │   ├── MobileDrawer.jsx     # Slide-in nav for mobile (<768px)
│   │   ├── MobileHeader.jsx     # Top bar for mobile (<768px)
│   │   ├── Sidebar.jsx          # Desktop sidebar (≥768px)
│   │   ├── TabBar.jsx           # Open file tabs (desktop)
│   │   └── Terminal.jsx         # Interactive terminal emulator
│   ├── hooks/
│   │   └── useTypingAnimation.js  # Boot sequence typing effect
│   ├── ui/                 # Reusable UI primitives
│   │   ├── Chip.jsx             # Tech stack tag (5 color variants)
│   │   ├── Point.jsx            # Bullet point with green chevron
│   │   ├── ProjectView.jsx      # Shared project detail page shell
│   │   ├── SettingsIcon.jsx     # Shared settings gear SVG
│   │   ├── SidebarBtn.jsx       # Navigation button
│   │   ├── ViewBreadcrumb.jsx   # Clickable ~/portfolio / <file> header
│   │   └── VoteDiagram.jsx      # SmartBallot transaction flow SVG
│   ├── views/              # Tab content (one per "file" in the IDE)
│   │   ├── ReadmeView.jsx       # README.md — bio, skills grid, GitHub
│   │   ├── SmartBallotView.jsx  # smart-ballot.ts — team voting project
│   │   ├── FaultlineView.jsx    # faultline.rs — API fault injection (open-source)
│   │   ├── TattleView.jsx       # tattle.rs — install tracing (open-source)
│   │   ├── BenchpressView.jsx   # benchpress.py — prompt test runner (open-source)
│   │   ├── TidemarkView.jsx     # tidemark.rs — Windows memory monitor (open-source)
│   │   ├── LigatureView.jsx     # ligature.rs — offline typing assistant (open-source)
│   │   ├── VeroView.jsx         # vero-lending.ts — private lending app
│   │   ├── AbodeView.jsx        # abode-booking.ts — private short-let app
│   │   ├── RevertiiView.jsx     # revertii.ts — live subscription PWA
│   │   ├── NextechView.jsx      # nextech-portal.ts — live CMS + portal
│   │   ├── MeridianView.jsx     # meridian-engine.ts — private FX research
│   │   ├── SiwesView.jsx        # siwes-portal.ts (archive)
│   │   ├── LandscaleView.jsx    # landscale-api.ts (archive)
│   │   ├── ExperienceView.jsx   # experience.json — work history + certs
│   │   ├── ContactView.jsx      # contact.json — email form
│   │   └── SettingsView.jsx     # settings.json — theme/font/wrap
│   ├── App.jsx             # Root layout orchestrator
│   ├── constants.js        # Links, tab config, terminal commands
│   ├── index.css           # Tailwind base + theme CSS variables
│   └── main.jsx            # React entry point
├── index.html              # HTML shell with meta/OG tags
├── vercel.json             # Rewrites, security headers, caching
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── package.json            # Dependencies and scripts
```

---

## 3. Navigation & Responsive Breakpoints

The UI mimics a VS Code IDE. The layout uses `h-[100dvh]` and `overflow-hidden`
on the root container. Internal scrolling is handled per-component.

- **Explorer folders (`Sidebar.jsx` & `MobileDrawer.jsx`):**
  - `projects` (open by default): `smartballot`, `vero`, `abode`, `revertii`, `nextech`, `meridian`
  - `open-source` (open by default): `faultline`, `tattle`, `benchpress`, `tidemark`, `ligature`
  - `archive` (closed by default): `siwes`, `landscale`

| Breakpoint | Layout |
|---|---|
| `<768px` (mobile) | `MobileHeader` + `MobileDrawer` (hamburger slide-in, `w-72`). Terminal height `150px`. No status bar. No TabBar. |
| `≥768px` (`md:`) | `Sidebar` (`md:w-56`) + `TabBar` + content area + Terminal (`210px`). Status bar at bottom. |
| `≥640px` (`sm:`) | Skills grid switches to `grid-cols-2`. Content padding increases to `sm:p-6`. |

---

## 4. Theming System

Four themes controlled via CSS custom properties in `index.css`:

| Theme | ID | Base |
|---|---|---|
| GitHub Dark (default) | `github-dark` | `#0d1117` bg |
| Dracula | `dracula` | `#282a36` bg |
| Monokai | `monokai` | `#272822` bg |
| One Dark | `one-dark` | `#282c34` bg |

Themes are applied by adding a class to the root element (e.g. `.theme-dracula`).
The status bar `theme-color` meta tag is `#0d1117`.

Settings also control:
- **Font size:** 12px / 14px / 16px (via `.font-size-small` / `.font-size-medium` / `.font-size-large`)
- **Word wrap:** toggle `.word-wrap-enabled` class

---

## 5. Component Conventions

### Shared UI Components
- **`Chip`** — Used for tech stack tags. 5 variants: `default`, `blue`, `green`, `orange`, `purple`.
- **`Point`** — Bullet point with green `ChevronRight` icon. Used in all engineering work sections.
- **`ProjectView`** — Shared view shell for project and open-source pages (`FaultlineView`, `TattleView`, `BenchpressView`, `TidemarkView`, `LigatureView`, `VeroView`, `AbodeView`, `RevertiiView`, `NextechView`, `MeridianView`). Supports optional `links`, `demo`, and `install` props.
- **`SettingsIcon`** — Shared SVG, imported from `src/ui/SettingsIcon.jsx` (not duplicated).
- **`SidebarBtn`** — Navigation items in sidebar and mobile drawer.
- **`ViewBreadcrumb`** — Clickable `~/portfolio / <file>` breadcrumb with a mobile `← README.md` return link.

### Routing, Persistence & Shortcuts
- **URL hash deep-linking (`App.jsx`):** Active tab syncs with `window.location.hash` (`#readme`, `#vero`, etc.), `document.title`, and `hashchange` history navigation.
- **Settings persistence:** `theme`, `fontSize`, and `wordWrap` persist in `localStorage` (`portfolio:*` keys).
- **Terminal shortcuts:** `Ctrl+\`` / `Cmd+\`` toggles the terminal; `ArrowUp`/`ArrowDown` cycles command history; `Tab` autocompletes commands, filenames, and theme names.

### View Pattern
Each view renders content for one "tab".
All views use `space-y-7` or `space-y-8` for vertical rhythm. Common structure:
1. Header (icon + title + badge chip + optional `View Site` / `View Repo` link)
2. Summary card (`bg-[#161b22]` with accent border)
3. Engineering points / contributions (`## Key Engineering Work`)
4. Stack chips footer (`## Stack`)

---

## 6. Contact Form Architecture

```
ContactView.jsx → POST /api/contact → api/contact.js → Resend API → davidabe600@gmail.com
```

Security measures:
- **Honeypot field** (`company`) — hidden from humans, traps bots
- **HTML escaping** — `esc()` function sanitizes all user input before HTML interpolation
- **Email validation** — regex check server-side
- **Method restriction** — only POST accepted
- **Keyboard shortcut** — Ctrl+Enter to submit

---

## 7. SEO & Social

| Asset | Location | Notes |
|---|---|---|
| OG image | `public/og-image.png` | 1200×630, referenced in `index.html` |
| Favicon | `public/favicon.svg` + PNG fallbacks | SVG primary, PNG for older browsers |
| robots.txt | `public/robots.txt` | `Allow: /` with sitemap reference |
| sitemap.xml | `public/sitemap.xml` | Single URL: `https://www.davidabe.dev/` |
| Meta tags | `index.html` | Title, description, OG, Twitter card |
| Security headers | `vercel.json` | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` |
| Asset caching | `vercel.json` | `max-age=31536000, immutable` for `/assets/` |
