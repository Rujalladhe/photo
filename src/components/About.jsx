import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'
import { stats } from '../data'

export default function About() {
  const ref = useRef()

  useGSAP(() => {
    // Parallax on the portrait.
    gsap.fromTo('.about__media img',
      { yPercent: -12 },
      {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.about__media', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )

    // Count-up numbers.
    ref.current.querySelectorAll('.stat__num span').forEach((el) => {
      const end = Number(el.dataset.count)
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const obj = { v: 0 }
          gsap.to(obj, {
            v: end,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.v) },
          })
        },
      })
    })
  }, { scope: ref })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about__media">
        <img src="/gallery/wed-012.jpg" alt="Photographer at work" />
      </div>

      <div className="about__text">
        <Reveal as="span" className="kicker">The Studio</Reveal>
        <AnimatedHeading
          className="about__heading"
          text="We document the in-between moments — the ones words tend to miss."
        />
        <Reveal as="p" delay={0.05}>
          Filmera is a fine-art photography and film studio built on a simple belief:
          the truest moments of a wedding are the quiet ones. For over a decade we have
          travelled the world to tell love stories with honesty, warmth and an unhurried
          eye for light.
        </Reveal>
        <Reveal as="p" delay={0.1}>
          We are not a presence to perform for. We are two people in the room who happen
          to be paying very close attention.
        </Reveal>

        <Reveal className="stats" delay={0.15}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat__num">
                <span data-count={s.num}>0</span>{s.suffix}
              </span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
