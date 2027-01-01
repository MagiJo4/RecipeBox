import { useCallback, useEffect, useId, useRef, useState } from 'react'
import IngredientList from './IngredientList'

function IngredientModal({ recipe, onClose }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const isClosingRef = useRef(false)
  const closeTimerRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const handleClose = useCallback(() => {
    if (isClosingRef.current) {
      return
    }
    isClosingRef.current = true
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      onCloseRef.current()
    }, 220)
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [handleClose])

  if (!recipe) {
    return null
  }

  const ingredientsToDisplay =
    recipe.detailedIngredients && recipe.detailedIngredients.length > 0
      ? recipe.detailedIngredients
      : recipe.ingredients

  return (
    <>
      <div
        className={isClosing ? 'modal-backdrop is-closing' : 'modal-backdrop'}
        aria-hidden="true"
        onClick={handleClose}
      />

      <div className="modal-positioner" onClick={handleClose}>
        <div
          className={isClosing ? 'modal-dialog is-closing' : 'modal-dialog'}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-top-bar">
            <div className="modal-meta">
              <span className="modal-pill">
                {recipe.category}
                {recipe.mealType ? ` · ${recipe.mealType}` : ''}
              </span>
              {typeof recipe.veg === 'boolean' && (
                <span
                  className={
                    recipe.veg
                      ? 'diet-badge veg modal-diet-badge'
                      : 'diet-badge non-veg modal-diet-badge'
                  }
                >
                  <span className="diet-dot" aria-hidden="true" />
                  {recipe.veg ? 'Veg' : 'Non-veg'}
                </span>
              )}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              onClick={handleClose}
              aria-label={`Close cooking details for ${recipe.name}`}
              data-tooltip="Close details"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m6.5 6.5 11 11M17.5 6.5l-11 11"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <div className="modal-intro-grid">
              {recipe.image && (
                <div className="modal-image-frame">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="modal-image"
                  />
                </div>
              )}

              <div className="modal-intro-details">
                <h2 id={titleId} className="modal-title">
                  {recipe.name}
                </h2>
                {recipe.description && (
                  <p className="modal-description">{recipe.description}</p>
                )}

                <div
                  className="modal-stats"
                  aria-label="Recipe timing and servings"
                >
                  <div className="modal-stat">
                    <span className="modal-stat-label">Prep Time</span>
                    <span className="modal-stat-value">
                      {recipe.prepTime !== undefined
                        ? `${recipe.prepTime} min`
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Cook Time</span>
                    <span className="modal-stat-value">
                      {recipe.cookTime !== undefined
                        ? `${recipe.cookTime} min`
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Total Time</span>
                    <span className="modal-stat-value">{recipe.time} min</span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Servings</span>
                    <span className="modal-stat-value">
                      {recipe.servings !== undefined
                        ? `${recipe.servings} servings`
                        : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-content-grid">
              <section className="modal-section" aria-label="Ingredients">
                <h3 className="modal-section-title">Ingredients</h3>
                <IngredientList ingredients={ingredientsToDisplay} />
              </section>

              {recipe.instructions && recipe.instructions.length > 0 && (
                <section
                  className="modal-section"
                  aria-label="Cooking Instructions"
                >
                  <h3 className="modal-section-title">
                    Cooking Instructions ({recipe.instructions.length} steps)
                  </h3>
                  <ol className="instruction-list">
                    {recipe.instructions.map((step, index) => (
                      <li key={`${recipe.id}-step-${index + 1}`}>{step}</li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default IngredientModal
