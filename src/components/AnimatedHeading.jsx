import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Words from './Words'

// A heading whose words slide up into view when scrolled into the viewport.
export default function AnimatedHeading({ text, as: Tag = 'h2', className = '' }) {
  const ref = useRef()

  useGSAP(() => {
    gsap.from(ref.current.querySelectorAll('.word'), {
      yPercent: 115,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.05,
      scrollTrigger: { trigger: ref.current, start: 'top 82%' },
    })
  }, { scope: ref })

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <Words text={text} />
    </Tag>
  )
}
