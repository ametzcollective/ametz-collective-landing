# Gatsby Rewrite + Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the Ametz Collective plain-HTML landing page to Gatsby 5 + React, preserving all content and design, and add a Markdown-powered blog with a landing preview section, blog index page, and individual article pages.

**Architecture:** Gatsby 5 project with CSS Modules for styling. Blog content lives as Markdown files under `content/posts/`. `gatsby-node.js` reads those files, creates slugs, and generates `/blog/{slug}/` pages from a shared template. A reusable `BlogCard` component is used on both the landing preview and the blog index. Old plain-HTML files are deleted at the end.

**Tech Stack:** Gatsby 5, React 18, CSS Modules, gatsby-source-filesystem, gatsby-transformer-remark, Jest 29, React Testing Library 14, identity-obj-proxy

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `package.json` | Create | Gatsby deps + test scripts |
| `gatsby-config.js` | Create | Plugin configuration |
| `gatsby-ssr.js` | Create | Google Fonts link injection |
| `gatsby-node.js` | Create | Slug creation + page generation |
| `jest-preprocess.js` | Create | Babel transform for Jest |
| `jest.config.js` | Create | Jest configuration |
| `jest.setup.js` | Create | jest-dom matchers |
| `__mocks__/gatsby.js` | Create | Mock Gatsby internals for tests |
| `__mocks__/file-mock.js` | Create | Mock static file imports |
| `src/styles/variables.css` | Create | Shared CSS custom properties + global reset |
| `src/components/Footer/Footer.js` | Create | Footer markup |
| `src/components/Footer/Footer.module.css` | Create | Footer styles |
| `src/components/Nav/Nav.js` | Create | Sticky nav with Blog link |
| `src/components/Nav/Nav.module.css` | Create | Nav styles |
| `src/components/Layout/Layout.js` | Create | Nav + children + Footer wrapper |
| `src/components/BlogCard/BlogCard.js` | Create | Post card (title, date, excerpt, link) |
| `src/components/BlogCard/BlogCard.module.css` | Create | Card styles |
| `src/components/BlogCard/BlogCard.test.js` | Create | Unit tests for BlogCard |
| `content/posts/the-art-of-business-logic.md` | Create | Sample post 1 |
| `content/posts/building-saas-for-enterprise.md` | Create | Sample post 2 |
| `content/posts/global-teams-one-vision.md` | Create | Sample post 3 |
| `src/pages/index.js` | Create | Landing page with all sections + blog preview |
| `src/pages/index.module.css` | Create | Landing page section styles |
| `src/pages/blog.js` | Create | Blog index — all posts in a grid |
| `src/pages/blog.module.css` | Create | Blog index styles |
| `src/templates/blog-post.js` | Create | Individual article template |
| `src/templates/blog-post.module.css` | Create | Article page styles |
| `static/img/` | Create | Copy existing images here |
| `index.html`, `404.html`, `css/`, `js/`, `webpack*.js`, old `package.json` | Delete | Remove at end |

---

## Task 1: Initialize Gatsby Project

**Files:**
- Create: `package.json`

- [ ] **Step 1: Initialize package.json**

```bash
cd /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing
npm init -y
```

- [ ] **Step 2: Install Gatsby and React**

```bash
npm install gatsby react react-dom
```

- [ ] **Step 3: Install Gatsby plugins**

```bash
npm install gatsby-source-filesystem gatsby-transformer-remark gatsby-plugin-image gatsby-plugin-sharp gatsby-transformer-sharp
```

- [ ] **Step 4: Install test dependencies**

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom babel-jest babel-preset-gatsby identity-obj-proxy
```

- [ ] **Step 5: Add scripts to package.json**

Open `package.json` and replace the `"scripts"` section with:

```json
"scripts": {
  "develop": "gatsby develop",
  "build": "gatsby build",
  "serve": "gatsby serve",
  "test": "jest"
}
```

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: initialize Gatsby project with dependencies"
```

---

## Task 2: Configure Gatsby

**Files:**
- Create: `gatsby-config.js`
- Create: `gatsby-ssr.js`

- [ ] **Step 1: Create gatsby-config.js**

```js
// gatsby-config.js
module.exports = {
  siteMetadata: {
    title: 'Ametz Collective',
    description: 'The Art of Business Logic.',
    siteUrl: 'https://ametzcollective.com',
  },
  plugins: [
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'posts',
        path: `${__dirname}/content/posts`,
      },
    },
    'gatsby-transformer-remark',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
  ],
}
```

