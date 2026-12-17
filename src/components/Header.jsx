import { useEffect, useState } from 'react'
import { nav, profile } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0.1, 0.4, 0.7] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function close() {
    setOpen(false)
  }

  return (
    <header className="site-header">
      <a className="mark" href="#top" onClick={close}>
        <span>AD</span>
        Amit Dwivedi
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'}>
        {nav.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={active === item.id ? 'is-active' : undefined}
            onClick={close}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-mail" href={`mailto:${profile.email}`} onClick={close}>
          Email
        </a>
      </nav>
    </header>
  )
}
