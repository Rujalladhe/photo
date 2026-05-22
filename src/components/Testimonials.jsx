import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'
import { testimonials } from '../data'

export default function Testimonials() {
  return (
    <section className="reviews" id="words">
      <div className="reviews__head">
        <Reveal as="span" className="reviews__kicker">Kind words from</Reveal>
        <AnimatedHeading className="reviews__title" text="Our couples" />
      </div>

      <div className="reviews__grid">
        {testimonials.map((t, i) => (
          <Reveal className="review" as="figure" key={t.name} delay={i * 0.08}>
            <div className="review__avatar">
              <img src={t.avatar} alt="" />
            </div>
            <blockquote className="review__quote">{t.quote}</blockquote>
            <figcaption className="review__by">
              <span className="review__name">{t.name}</span>
              <span className="review__caption">{t.caption}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