- [ ] **Step 2: Create gatsby-ssr.js**

```js
// gatsby-ssr.js
const React = require('react')

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <link
      key="google-fonts-preconnect"
      rel="preconnect"
      href="https://fonts.googleapis.com"
    />,
    <link
      key="google-fonts-preconnect-static"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="google-fonts"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700&display=swap"
    />,
  ])
}
```

- [ ] **Step 3: Commit**

```bash
git add gatsby-config.js gatsby-ssr.js
git commit -m "chore: add Gatsby config and Google Fonts via SSR"
```

---

## Task 3: Set Up Jest

**Files:**
- Create: `jest-preprocess.js`
- Create: `jest.config.js`
- Create: `jest.setup.js`
- Create: `__mocks__/gatsby.js`
- Create: `__mocks__/file-mock.js`

- [ ] **Step 1: Create jest-preprocess.js**

```js
// jest-preprocess.js
const babelOptions = {
  presets: ['babel-preset-gatsby'],
}
module.exports = require('babel-jest').default.createTransformer(babelOptions)
```

- [ ] **Step 2: Create jest.config.js**

```js
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[jt]sx?$': '<rootDir>/jest-preprocess.js',
  },
  moduleNameMapper: {
    '.+\\.(css|styl|less|sass|scss)$': 'identity-obj-proxy',
    '.+\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/file-mock.js',
  },
  testPathIgnorePatterns: ['node_modules', '\\.cache', '<rootDir>.*/public'],
  transformIgnorePatterns: [
    'node_modules/(?!(gatsby|gatsby-script|gatsby-link)/)',
  ],
  setupFilesAfterFramework: ['<rootDir>/jest.setup.js'],
  globals: {
    __PATH_PREFIX__: '',
  },
  testURL: 'http://localhost',
}
```

- [ ] **Step 3: Create jest.setup.js**

```js
// jest.setup.js
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Create __mocks__/gatsby.js**

```js
// __mocks__/gatsby.js
const React = require('react')
const gatsby = jest.requireActual('gatsby')

module.exports = {
  ...gatsby,
  graphql: jest.fn(),
  Link: jest.fn().mockImplementation(({ to, children, ...rest }) =>
    React.createElement('a', { href: to, ...rest }, children)
  ),
  StaticQuery: jest.fn(),
  useStaticQuery: jest.fn(),
}
```

- [ ] **Step 5: Create __mocks__/file-mock.js**

```js
// __mocks__/file-mock.js
module.exports = 'test-file-stub'
```

- [ ] **Step 6: Commit**

```bash
git add jest-preprocess.js jest.config.js jest.setup.js __mocks__/
git commit -m "chore: configure Jest with Gatsby mocks and RTL"
```

---

## Task 4: Global CSS Variables

**Files:**
- Create: `src/styles/variables.css`

- [ ] **Step 1: Create src/styles/variables.css**

```css
/* src/styles/variables.css */
:root {
  --color-bg: #FFFFFF;
  --color-bg-alt: #FFF9E5;
  --color-text: #333333;
  --color-heading: #4A4A4F;
  --color-accent: #0077b6;
  --color-accent-dark: #005a8e;
  --color-muted: #555555;
  --font-main: 'Montserrat', sans-serif;
}

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  color: #222;
  font-size: 1em;
  line-height: 1.4;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-main);
  overflow-x: hidden;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/variables.css
git commit -m "chore: add shared CSS custom properties and global reset"
```

---

## Task 5: Footer Component

**Files:**
- Create: `src/components/Footer/Footer.js`
- Create: `src/components/Footer/Footer.module.css`

- [ ] **Step 1: Create Footer.js**

```jsx
// src/components/Footer/Footer.js
import React from 'react'
import * as styles from './Footer.module.css'

const Footer = () => (
  <footer className={styles.footer}>
    <p>
      &copy; 2026 <span className={styles.brand}>AMETZ COLLECTIVE</span>. We handcraft software with &#9825; from Matosinhos, Portugal.
    </p>
  </footer>
)

