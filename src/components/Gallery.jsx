import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const COUNT = 15
const CENTER = Math.floor(COUNT / 2) // index 7 — the middle cell of any layout of 15

// Column count by viewport. Mirrors the breakpoint in index.css (.gallery__grid):
// 5 wide on desktop, 3 on phones/tablets so portrait photos stay legible.
const colsForWidth = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(max-width: 860px)').matches
    ? 3
    : 5

// 15 real wedding photos (wed-017 … wed-031); the center tile — the one shown
// first as the gallery opens — uses wed-002.jpg.
const images = Array.from({ length: COUNT }, (_, i) =>
  i === CENTER ? '/wed-002.jpg' : `/gallery/wed-${String(i + 17).padStart(3, '0')}.jpg`,
)

const isCenter = (el) => el.classList.contains('gallery__item--center')

export default function Gallery() {
  const sectionRef = useRef()
  const gridRef = useRef()
  // Drives the GSAP ripple grid so its dimensions match the CSS layout.
  const [cols, setCols] = useState(colsForWidth)

  // Re-sync when the viewport crosses the breakpoint (e.g. device rotation).
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const onChange = () => setCols(colsForWidth())
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useGSAP(() => {
    const grid = gridRef.current
    const rows = Math.ceil(COUNT / cols)
    // How far the (tall) grid overflows the pinned viewport.
    const over = () => grid.offsetHeight - window.innerHeight

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => '+=' + window.innerHeight * 2.6,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        // Higher priority → this pinned section refreshes before the
        // pinned Carousel below it, so the Carousel measures correct
        // layout and doesn't jump on entry.
        refreshPriority: 1,
        invalidateOnRefresh: true,
      },
    })

    // Phase A — one large photo in the centre, the rest ripple outward.
    tl.from('.gallery__item', {
      autoAlpha: (i, el) => (isCenter(el) ? 1 : 0),
      scale: (i, el) => (isCenter(el) ? 1.5 : 0.78),
      ease: 'power2.out',
      duration: 1,
      stagger: { grid: [rows, cols], from: 'center', amount: 0.9 },
    }, 0)

    // Phase B — pan the assembled grid up to reveal the lower rows.
    tl.fromTo(grid,
      { y: () => -over() / 2 },
      { y: () => Math.min(-over() / 2, -over()), ease: 'none', duration: 1.1 },
      '>-0.15',
    )

    // Fade to near-black as the gallery ends so it merges smoothly into
    // the dark carousel that follows, instead of cutting over abruptly.
    tl.to('.gallery__fade', {
      opacity: 1,
      ease: 'power1.inOut',
      duration: 0.95,
    }, '>-0.6')
  }, { scope: sectionRef, dependencies: [cols], revertOnUpdate: true })

  return (
    <section className="gallery" id="gallery" ref={sectionRef}>
      <div className="gallery__grid" ref={gridRef}>
        {images.map((src, i) => (
          <figure
            key={i}
            className={`gallery__item ${i === CENTER ? 'gallery__item--center' : ''}`}
          >
            <img src={src} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
      <span className="gallery__fade" aria-hidden="true" />
    </section>
  )
}
