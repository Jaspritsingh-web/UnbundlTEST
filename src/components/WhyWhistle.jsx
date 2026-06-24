import { whyWhistleCards } from '../data/whyWhistle.js'
import './WhyWhistle.css'

function WhyWhistle() {
  return (
    <section className="why">
      <div className="container">
        <h2 className="section-title">Why Whistle?</h2>

        <div className="why__grid">
          {whyWhistleCards.map((card) => (
            <article className="why-card" key={card.id}>
              <div className="why-card__media">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <div className="why-card__body">
                <h3 className="why-card__title">{card.title}</h3>
                <p className="why-card__desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyWhistle
