import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'

// Founder / studio profile — a framed portrait beside the bio,
// placed directly beneath the enquiry form.
export default function Founder() {
  const ref = useRef()

  useGSAP(() => {
    // The portrait wipes in from the top as it scrolls into view.
    gsap.from('.founder__media', {
      clipPath: 'inset(0 0 100% 0)',
      duration: 1.3,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: '.founder__media', start: 'top 85%' },
    })

    // Slow parallax drift on the portrait itself.
    gsap.fromTo('.founder__media video',
      { yPercent: -9 },
      {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: '.founder__media',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  }, { scope: ref })

  return (
    <section className="founder" id="founder" ref={ref}>
      <div className="founder__media">
        <video
          src="/photographer.mp4"
          aria-label="The founding photographer of Filmera"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className="founder__text">
        <Reveal as="span" className="kicker">The Photographer</Reveal>
        <AnimatedHeading className="founder__heading" text="Behind every frame" />

        <Reveal as="p" className="founder__lede" delay={0.05}>
          Filmera is a fine-art photography and film studio synonymous with
          luxurious destination weddings — across Europe and far beyond.
        </Reveal>
        <Reveal as="p" delay={0.1}>
          Known for warm, larger-than-life imagery and beautifully documented
          films full of quiet energy, we are the perfect match for couples who
          want their day remembered honestly.
        </Reveal>
        <Reveal as="p" delay={0.15}>
          Founded over a decade ago, the studio has documented more than 250
          weddings across 27 countries — from Tuscany and Provence to the
          coastlines of Greece and Japan.
        </Reveal>

        <Reveal delay={0.2}>
          <a className="founder__cta" href="#contact">
            <span className="founder__cta-label">Work with us</span>
            <span className="founder__cta-arrow" aria-hidden="true">&#8594;</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
