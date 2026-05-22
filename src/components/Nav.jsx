import { useState, useRef, useEffect, useCallback } from 'react'
import { useLenis } from 'lenis/react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

// Sections with a dark background — the nav turns white over these,
// and black over every other (light) section.
const DARK_SECTIONS = '.hero, .marquee, .carousel, .know, .banner, .footer'

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#services', label: 'Services' },
  { href: '#words', label: 'Kind Words' },
  { href: '#contact', label: 'Contact' },
]

const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'Pinterest', href: '#' },
  { label: 'Vimeo', href: '#' },
  { label: 'YouTube', href: '#' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [onDark, setOnDark] = useState(true) // hero is dark → start white
  const [open, setOpen] = useState(false)
  const overlayRef = useRef()
  const tl = useRef()
  const darkEls = useRef([])

  // Match the nav colour to whatever section sits behind it: check which
  // dark section (if any) crosses the nav's vertical position.
  const syncTheme = useCallback(() => {
    const navY = 44
    const overDark = darkEls.current.some((el) => {
      const r = el.getBoundingClientRect()
      return r.top <= navY && r.bottom > navY
    })
    setOnDark(overDark)
  }, [])

  const lenis = useLenis(({ scroll }) => {
    setScrolled(scroll > 80)
    syncTheme()
  })

  // Cache the dark sections once mounted; re-check on load and resize.
  useEffect(() => {
    darkEls.current = [...document.querySelectorAll(DARK_SECTIONS)]
    syncTheme()
    window.addEventListener('resize', syncTheme)
    window.addEventListener('load', syncTheme)
    return () => {
      window.removeEventListener('resize', syncTheme)
      window.removeEventListener('load', syncTheme)
    }
  }, [syncTheme])

  // Build the open/close timeline once.
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .to(overlayRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.75,
        ease: 'power3.inOut',
      })
      .from('.menu__link', {
        yPercent: 115,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
      }, '-=0.35')
      .from('.menu__meta', {
        y: 26,
        autoAlpha: 0,
        duration: 0.5,
        ease: 'power3.out',
      }, '-=0.2')
  }, { scope: overlayRef })

  // Play / reverse on toggle; freeze page scroll while open.
  useEffect(() => {
    tl.current?.[open ? 'play' : 'reverse']()
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open, lenis])

  // Close on Escape.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)
  const navTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    lenis?.start()
    lenis?.scrollTo(href, { duration: 1.5 })
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${onDark ? 'nav--on-dark' : ''}`}>
        <a href="#hero" className="nav__logo" onClick={(e) => navTo(e, '#hero')}>
          FILMERA
        </a>
        <button className="nav__lines" onClick={() => setOpen(true)} aria-label="Open menu">
          <span></span>
          <span></span>
        </button>
      </header>

      <div
        className={`menu ${open ? 'is-open' : ''}`}
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="menu__bar">
          <a href="#hero" className="nav__logo" onClick={(e) => navTo(e, '#hero')}>
            FILMERA
          </a>
          <button className="menu__close" onClick={close} aria-label="Close menu">
            <span></span>
            <span></span>
          </button>
        </div>

        <nav className="menu__list">
          {links.map((l) => (
            <span className="menu__line" key={l.href}>
              <a href={l.href} className="menu__link" onClick={(e) => navTo(e, l.href)}>
                {l.label}
                <span className="menu__arrow" aria-hidden="true">&rarr;</span>
              </a>
            </span>
          ))}
        </nav>

        <div className="menu__meta">
          <div className="menu__socials">
            {socials.map((s) => (
              <a key={s.label} className="menu__social" href={s.href}>
                {s.label}
                <span aria-hidden="true">&#8599;</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
