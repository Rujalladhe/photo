import { useRef, useEffect } from 'react'
import { ReactLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Quote from './components/Quote'
import Carousel from './components/Carousel'
import KnowAboutUs from './components/KnowAboutUs'
import Gallery from './components/Gallery'
import WorkIntro from './components/WorkIntro'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Founder from './components/Founder'
import Footer from './components/Footer'

export default function App() {
  const lenisRef = useRef()

  // Drive Lenis with GSAP's ticker so smooth scroll and ScrollTrigger stay in sync.
  useEffect(() => {
    function raf(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const lenis = lenisRef.current?.lenis
    lenis?.on('scroll', ScrollTrigger.update)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    // Fonts load async and change text heights — recalculate pin positions
    // once they're ready so the pinned Gallery doesn't jump on entry.
    document.fonts?.ready.then(refresh)

    return () => {
      gsap.ticker.remove(raf)
      lenis?.off('scroll', ScrollTrigger.update)
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.09, anchors: true }}
    >
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Quote />
        <Gallery />
        <WorkIntro />
        <Carousel />
        <KnowAboutUs />
        <Contact />
        <Founder />
        <Services />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </ReactLenis>
  )
}
