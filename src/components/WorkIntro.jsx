import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

// Dark heading section that introduces the wedding carousel below it.
export default function WorkIntro() {
  const ref = useRef()

  useGSAP(() => {
    gsap.from('.work-intro__title .word', {
      yPercent: 120,
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: ref.current, start: 'top 72%' },
    })
    gsap.from('.work-intro__cta', {
      y: 28,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 58%' },
    })
  }, { scope: ref })

  return (
    <section className="work-intro" ref={ref}>
      <h2 className="work-intro__title" aria-label="Our real weddings">
        <span className="mask"><span className="word">Our&nbsp;</span></span>
        <span className="mask"><span className="word work-intro__italic">real&nbsp;</span></span>
        <span className="mask"><span className="word">weddings</span></span>
      </h2>
      <a href="#work" className="work-intro__cta">
        See all weddings
        <span className="work-intro__cta-line" aria-hidden="true" />
      </a>
    </section>
  )
}
