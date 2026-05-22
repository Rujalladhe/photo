import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Reveal from './Reveal'

// "Know About Us" — plain studio introduction below the carousel.
// Small, black body text only: no serif display type or accent colours.
export default function KnowAboutUs() {
  const ref = useRef()

  useGSAP(() => {
    // Gentle parallax drift on the photo as it scrolls past.
    gsap.fromTo('.know__media img',
      { yPercent: -12 },
      {
        yPercent: 12, ease: 'none',
        scrollTrigger: {
          trigger: '.know__media',
          start: 'top bottom', end: 'bottom top', scrub: true,
        },
      },
    )
  }, { scope: ref })

  return (
    <section className="know" id="about" ref={ref}>
      <div className="know__body">
        <Reveal className="know__media">
          <img
            src="/gallery/wed-010.jpg"
            alt="The Filmera photography team"
          />
        </Reveal>

        <div className="know__copy">
          <Reveal as="p" className="know__label">Know About Us</Reveal>

          <Reveal className="know__text" delay={0.05}>
            <p>
              Filmera Photography &amp; Films is a brand synonymous with
              luxurious destination weddings in India &amp; abroad.
            </p>
            <p>
              Well-known for vibrant, larger-than-life images &amp; beautifully
              documented wedding films which are full of energy, Filmera is the
              perfect match for your wedding celebrations.
            </p>
            <p>
              Founded in 2008, the studio has since documented over 800 weddings
              across the world.
            </p>
            <p>
              Our highly qualified team of artists includes photographers,
              videographers, editors &amp; specialists like drone pilots — with
              work spanning Oman, the USA, Mauritius, Thailand, the UAE,
              Singapore &amp; some of the biggest destination weddings in India.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <a className="know__cta" href="#contact">
              <span className="know__cta-label">Work With Us</span>
              <span className="know__cta-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