export default Footer
```

- [ ] **Step 2: Create Footer.module.css**

```css
/* src/components/Footer/Footer.module.css */
.footer {
  background-color: #F9F9F9;
  padding: 60px 20px 20px;
  text-align: center;
  font-size: 0.8rem;
  color: #AAAAAA;
  border-top: 1px solid #EEEEEE;
  margin-top: 40px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.brand {
  font-weight: 700;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer/
git commit -m "feat: add Footer component"
```

---

## Task 6: Nav Component

**Files:**
- Create: `src/components/Nav/Nav.js`
- Create: `src/components/Nav/Nav.module.css`

- [ ] **Step 1: Create Nav.js**

```jsx
// src/components/Nav/Nav.js
import React from 'react'
import { Link } from 'gatsby'
import * as styles from './Nav.module.css'

const Nav = () => (
  <nav className={styles.nav}>
    <div className={styles.logoWrap}>
      <Link to="/">
        <img src="/img/logo.png" alt="Ametz Collective Logo" className={styles.logoImg} />
      </Link>
    </div>
    <ul className={styles.links}>
      <li><a href="/#home">Home</a></li>
      <li><a href="/#about">About</a></li>
      <li><a href="/#team">Team</a></li>
      <li><a href="/#location">Location</a></li>
      <li><Link to="/blog">Blog</Link></li>
    </ul>
  </nav>
)

export default Nav
```

- [ ] **Step 2: Create Nav.module.css**

```css
/* src/components/Nav/Nav.module.css */
.nav {
  width: 100%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  position: sticky;
  top: 0;
  z-index: 100;
  min-height: 80px;
}

.logoImg {
  height: 120px;
  display: block;
}

.links {
  list-style: none;
  display: flex;
  gap: 32px;
}

.links li a {
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.15rem;
  letter-spacing: 0.07rem;
  transition: color 0.2s;
  padding: 8px 0;
}

.links li a:hover {
  color: #0077b6;
}

@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    align-items: flex-start;
    padding: 0 12px;
  }

  .links {
    gap: 18px;
    flex-wrap: wrap;
    padding-bottom: 8px;
  }

  .links li a {
    font-size: 0.95rem;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Nav/
git commit -m "feat: add Nav component with Blog link"
```

---

## Task 7: Layout Component

**Files:**
- Create: `src/components/Layout/Layout.js`

- [ ] **Step 1: Create Layout.js**

```jsx
// src/components/Layout/Layout.js
import React from 'react'
import Nav from '../Nav/Nav'
import Footer from '../Footer/Footer'
import '../../styles/variables.css'

const Layout = ({ children }) => (
  <>
    <Nav />
    <main>{children}</main>
    <Footer />
  </>
)

export default Layout
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Layout/Layout.js
git commit -m "feat: add Layout component wrapping Nav and Footer"
```

---

## Task 8: BlogCard Component + Tests

**Files:**
- Create: `src/components/BlogCard/BlogCard.js`
- Create: `src/components/BlogCard/BlogCard.module.css`
- Create: `src/components/BlogCard/BlogCard.test.js`

- [ ] **Step 1: Write the failing tests**

```jsx
// src/components/BlogCard/BlogCard.test.js
import React from 'react'
import { render, screen } from '@testing-library/react'
import BlogCard from './BlogCard'

const defaultProps = {
  title: 'The Art of Business Logic',
  date: 'April 15, 2026',
  excerpt: 'Why we named our company after the craft of turning complex business rules into elegant software.',
  slug: 'the-art-of-business-logic',
}

describe('BlogCard', () => {
  it('renders the post title', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText('The Art of Business Logic')).toBeInTheDocument()
  })

  it('renders the post date', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText('April 15, 2026')).toBeInTheDocument()
  })

  it('renders the excerpt', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText(defaultProps.excerpt)).toBeInTheDocument()
  })

  it('links to the correct article URL', () => {
    render(<BlogCard {...defaultProps} />)
    const link = screen.getByRole('link', { name: /read more/i })
    expect(link).toHaveAttribute('href', '/blog/the-art-of-business-logic/')
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test -- --testPathPattern=BlogCard
```

Expected output: `FAIL` — `Cannot find module './BlogCard'`

- [ ] **Step 3: Create BlogCard.js**

```jsx
// src/components/BlogCard/BlogCard.js
import React from 'react'
import { Link } from 'gatsby'
import * as styles from './BlogCard.module.css'

const BlogCard = ({ title, date, excerpt, slug }) => (
  <article className={styles.card}>
    <h3 className={styles.title}>{title}</h3>
    <time className={styles.date}>{date}</time>
    <p className={styles.excerpt}>{excerpt}</p>
    <Link to={`/blog/${slug}/`} className={styles.link}>Read more →</Link>
  </article>
)

export default BlogCard
```

- [ ] **Step 4: Create BlogCard.module.css**

```css
/* src/components/BlogCard/BlogCard.module.css */
.card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 260px;
  max-width: 360px;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 24px rgba(0, 119, 182, 0.1);
}

.title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #4A4A4F;
}

