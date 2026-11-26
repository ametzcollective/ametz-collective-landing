import React, { useEffect } from 'react'
import Nav from '../Nav/Nav'
import Footer from '../Footer/Footer'
import '../../styles/variables.css'
import * as styles from './Layout.module.css'

const Layout = ({ children }) => {
  useEffect(() => {
    if (typeof window === 'undefined') return

    let triggers = []

    const init = async () => {
      const { default: gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const els = document.querySelectorAll('[data-reveal]')
      els.forEach((el) => {
        const delay = el.dataset.delay ? parseFloat(el.dataset.delay) * 0.14 : 0
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 1.0,
              delay,
              ease: 'power3.out',
            })
          },
        })
        gsap.set(el, { y: 44 })
        triggers.push(st)
      })

      ScrollTrigger.refresh()
    }

    init()

    return () => {
      triggers.forEach((t) => t.kill())
    }
  }, [])

  return (
    <div className={styles.layoutRoot}>
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
