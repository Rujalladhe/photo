import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Words from './Words'

const TITLE = 'Guided by emotion. Grounded in elegance.'

export default function Hero() {
  const ref = useRef()
  const videoRef = useRef()

  useGSAP(() => {
    // Background video — muted autoplay, a touch slower than real time.
    const v = videoRef.current
    if (v) {
      v.muted = true
      v.playbackRate = 0.8
      v.play().catch(() => {})
    }

    // Intro — begins as the loader washes away.
    gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 1.7 })
      .from('.hero__img', { scale: 1.3, duration: 1.9, ease: 'power2.out' })
      .from('.hero__title .word', { yPercent: 115, duration: 1.1, stagger: 0.07 }, '-=1.5')
      .from('.hero__intro', { y: 28, opacity: 0, duration: 0.9 }, '-=1')

    // Parallax — the cover video drifts as the hero scrolls away.
    gsap.to('.hero__media', {
      yPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, { scope: ref })

  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="hero__media">
        <video
          className="hero__img"
          ref={videoRef}
          src="/hero.mp4"
          poster="/gallery/wed-001.jpg"
          autoPlay
          loop
          muted
          playsInline
          onLoadedMetadata={(e) => { e.currentTarget.playbackRate = 0.8 }}
        />
        <span className="hero__veil" aria-hidden="true" />
      </div>

      <p className="hero__intro">
        Filmera is a fine-art photography &amp; film studio capturing luxurious
        destination weddings around the world — vibrant images and heartfelt,
        cinematic films full of energy and emotion.
      </p>

      <h1 className="hero__title" aria-label={TITLE}>
        <Words text={TITLE} />
      </h1>
    </section>
  )
}
