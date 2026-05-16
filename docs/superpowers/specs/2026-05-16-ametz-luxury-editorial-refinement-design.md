# AMETZ COLLECTIVE — Luxury Editorial Refinement
**Date:** 2026-05-16  
**Scope:** Refinement of existing landing page toward premium editorial luxury brand aesthetic  
**Approach:** Layered refinement — typography, color, spacing, motion — no structural redesign

---

## 1. Goals

Transform the landing page from a clean-but-generic minimalist site into something that feels like a boutique European strategy advisory or a luxury editorial publication. Achieve this through:

- A sophisticated dual-typeface system (geometric sans + editorial serif accent)
- A fully monochrome warm charcoal palette (no blue)
- Increased whitespace and slower visual pacing
- Cinematic scroll-reveal animations and refined hover transitions

Preserve: existing logo, brand identity, section structure, section background colors, and content.

---

## 2. Typography System

### Geometric Sans-Serif — Plus Jakarta Sans (Google Fonts)
Applied to: all UI, headings, nav, buttons, labels, body copy, team names, blog titles.

| Element | Weight | Size | Letter-spacing | Transform |
|---|---|---|---|---|
| Nav links | 400 | 0.75rem | 0.12em | uppercase |
| Hero headline (`Ametz Collective`) | 300 | 2.8rem | 0.25em | uppercase |
| Section headings (h2) | 700 | 2rem | 0.05em | none |
| Team member names (h3) | 600 | 1.1rem | 0.04em | none |
| Body / subtext | 300 | 1rem | normal | none |
| CTA button | 500 | 0.75rem | 0.15em | uppercase |
| Blog card title | 600 | 1.05rem | 0.02em | none |
| Footer | 400 | 0.8rem | 0.05em | none |

Body `line-height`: 1.85

### Editorial Serif — Cormorant Garamond (Google Fonts)
Applied exclusively to: `"The art of business logic."` hero tagline (and any future manifesto/philosophical copy).

- `font-style: italic`
- `font-weight: 300`
- `font-size: 1.6rem`
- `letter-spacing: 0.03em`
- Sentence case (no text-transform)
- Extra breathing room: `margin-top: 10px; margin-bottom: 40px`

### Font Loading
Update `gatsby-ssr.js` to load both families via a single Google Fonts URL:
```
https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,300&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap
```

### CSS Variables
```css
--font-sans: 'Plus Jakarta Sans', sans-serif;
--font-serif: 'Cormorant Garamond', serif;
```

### Serif Utility Class
Defined in `index.module.css`:
```css
.serif {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 300;
  font-size: 1.6rem;
  letter-spacing: 0.03em;
  margin-top: 10px;
  margin-bottom: 40px;
}
```
Applied to the `<p className={styles.tagline}>` element in `index.js`.

---

## 3. Color System

Full monochrome warm palette. Blue (`#0077b6`, `#005a8e`) removed entirely.

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#FDFCFB` | Page background |
| `--color-bg-alt` | `#FFF9E5` | Team / Blog section bg (unchanged) |
| `--color-heading` | `#1C1B19` | All headings, CTA border/fill |
| `--color-text` | `#2A2825` | Body copy |
| `--color-muted` | `#6B6860` | Subtext, dates, captions |
| `--color-divider` | `#E8E6E2` | Borders, dividers |
| `--color-accent` | `#1C1B19` | Links, CTA, hover states (replaces blue) |

### CTA Button
- Default: transparent background, `1px solid #1C1B19`, `#1C1B19` text
- Hover: `background: #1C1B19`, `color: #FDFCFB`
- Transition: `0.35s ease`
- Border-radius: `0` (squared, more architectural than pill shape)

### Card Hover Shadow
- Default: `0 2px 12px rgba(0,0,0,0.05)`
- Hover: `0 6px 28px rgba(0,0,0,0.09)`
- No blue tint

### Location Section
- Keep `#E6F4FA` background as-is (user preference)

---

## 4. Spacing & Layout

### Hero
- Height: `560px` desktop (from 425px), `260px` mobile
- Overlay background: `rgba(255,255,255,0.30)` (slightly less opaque)
- Headline `margin-bottom: 12px`
- Tagline `margin-top: 10px; margin-bottom: 40px`

### About Section
- `margin: 140px auto 110px` (from 100px/70px)
- `max-width: 640px`
- Subtext `font-size: 1.05rem; line-height: 1.85`

### Team / Blog / Location Sections
- Padding: `120px 0` (from 80px)

### Nav
- `min-height: 88px` (from 80px)
- Link `font-size: 0.75rem`, `letter-spacing: 0.12em`, `text-transform: uppercase`, `font-weight: 400`
- Logo height: unchanged
- Remove `box-shadow` — replace with `border-bottom: 1px solid #E8E6E2`

### Team Cards
- `border-radius: 4px` (from 18px) — more architectural
- `padding: 40px 28px 32px`
- Team image: `border-radius: 50%` retained, `border: none` (remove border)

### Blog Cards
- `border-radius: 4px` (from 18px)
- `padding: 32px 28px`

---

## 5. Motion & Micro-interactions

### Scroll Reveal (Intersection Observer)
- Added in `Layout.js` via `useEffect`
- Observes all `[data-reveal]` elements
- Threshold: `0.12` (trigger when 12% visible)
- On intersect: adds `.visible` CSS class, unobserves element

**Elements receiving `data-reveal`:**
- `<section>` in `index.js`: hero overlay content, about, team, location, blog preview
- Individual team cards
- Individual blog cards

**CSS (in `variables.css` or global):**
```css
[data-reveal] {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.9s ease, transform 0.9s ease;
}

[data-reveal].visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Staggered Card Delays
Team cards and blog cards get staggered delay via nth-child:
```css
[data-reveal]:nth-child(2) { transition-delay: 120ms; }
[data-reveal]:nth-child(3) { transition-delay: 240ms; }
```

### Hover Transitions
All interactive elements (links, buttons, cards): `transition: all 0.35s ease` (from 0.2s).

### Initial Page Load
Hero overlay content (`data-reveal`) will immediately intersect on load — this gives a soft fade-in on page arrival rather than needing a separate load animation.

---

## 6. Files Changed

| File | Changes |
|---|---|
| `gatsby-ssr.js` | Update Google Fonts URL to load Plus Jakarta Sans + Cormorant Garamond |
| `src/styles/variables.css` | New color tokens, new font vars, scroll-reveal base CSS |
| `src/pages/index.js` | Add `data-reveal` to sections/cards; add `.serif` class to tagline; change tagline text to sentence case |
| `src/pages/index.module.css` | Remove blue, update spacing, hero height, CTA button style, card border-radius |
| `src/components/Nav/Nav.module.css` | Remove blue hover, refine letter-spacing, add border-bottom |
| `src/components/Layout/Layout.js` | Add `useEffect` with Intersection Observer for scroll reveal |
| `src/components/Footer/Footer.module.css` | Minor: warm colors, refined spacing |
| `src/components/BlogCard/BlogCard.module.css` | Remove blue, border-radius to 4px, refined hover |

---

## 7. Out of Scope

- No changes to content, copy (except tagline case), or section order
- No changes to section background colors (FFF9E5, E6F4FA stay)
- No changes to logo or brand identity
- No parallax (decided against — too risky for subtlety)
- No restructuring of Layout or page template