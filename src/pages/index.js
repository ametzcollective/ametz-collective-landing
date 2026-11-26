import React, { useEffect, useRef } from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout/Layout'
import BlogCard from '../components/BlogCard/BlogCard'
import * as styles from './index.module.css'

const IndexPage = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes

  const accentRef = useRef(null)
  const headlineRef = useRef(null)
  const serifRef = useRef(null)
  const ctaRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.playbackRate = 0.5
    const id = setInterval(() => {
      if (video.currentTime >= 15) video.currentTime = 0
    }, 100)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    import('gsap').then(({ default: gsap }) => {
      gsap.set([headlineRef.current, serifRef.current, ctaRef.current], { y: 36 })

      gsap.timeline({ delay: 0.2 })
        .to(accentRef.current,   { opacity: 1, scaleX: 1, duration: 0.7, ease: 'power3.out' })
        .to(headlineRef.current, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.3')
        .to(serifRef.current,    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
        .to(ctaRef.current,      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    })
  }, [])

  return (
    <Layout>
      {/* Hero */}
      <section className={styles.hero} id="home">
        <video
          ref={videoRef}
          className={styles.heroVideo}
          src="/img/porto.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/img/porto-poster.jpg"
          aria-hidden="true"
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroOverlay}>
          <div
            ref={accentRef}
            className={styles.heroAccent}
            style={{ opacity: 0, transformOrigin: 'left center' }}
          />
          <h1
            ref={headlineRef}
            className={styles.headline}
            style={{ opacity: 0 }}
          >
            Ametz Collective
          </h1>
          <p
            ref={serifRef}
            className={styles.serif}
            style={{ opacity: 0 }}
          >
            The art of business logic.
          </p>
          <a
            ref={ctaRef}
            href="mailto:maya@ametzcollective.com"
            className={styles.heroCta}
            style={{ opacity: 0 }}
          >
            Learn More
          </a>
        </div>
      </section>

      {/* About */}
      <section className={styles.about} id="about" data-reveal>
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
        <section className={styles.team} id="team" data-reveal>
          <h2>Team</h2>
          <div className={styles.teamList}>
            <div className={styles.teamCard} data-reveal data-delay="0">
              <img src="/img/nestor.png" alt="Nestor Benavides" className={styles.teamImg} />
              <h3>Nestor Benavides</h3>
              <p>
                Co-Founder &amp; Chairman. A Georgia Tech alum, Nestor combines an engineering
                background with 15+ years experience in data, AI, and scalable systems. He is
                the technical vision behind Ametz.
              </p>
            </div>
            <div className={styles.teamCard} data-reveal data-delay="1">
              <img src="/img/maya.png" alt="Maya Benavides" className={styles.teamImg} />
              <h3>Maya Benavides</h3>
              <p>
                Co-Founder &amp; Marketing Guru. With a Master's degree from Catolica Porto
                School of Business and Economics, Maya is our creative engine, leading cross-functional teams
                and optimizing operations.
              </p>
            </div>
            <div className={styles.teamCard} data-reveal data-delay="2">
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
      <section className={styles.location} id="location" data-reveal>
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
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect width="24" height="24" rx="3" fill="#BFA880" />
              <path d="M7.75 9.5V16.25" stroke="#0D0C0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="7.75" cy="7.25" r="1.25" fill="#0D0C0A" />
              <path d="M10.75 12.5V16.25" stroke="#0D0C0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10.75 13.5C10.75 12.2574 11.7574 11.25 13 11.25C14.2426 11.25 15.25 12.2574 15.25 13.5V16.25" stroke="#0D0C0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </p>
        <div className={styles.locationFlex}>
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps?q=Rua+Brito+Capelo+1127,+4450-070+Matosinhos,+Portugal&output=embed"
              width="100%"
              height="320"
              style={{ border: 0 }}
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
        <section className={styles.blogPreview} id="blog" data-reveal>
          <h2>From the Blog</h2>
          <div className={styles.blogCards}>
            {posts.map((post, i) => (
              <BlogCard
                key={post.fields.slug}
                title={post.frontmatter.title}
                date={post.frontmatter.date}
                excerpt={post.frontmatter.excerpt}
                slug={post.fields.slug}
                data-reveal
                data-delay={String(i)}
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