.date {
  font-size: 0.8rem;
  color: #AAAAAA;
  font-weight: 500;
  letter-spacing: 0.05rem;
}

.excerpt {
  font-size: 0.95rem;
  color: #555;
  line-height: 1.6;
  flex: 1;
}

.link {
  color: #0077b6;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.05rem;
  transition: color 0.2s;
}

.link:hover {
  color: #005a8e;
}
```

- [ ] **Step 5: Run tests — expect PASS**

```bash
npm test -- --testPathPattern=BlogCard
```

Expected output: `PASS` — 4 tests passing

- [ ] **Step 6: Commit**

```bash
git add src/components/BlogCard/
git commit -m "feat: add BlogCard component with passing tests"
```

---

## Task 9: Sample Markdown Blog Posts

**Files:**
- Create: `content/posts/the-art-of-business-logic.md`
- Create: `content/posts/building-saas-for-enterprise.md`
- Create: `content/posts/global-teams-one-vision.md`

- [ ] **Step 1: Create content/posts/the-art-of-business-logic.md**

```markdown
---
title: "The Art of Business Logic"
date: "2026-04-15"
excerpt: "Why we named our company after the craft of turning complex business rules into elegant, scalable software."
---

At Ametz Collective, we believe that business logic is not a constraint — it is the medium. Just as a sculptor works within the resistance of stone to reveal form, we work within the rules, regulations, and requirements of enterprise to build systems that don't just function, but endure.

## More Than Code

Most software companies talk about technology. We talk about logic — the invisible architecture that determines how decisions get made, how money moves, and how organizations scale. Business logic is the DNA of any enterprise system, and getting it wrong is expensive. Getting it right is transformative.

## The Ametz Philosophy

Our name comes from the word *ametz* — to support, to sustain. That is what we do. We build the load-bearing walls of modern enterprise software. Not the marketing site. Not the dashboard skin. The deep, unglamorous, absolutely critical layer that makes everything else possible.

## What This Means in Practice

When we design a system, we start with the rules, not the UI. We ask: what decisions does this system need to make? What are the edge cases? What happens when two rules conflict? Only when we understand the logic completely do we write a line of code.

This approach takes longer at the start. It saves enormous amounts of time everywhere else.

## The Road Ahead

Ametz Collective is building a suite of SaaS tools for the modern enterprise — tools that are opinionated about correctness, scalable by design, and built to last. We are early in that journey. But we are building on the right foundation: the art of business logic.
```

- [ ] **Step 2: Create content/posts/building-saas-for-enterprise.md**

```markdown
---
title: "Building SaaS for the Modern Enterprise"
date: "2026-04-22"
excerpt: "What separates consumer-grade software from enterprise-grade infrastructure — and why the difference matters more than ever."
---

The word "enterprise" has a reputation problem. It conjures images of slow procurement cycles, bloated feature sets, and software that looks like it was designed in 2004. We are here to change that.

## Enterprise Is Not a Dirty Word

Enterprise software serves the most demanding, highest-stakes use cases in existence. It handles payroll for thousands of employees. It routes billions of dollars in transactions. It coordinates logistics across continents. The complexity is real — and the software has to match it.

The failure of legacy enterprise vendors is not that they took their customers seriously. It is that they stopped innovating once they had the contract. We intend to hold both: the rigor of enterprise and the craft of modern software.

## What Modern Enterprise Software Looks Like

We believe modern enterprise software has four properties:

1. **Correct by design.** Edge cases are handled at the data model level, not with conditional spaghetti.
2. **Observable.** Every state transition is logged. Every decision is auditable.
3. **Composable.** Systems talk to each other through clean APIs. No proprietary lock-in.
4. **Fast.** There is no reason enterprise software needs to be slow. Performance is a feature.

## Our Approach at Ametz

We are building our product suite with these principles as hard constraints, not aspirations. Every architectural decision gets evaluated against them. When we ship, we ship something we would stake our reputation on.

That is the standard we hold ourselves to. We think the enterprise deserves nothing less.
```

- [ ] **Step 3: Create content/posts/global-teams-one-vision.md**

```markdown
---
title: "Global Teams, One Vision"
date: "2026-04-29"
excerpt: "How a team spread across Portugal and Canada stays aligned, moves fast, and builds with intention."
---

Ametz Collective was global from day one. Our founders are based in Matosinhos, Portugal. Our Canadian operations are run from Ontario. We did not start this way because it was convenient — we started this way because the people we wanted to work with happened to be on different continents.

