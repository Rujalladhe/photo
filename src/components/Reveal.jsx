import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

// Generic fade-and-rise wrapper triggered on scroll.
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef()

  useGSAP(() => {
    gsap.from(ref.current, {
      y: 55,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      delay,
      scrollTrigger: { trigger: ref.current, start: 'top 88%' },
    })
  }, { scope: ref })

  return <Tag ref={ref} className={className}>{children}</Tag>
}
