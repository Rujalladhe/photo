import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'
import { faqs } from '../data'

export default function Faq() {
  const ref = useRef()
  const [open, setOpen] = useState(null)

  useGSAP(() => {
    gsap.from('.faq__item', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '.faq__list', start: 'top 80%' },
    })
  }, { scope: ref })

  return (
    <section className="faq" ref={ref}>
      <div className="faq__head">
        <AnimatedHeading className="faq__title" text="FAQ" />
        <Reveal as="p" className="faq__sub" delay={0.1}>
          Everything you might like to know.
        </Reveal>
      </div>

      <div className="faq__list">
        {faqs.map((f, i) => (
          <div className={`faq__item ${open === i ? 'is-open' : ''}`} key={f.q}>
            <button
              className="faq__q"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span>{f.q}</span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div className="faq__answer-wrap">
              <div className="faq__answer">
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
