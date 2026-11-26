import React, { useRef, useEffect } from 'react'
import { Link } from 'gatsby'
import * as styles from './Nav.module.css'

const Nav = () => {
  const navRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const onScroll = () => {
      const scrolled = window.scrollY > 60
      navRef.current?.classList.toggle(styles.scrolled, scrolled)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={styles.nav} ref={navRef}>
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
}

export default Nav
