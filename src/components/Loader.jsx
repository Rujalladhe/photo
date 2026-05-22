import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Loader() {
  const ref = useRef()

  useGSAP(() => {
    gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      // hold briefly on the white screen, then lift the wordmark away
      .to('.loader__text', { yPercent: -130, duration: 0.7, delay: 0.5 })
      // smooth wash from white to black
      .to(ref.current, { backgroundColor: '#000000', duration: 1.0 }, '-=0.15')
      // fade the (now black) curtain out to reveal the black hero seamlessly
      .to(ref.current, { autoAlpha: 0, duration: 0.7 }, '+=0.1')
      .set(ref.current, { display: 'none' })
  }, { scope: ref })

  return (
    <div className="loader" ref={ref}>
      <div className="loader__mask">
        <span className="loader__text">FILMERA</span>
      </div>
    </div>
  )
}
