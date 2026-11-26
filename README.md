# Ametz Collective — Landing Page

The official website for [Ametz Collective](https://ametzcollective.com), a consultancy focused on business logic, global teams, and enterprise software. Built with Gatsby 5, React 18, and GSAP animations.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | [Gatsby 5](https://www.gatsbyjs.com/) (React-based SSG) |
| UI | [React 18](https://react.dev/) |
| Animations | [GSAP 3](https://gsap.com/) with ScrollTrigger |
| Styling | CSS Modules + global CSS variables |
| Content | Markdown files via `gatsby-transformer-remark` |
| Images | `gatsby-plugin-image` + Sharp |
| Fonts | Plus Jakarta Sans, Cormorant Garamond (via Google Fonts) |
| Testing | Jest 30 + React Testing Library |
| Deployment | [Netlify](https://netlify.com) |

---

## Features

- **Animated hero** — full-screen video background at 50% playback speed with GSAP entrance animations
- **Scroll reveals** — elements with `data-reveal` fade and slide in as you scroll
- **Blog system** — Markdown-driven posts with dynamic page generation
- **Responsive design** — fluid typography via `clamp()`, mobile-first layouts
- **Optimized assets** — image processing via Sharp, Google Fonts preloaded in SSR
- **Aggressive caching** — Netlify headers configured for immutable versioned assets

---

## Project Structure

```
ametz-collective-landing/
├── content/
│   └── posts/              # Markdown blog posts
├── img/                    # Raw static assets (video, photos, logo)
├── static/
│   └── img/                # Public static assets served at /img/
├── src/
│   ├── pages/
│   │   ├── index.js        # Home page (hero, about, team, location, blog preview)
│   │   └── blog.js         # Blog listing
│   ├── templates/
│   │   └── blog-post.js    # Individual post template (auto-generated)
│   ├── components/
│   │   ├── Layout/         # Page wrapper + GSAP ScrollTrigger setup
│   │   ├── Nav/            # Fixed nav with scroll-based shrink effect
│   │   ├── BlogCard/       # Reusable post preview card
│   │   └── Footer/         # Copyright footer
│   └── styles/
│       └── variables.css   # Global CSS variables, typography, resets
├── gatsby-config.js        # Plugins and site metadata
├── gatsby-node.js          # Slug creation + dynamic page generation
└── gatsby-ssr.js           # Font preconnect links injected into <head>
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server (localhost:8000)
npm run develop

# Production build
npm run build

# Serve production build locally
npm run serve

# Run tests
npm test
```

---

## Adding Blog Posts

Create a new `.md` file in `content/posts/` with the following frontmatter:

```markdown
---
title: "Your Post Title"
date: "2026-01-15"
excerpt: "A short summary shown in blog cards."
featuredImage: "/img/your-image.png"
---

Your full post content here...
```

The slug is automatically generated from the filename (e.g., `my-post.md` → `/blog/my-post/`).

---

## Styling

- **CSS Modules** — each component has a co-located `.module.css` file for scoped styles
- **Global variables** — defined in `src/styles/variables.css`:
  - Primary accent: `#BFA880` (warm gold)
  - Text: `#514D47` (warm brown)
  - Background: `#FDFCF8` (off-white)
- **Animations** — elements with the `data-reveal` attribute are animated by GSAP on scroll
- **Accessibility** — `prefers-reduced-motion` media query disables animations when requested

---

## Deployment

The site deploys to [ametzcollective.com](https://ametzcollective.com) via Netlify.

```bash
# Deploy to production via Netlify CLI
netlify deploy --build --prod
```

Netlify is configured with:
- **Build command:** `npm run build`
- **Publish directory:** `public/`
- **Plugin:** `@netlify/plugin-gatsby` for Gatsby-specific optimizations
- **Cache headers:** immutable caching for versioned JS/CSS assets

---

## License

© Ametz Collective. All rights reserved.
