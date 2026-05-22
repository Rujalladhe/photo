import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Words from './Words'

const QUOTE = 'A wedding lasts a day — the photographs keep it for a lifetime.'

export default function Quote() {
  const ref = useRef()

  useGSAP(() => {
    gsap.from('.quote__text .word', {
      yPercent: 115,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.04,
      scrollTrigger: { trigger: ref.current, start: 'top 72%' },
    })
    gsap.from('.quote__by', {
      y: 26,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 60%' },
    })
  }, { scope: ref })

  return (
    <section className="quote" ref={ref} aria-label="Studio motto">
      <p className="quote__text" aria-label={QUOTE}>
        <Words text={QUOTE} />
      </p>
      <span className="quote__by">~ Filmera</span>
    </section>
  )
}
