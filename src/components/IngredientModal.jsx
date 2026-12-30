import { useEffect, useId, useRef } from 'react'
import IngredientList from './IngredientList'

function IngredientModal({ recipe, onClose }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!recipe) {
    return null
  }

  return (
    <>
      <div
        className="modal-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="modal-positioner" onClick={onClose}>
        <div
          className="modal-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-header">
            <div className="modal-heading-group">
              <div className="modal-meta">
                <span className="card-category">{recipe.category}</span>
                <span className="card-time">
                  <svg
                    className="clock-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    <path
                      d="M12 7.5v4.8l3.2 2"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{recipe.time} min</span>
                </span>
              </div>
              <h2 id={titleId} className="modal-title">
                {recipe.name}
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label={`Close ${recipe.name} details`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m6.5 6.5 11 11M17.5 6.5l-11 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <section className="modal-section" aria-label="Ingredients">
              <h3 className="modal-section-title">Ingredients</h3>
              <IngredientList ingredients={recipe.ingredients} />
            </section>

            {recipe.instructions && recipe.instructions.length > 0 && (
              <section className="modal-section" aria-label="Instructions">
                <h3 className="modal-section-title">Instructions</h3>
                <ol className="instruction-list">
                  {recipe.instructions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default IngredientModal
