import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'
import { services } from '../data'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-head">
        <Reveal as="span" className="kicker">What We Offer</Reveal>
        <AnimatedHeading
          className="section-head__title"
          text="Considered coverage, from first light to last dance."
        />
      </div>

      <div className="services__list">
        {services.map((s, i) => (
          <Reveal className="service" key={s.num} delay={i * 0.05}>
            <span className="service__num">{s.num}</span>
            <div className="service__body">
              <h3 className="service__title">{s.title}</h3>
              <p className="service__desc">{s.desc}</p>
            </div>
            <span className="service__price">{s.price}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
