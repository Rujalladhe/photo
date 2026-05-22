import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'

// Conversational "fill in the blanks" enquiry form. It enters dark — continuous
// with the black section above — then a dark overlay scrubs away on scroll, so
// the form washes smoothly from black to cream as you reach it.
export default function Contact() {
  const ref = useRef()

  useGSAP(() => {
    gsap.to('.enquire__reveal', {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        end: 'top 30%',
        scrub: true,
      },
    })
  }, { scope: ref })

  return (
    <section className="enquire" id="contact" ref={ref}>
      <AnimatedHeading className="enquire__title" text="Hey there." />

      <Reveal delay={0.05}>
        <form className="enquire__form" onSubmit={(e) => e.preventDefault()}>
          <span className="enquire__label">My name is</span>
          <input className="enquire__field" type="text" placeholder="Jane Smith" />
          <span className="enquire__label">and I&apos;m planning a</span>
          <input className="enquire__field" type="text" placeholder="Wedding" />
          <span className="enquire__label">in</span>
          <input className="enquire__field" type="text" placeholder="Tuscany, Italy" />
          <span className="enquire__label">on</span>
          <input className="enquire__field" type="date" />
          <span className="enquire__label">. My wedding planner is</span>
          <input className="enquire__field" type="text" placeholder="(if any)" />
          <span className="enquire__label">and I&apos;m</span>
          <input className="enquire__field" type="text" placeholder="@handle" />
          <span className="enquire__label">on Instagram. Please send your proposal to</span>
          <input className="enquire__field" type="email" placeholder="you@email.com" />
          <span className="enquire__label">and reach me on</span>
          <input className="enquire__field" type="tel" placeholder="+91 98989 89898" />
          <span className="enquire__label">.</span>

          <button type="submit" className="enquire__submit">Send enquiry</button>
        </form>
      </Reveal>

      <Reveal as="p" className="enquire__fine" delay={0.1}>
        By submitting this form you agree to our Terms &amp; Conditions, Privacy
        Policy and service guidelines.
      </Reveal>

      <span className="enquire__reveal" aria-hidden="true" />
    </section>
  )
}