## Distance Is a Design Constraint

We treat geographic distribution the same way we treat any other constraint: as something to design around, not fight against. This means we are deliberate about communication. Decisions are written down. Context is documented. We do not rely on hallway conversations that exclude half the team.

## What Works for Us

A few practices have proven essential:

**Asynchronous by default.** Most communication does not need a real-time response. We write it down, the other person reads it when they wake up, and the work keeps moving.

**Deep work windows.** Overlap hours are protected for collaboration. Outside of those windows, everyone has uninterrupted time to think and build.

**Strong opinions, loosely held.** We disagree often and openly. The best idea wins regardless of who has the most seniority or the loudest voice.

## The Upside

The benefits of a global team are real. We have time zone coverage across the Atlantic. We have access to talent pools that a single-city company cannot reach. And we build with a diversity of perspective that makes our products better.

Ametz Collective is not despite being global. In many ways, it is because of it.
```

- [ ] **Step 4: Commit**

```bash
git add content/posts/
git commit -m "content: add three sample blog posts"
```

---

## Task 10: gatsby-node.js — Slugs and Page Generation

**Files:**
- Create: `gatsby-node.js`

- [ ] **Step 1: Create gatsby-node.js**

```js
// gatsby-node.js
const path = require('path')

// Create a slug field on each MarkdownRemark node from the filename
exports.onCreateNode = ({ node, actions }) => {
  const { createNodeField } = actions

  if (node.internal.type === 'MarkdownRemark') {
    const slug = node.fileAbsolutePath
      .split('/')
      .pop()
      .replace('.md', '')

    createNodeField({
      node,
      name: 'slug',
      value: slug,
    })
  }
}

