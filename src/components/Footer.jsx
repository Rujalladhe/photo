const links = [
  { href: '#about', label: 'Studio' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <a href="#hero" className="footer__logo">FILMERA</a>
        <nav className="footer__nav">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
      </div>
      <div className="footer__bottom">
        <span>&copy; {new Date().getFullYear()} Filmera Studio. All rights reserved.</span>
        <span>Built with React, GSAP &amp; Lenis.</span>
      </div>
    </footer>
  )
}
