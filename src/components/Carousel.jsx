import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { slides } from '../data'

// Horizontal carousel driven by vertical scroll: the section pins while the
// track scrubs sideways, then fades to cream so it merges smoothly into the
// light section below instead of cutting over abruptly.
export default function Carousel() {
  const sectionRef = useRef()
  const trackRef = useRef()

  useGSAP(() => {
    const track = trackRef.current
    const distance = () => track.scrollWidth - window.innerWidth

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => '+=' + distance() * 1.25,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    // Slide the track sideways and fill the progress bar together...
    tl.to(track, { x: () => -distance(), ease: 'none', duration: 0.8 }, 0)
      .fromTo('.carousel__bar',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', duration: 0.8 },
        0,
      )
      // ...then fade to cream as it ends, merging into the light section below.
      .to('.carousel__fade', {
        opacity: 1,
        ease: 'power1.inOut',
        duration: 0.2,
      }, 0.8)
  }, { scope: sectionRef })

  return (
    <section className="carousel" id="work" ref={sectionRef}>
      <div className="carousel__track" ref={trackRef}>
        {slides.map((s) => (
          <figure className="slide" key={s.id}>
            <div className="slide__media">
              <img src={s.img} alt={`${s.couple} — ${s.title}`} />
            </div>
            <figcaption className="slide__cap">
              <h3 className="slide__title">{s.couple} &ndash; {s.title}</h3>
              <div className="slide__meta">
                <span className="slide__place">{s.place}</span>
                <span className="slide__year">{s.year}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="carousel__progress">
        <span className="carousel__bar" />
      </div>

      <span className="carousel__fade" aria-hidden="true" />
    </section>
  )
}