// Programmatically create a page for each post
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    query {
      allMarkdownRemark {
        nodes {
          id
          fields {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild('Error querying posts in gatsby-node.js', result.errors)
    return
  }

  const template = path.resolve('./src/templates/blog-post.js')

  result.data.allMarkdownRemark.nodes.forEach(node => {
    createPage({
      path: `/blog/${node.fields.slug}/`,
      component: template,
      context: { id: node.id },
    })
  })
}
```

- [ ] **Step 2: Commit**

```bash
git add gatsby-node.js
git commit -m "feat: gatsby-node creates slugs and article pages from Markdown"
```

---

## Task 11: Copy Images to Static

**Files:**
- Create: `static/img/` directory with all images

- [ ] **Step 1: Copy images**

```bash
mkdir -p /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing/static/img
cp /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing/img/*.png \
   /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing/static/img/
cp /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing/img/logo.png \
   /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing/static/img/
```

- [ ] **Step 2: Commit**

```bash
git add static/img/
git commit -m "chore: copy images to Gatsby static directory"
```

---

## Task 12: Landing Page (index.js)

**Files:**
- Create: `src/pages/index.js`
- Create: `src/pages/index.module.css`

- [ ] **Step 1: Create src/pages/index.js**

```jsx
// src/pages/index.js
import React from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout/Layout'
import BlogCard from '../components/BlogCard/BlogCard'
import * as styles from './index.module.css'

const IndexPage = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes

  return (
    <Layout>
      {/* Hero */}
      <section className={styles.hero} id="home">
        <img src="/img/hero.png" alt="Ametz Collective" className={styles.heroImg} />
        <div className={styles.heroOverlay}>
          <h1 className={styles.headline}>Ametz Collective</h1>
          <p className={styles.tagline}>The Art of Business Logic.</p>
          <a href="mailto:maya@ametzcollective.com" className={styles.heroCta}>
            Learn More
          </a>
        </div>
      </section>

      {/* About */}
      <section className={styles.about} id="about">
        <h2>About Us</h2>
        <p className={styles.subtext}>
          Ametz Collective is a global SaaS holding company dedicated to the architecture of
          modern enterprise. We bridge the gap between high-level vision and industrial-grade
          execution, crafting a suite of tools that redefine how the financial and business
          worlds operate.
        </p>
      </section>

      {/* Team */}
      <div className={styles.teamBg}>
        <section className={styles.team} id="team">
          <h2>Team</h2>
          <div className={styles.teamList}>
            <div className={styles.teamCard}>
              <img src="/img/nestor.png" alt="Nestor Benavides" className={styles.teamImg} />
              <h3>Nestor Benavides</h3>
              <p>
                Co-Founder &amp; Chairman. A Georgia Tech alum, Nestor combines an engineering
                background with 15+ years experience in data, AI, and scalable systems. He is
                the technical vision behind Ametz.
              </p>
            </div>
            <div className={styles.teamCard}>
              <img src="/img/maya.png" alt="Maya Benavides" className={styles.teamImg} />
              <h3>Maya Benavides</h3>
              <p>
                Co-Founder &amp; Marketing Guru. With a Master's degree from Catolica Porto
                Business School, Maya is our creative engine, leading cross-functional teams
                and optimizing operations.
              </p>
            </div>
            <div className={styles.teamCard}>
              <img src="/img/uriel.png" alt="Uriel Olivas" className={styles.teamImg} />
              <h3>Uriel Olivas</h3>
              <p>
                COO &amp; Sales (Canada). Based in Ontario, Uriel brings hands-on experience
                in building companies to lead our Canadian operations. He expertly manages
                complex international projects.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Location */}
      <section className={styles.location} id="location">
        <h2>Where We Are</h2>
        <p className={styles.address}>
          Rua Brito Capelo 1127, 4450-070 Matosinhos, Portugal
          <a
            href="https://www.linkedin.com/company/ametzcollective"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkedinLink}
            aria-label="Ametz Collective LinkedIn"
          >
            <svg
              className={styles.linkedinIcon}
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect width="24" height="24" rx="4" fill="#4A4A4F" />
              <path d="M7.75 9.5V16.25" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="7.75" cy="7.25" r="1.25" fill="#fff" />
              <path d="M10.75 12.5V16.25" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10.75 13.5C10.75 12.2574 11.7574 11.25 13 11.25C14.2426 11.25 15.25 12.2574 15.25 13.5V16.25" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </p>
        <div className={styles.locationFlex}>
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps?q=Rua+Brito+Capelo+1127,+4450-070+Matosinhos,+Portugal&output=embed"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ametz Collective Office Location"
            />
          </div>
          <div className={styles.officeImgContainer}>
            <img src="/img/office.png" alt="Ametz Collective Office" className={styles.officeImg} />
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <div className={styles.blogPreviewBg}>
        <section className={styles.blogPreview} id="blog">
          <h2>From the Blog</h2>
          <div className={styles.blogCards}>
            {posts.map(post => (
              <BlogCard
                key={post.fields.slug}
                title={post.frontmatter.title}
                date={post.frontmatter.date}
                excerpt={post.frontmatter.excerpt}
                slug={post.fields.slug}
              />
            ))}
          </div>
          <Link to="/blog" className={styles.viewAll}>View all posts →</Link>
        </section>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      nodes {
        fields {
          slug
        }
        frontmatter {
          title
          date(formatString: "MMMM DD, YYYY")
          excerpt
        }
      }
    }
  }
`

export default IndexPage
```

- [ ] **Step 2: Create src/pages/index.module.css**

