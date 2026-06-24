import { useState } from 'react'
import { comparisonRows } from '../data/comparison.js'
import './Comparison.css'

// Renders a single value cell: a green check, a red cross, or plain text.
function CompareValue({ cell }) {
  if (cell.type === 'check') {
    return (
      <span className="cmp__icon cmp__icon--yes" aria-label="Included">
        ✓
      </span>
    )
  }
  if (cell.type === 'cross') {
    return (
      <span className="cmp__icon cmp__icon--no" aria-label="Not included">
        ✕
      </span>
    )
  }
  return <span className="cmp__value">{cell.value}</span>
}

function Comparison() {
  // Task C: expand/collapse a single row at a time.
  const [openId, setOpenId] = useState(null)

  function toggleRow(id) {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section className="cmp">
      <div className="container">
        <h2 className="section-title">What sets Whistle apart?</h2>

        <div className="cmp__table" role="table" aria-label="Whistle vs other brands">
          {/* Header */}
          <div className="cmp__row cmp__row--head" role="row">
            <div className="cmp__cell cmp__cell--feature" role="columnheader">
              Features
            </div>
            <div className="cmp__cell cmp__cell--whistle cmp__cell--top" role="columnheader">
              <span className="cmp__brand">whistle</span>
            </div>
            <div className="cmp__cell" role="columnheader">
              Other Brands
            </div>
          </div>

          {/* Rows */}
          {comparisonRows.map((row) => {
            const isOpen = openId === row.id
            return (
              <div className="cmp__group" key={row.id}>
                <div className="cmp__row" role="row">
                  <button
                    type="button"
                    className="cmp__cell cmp__cell--feature cmp__feature-btn"
                    onClick={() => toggleRow(row.id)}
                    aria-expanded={isOpen}
                    aria-controls={`detail-${row.id}`}
                  >
                    <span>{row.feature}</span>
                    <span className={isOpen ? 'cmp__chevron cmp__chevron--open' : 'cmp__chevron'}>
                      ⌄
                    </span>
                  </button>
                  <div className="cmp__cell cmp__cell--whistle" role="cell">
                    <CompareValue cell={row.whistle} />
                  </div>
                  <div className="cmp__cell" role="cell">
                    <CompareValue cell={row.others} />
                  </div>
                </div>

                {isOpen && (
                  <div className="cmp__detail" id={`detail-${row.id}`} role="row">
                    <p>{row.detail}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Comparison
