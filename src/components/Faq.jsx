import { useEffect, useState } from 'react'
import { getFaqs } from '../api/faq.js'
import './Faq.css'

function Faq() {
  // ----- Task B: fetch lifecycle -----
  const [faqs, setFaqs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // ----- Task C: accordion (one open at a time) -----
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function load() {
      try {
        setIsLoading(true)
        setError(null)
        const data = await getFaqs()
        if (isMounted) {
          setFaqs(data)
          // open the first item by default, matching the Figma
          setOpenId(data.length > 0 ? data[0].id : null)
        }
      } catch (err) {
        if (isMounted) {
          setError('We could not load the FAQs right now. Please refresh and try again.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  function toggle(id) {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section className="faq">
      <div className="container faq__inner">
        <h2 className="faq__title">
          <span className="faq__title-accent">Got Questions?</span> We&rsquo;ve got answers
        </h2>

        {isLoading && (
          <div className="faq__list" aria-busy="true">
            {[0, 1, 2, 3].map((i) => (
              <div className="faq__item" key={i}>
                <div className="faq__skeleton" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="faq__error" role="alert">
            {error}
          </div>
        )}

        {!isLoading && !error && (
          <div className="faq__list">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id
              return (
                <div className="faq__item" key={faq.id}>
                  <button
                    type="button"
                    className="faq__question"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${faq.id}`}
                  >
                    <span>{faq.question}</span>
                    <span className="faq__sign">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="faq__answer" id={`faq-${faq.id}`}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Faq