```css
/* src/pages/index.module.css */

/* Hero */
.hero {
  position: relative;
  width: 100%;
  height: 425px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #f5f5f5;
}

.heroImg {
  width: 100%;
  height: 425px;
  object-fit: cover;
  filter: brightness(0.85);
}

.heroOverlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.35);
  text-align: center;
}

.headline {
  font-size: 2.5rem;
  font-weight: 700;
  color: #4A4A4F;
  margin-bottom: 10px;
}

.tagline {
  color: #4A4A4F;
  font-size: 1.2rem;
  font-weight: 300;
  letter-spacing: 0.1rem;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.heroCta {
  background: transparent;
  border: 1.5px solid #0077b6;
  color: #0077b6;
  padding: 12px 28px;
  border-radius: 24px;
  text-decoration: none;
  text-transform: uppercase;
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 0.12rem;
  transition: all 0.2s;
}

.heroCta:hover {
  background: #0077b6;
  color: #fff;
}

/* About */
.about {
  max-width: 700px;
  margin: 100px auto 70px;
  text-align: center;
  padding: 0 16px;
}

.about h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  color: #4A4A4F;
}

.subtext {
  font-size: 1rem;
  color: #555;
  max-width: 600px;
  line-height: 1.6;
  margin: 0 auto;
}

/* Team */
.teamBg {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: #FFF9E5;
  padding: 80px 0;
}

.team {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  padding: 0 16px;
}

.team h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 28px;
  color: #4A4A4F;
}

.teamList {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: center;
}

.teamCard {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  padding: 32px 24px 24px;
  max-width: 400px;
  flex: 1 1 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: left;
  transition: box-shadow 0.2s;
}

.teamCard:hover {
  box-shadow: 0 4px 24px rgba(0, 119, 182, 0.1);
}

.teamImg {
  width: 140px;
  height: 140px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 18px;
  border: 3px solid #f5f5f5;
}

.teamCard h3 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: #111;
}

.teamCard p {
  font-size: 1rem;
  color: #555;
}

/* Location */
.location {
  max-width: 1280px;
  margin: 100px auto 70px;
  text-align: center;
  padding: 0 16px;
}

.location h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  color: #4A4A4F;
}

.address {
  font-size: 1.1rem;
  color: #333;
  margin-bottom: 18px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.linkedinLink {
  display: flex;
  align-items: center;
  margin-left: 8px;
  transition: opacity 0.2s;
}

.linkedinLink:hover {
  opacity: 0.7;
}

.linkedinIcon {
  width: 26px;
  height: 26px;
}

.locationFlex {
  display: flex;
  gap: 32px;
  justify-content: center;
  align-items: flex-start;
  margin-top: 24px;
}

.mapContainer,
.officeImgContainer {
  flex: 1 1 0;
  min-width: 0;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.officeImg {
  width: 100%;
  max-width: 600px;
  height: 300px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
  object-fit: cover;
}

/* Blog Preview */
.blogPreviewBg {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: #FFF9E5;
  padding: 80px 0;
  margin-top: 60px;
}

.blogPreview {
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
  padding: 0 16px;
}

.blogPreview h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 36px;
  color: #4A4A4F;
}

.blogCards {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  justify-content: center;
  margin-bottom: 36px;
}

.viewAll {
  color: #0077b6;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.05rem;
  transition: color 0.2s;
}

.viewAll:hover {
  color: #005a8e;
}

/* Responsive */
@media (max-width: 1200px) {
  .locationFlex {
    flex-direction: column;
    align-items: center;
  }

  .mapContainer,
  .officeImgContainer {
    max-width: 100%;
  }

  .officeImg {
    max-width: 100%;
    height: auto;
  }
}

@media (max-width: 900px) {
  .teamList {
    flex-direction: column;
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .hero {
    height: 220px;
  }

  .heroImg {
    height: 220px;
  }

  .headline {
    font-size: 1.5rem;
  }

  .about,
  .location {
    margin: 36px auto 24px;
  }

  .teamCard {
    padding: 24px 12px 18px;
  }

  .locationFlex {
    gap: 18px;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/index.js src/pages/index.module.css
git commit -m "feat: build landing page with all sections and blog preview"
```

---

## Task 13: Blog Index Page

**Files:**
- Create: `src/pages/blog.js`
- Create: `src/pages/blog.module.css`

- [ ] **Step 1: Create src/pages/blog.js**

```jsx
// src/pages/blog.js
import React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/Layout/Layout'
import BlogCard from '../components/BlogCard/BlogCard'
import * as styles from './blog.module.css'

const BlogPage = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes

  return (
    <Layout>
      <section className={styles.header}>
        <h1>Blog</h1>
        <p className={styles.tagline}>
          Thoughts on SaaS, enterprise, and building for the future.
        </p>
      </section>
      <section className={styles.grid}>
        {posts.map(post => (
          <BlogCard
            key={post.fields.slug}
            title={post.frontmatter.title}
            date={post.frontmatter.date}
            excerpt={post.frontmatter.excerpt}
            slug={post.fields.slug}
          />
        ))}
      </section>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      nodes {
        fields {
          slug
        }
        frontmatter {
          title
          date(formatString: "MMMM DD, YYYY")
          excerpt
        }
      }
    }
  }
`

export default BlogPage
```

- [ ] **Step 2: Create src/pages/blog.module.css**

```css
/* src/pages/blog.module.css */
.header {
  max-width: 700px;
  margin: 80px auto 0;
  text-align: center;
  padding: 0 16px;
}

.header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #4A4A4F;
  margin-bottom: 14px;
}

.tagline {
  font-size: 1.1rem;
  color: #555;
  font-weight: 300;
  letter-spacing: 0.05rem;
  margin-bottom: 60px;
}

