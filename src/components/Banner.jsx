import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import AnimatedHeading from './AnimatedHeading'

export default function Banner() {
  const ref = useRef()

  useGSAP(() => {
    gsap.fromTo('.banner__bg',
      { yPercent: -18 },
      {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  }, { scope: ref })

  return (
    <section className="banner" ref={ref}>
      <img
        className="banner__bg"
        src="/gallery/wed-011.jpg"
        alt=""
      />
      <span className="banner__veil" />
      <AnimatedHeading
        as="p"
        className="banner__text"
        text="Every love story deserves to be remembered exactly as it felt."
      />
    </section>
  )
}