.grid {
  max-width: 1100px;
  margin: 0 auto 80px;
  padding: 0 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  justify-content: center;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/blog.js src/pages/blog.module.css
git commit -m "feat: add blog index page"
```

---

## Task 14: Blog Post Template

**Files:**
- Create: `src/templates/blog-post.js`
- Create: `src/templates/blog-post.module.css`

- [ ] **Step 1: Create src/templates/blog-post.js**

```jsx
// src/templates/blog-post.js
import React from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout/Layout'
import * as styles from './blog-post.module.css'

const BlogPostTemplate = ({ data }) => {
  const { html, frontmatter } = data.markdownRemark

  return (
    <Layout>
      <article className={styles.article}>
        <Link to="/blog" className={styles.back}>← Back to Blog</Link>
        <header className={styles.header}>
          <h1 className={styles.title}>{frontmatter.title}</h1>
          <time className={styles.date}>{frontmatter.date}</time>
          <div className={styles.divider} />
        </header>
        <div
          className={styles.body}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </Layout>
  )
}

export const query = graphql`
  query($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
      }
    }
  }
`

export default BlogPostTemplate
```

- [ ] **Step 2: Create src/templates/blog-post.module.css**

```css
/* src/templates/blog-post.module.css */
.article {
  max-width: 720px;
  margin: 60px auto 100px;
  padding: 0 24px;
}

.back {
  display: inline-block;
  color: #0077b6;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.05rem;
  margin-bottom: 40px;
  transition: color 0.2s;
}

.back:hover {
  color: #005a8e;
}

.header {
  margin-bottom: 40px;
}

.title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #4A4A4F;
  line-height: 1.2;
  margin-bottom: 12px;
}

.date {
  font-size: 0.85rem;
  color: #AAAAAA;
  font-weight: 500;
  letter-spacing: 0.07rem;
  display: block;
  margin-bottom: 20px;
}

.divider {
  width: 48px;
  height: 3px;
  background: #0077b6;
  border-radius: 2px;
}

.body {
  font-size: 1.05rem;
  color: #333;
  line-height: 1.8;
}

.body h2 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #4A4A4F;
  margin: 36px 0 14px;
}

.body p {
  margin-bottom: 20px;
}

.body ul,
.body ol {
  margin: 0 0 20px 24px;
}

.body li {
  margin-bottom: 8px;
}

.body strong {
  font-weight: 700;
  color: #222;
}

@media (max-width: 768px) {
  .title {
    font-size: 1.6rem;
  }

  .article {
    margin: 40px auto 60px;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/templates/blog-post.js src/templates/blog-post.module.css
git commit -m "feat: add blog post template with article styles"
```

---

## Task 15: Smoke Test with gatsby develop

- [ ] **Step 1: Start the dev server**

```bash
npm run develop
```

Expected: server starts at `http://localhost:8000` with no errors.

- [ ] **Step 2: Check landing page**

Open `http://localhost:8000` in a browser. Verify:
- Sticky nav with Home · About · Team · Location · Blog links
- Hero image with headline and CTA button
- About section
- Team section on cream background with 3 cards
- Location section with map and office photo
- Blog preview section on cream background with 3 post cards
- Footer

- [ ] **Step 3: Check blog index**

Open `http://localhost:8000/blog`. Verify:
- "Blog" heading and tagline
- 3 post cards in a grid

- [ ] **Step 4: Check an article page**

Click "Read more →" on any post card. Verify:
- "← Back to Blog" link works
- Post title and date render
- Full article body renders with headings and paragraphs

- [ ] **Step 5: Check nav anchor links**

From the blog page, click "Home" — should navigate to `/#home` on the landing page.

- [ ] **Step 6: Run tests**

```bash
npm test
```

Expected: all 4 BlogCard tests pass.

---

## Task 16: Delete Old Files

- [ ] **Step 1: Remove original HTML, CSS, JS, and webpack files**

```bash
cd /Users/nestorbenavidez/IdeaProjects/ametz-collective-landing
rm index.html 404.html
rm -rf css/ js/
rm webpack.common.js webpack.config.dev.js webpack.config.prod.js
rm -rf img/
```

- [ ] **Step 2: Verify gatsby develop still works**

```bash
npm run develop
```

Expected: site still loads correctly at `http://localhost:8000`.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: remove original plain-HTML landing page files"
```

---

## Self-Review Checklist

- [x] **Spec coverage:** Nav with Blog link ✓, Blog preview section ✓, 3 sample posts ✓, blog index ✓, article pages ✓, old files deleted ✓, Netlify-ready (Gatsby default) ✓
- [x] **No placeholders:** All code blocks are complete
- [x] **Type consistency:** `BlogCard` props (`title`, `date`, `excerpt`, `slug`) match across Tasks 8, 12, 13 — `fields.slug` from GraphQL matches `onCreateNode` output in Task 10
