import { useId, useState } from 'react'
import IngredientList from './IngredientList'

function RecipeCard({
  name,
  category,
  time,
  image,
  ingredients,
  veg,
  onOpenIngredients,
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const [showIngredients, setShowIngredients] = useState(false)
  const ingredientsId = useId()
  const hasVegLabel = typeof veg === 'boolean'

  function handleToggleIngredients() {
    setShowIngredients((isOpen) => !isOpen)
  }

  return (
    <article className="recipe-card">
      <div className="card-image-wrap">
        {image && !imageFailed ? (
          <img
            src={image}
            alt={name}
            className="card-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="card-image-fallback" role="img" aria-label={name}>
            <span>{name}</span>
          </div>
        )}

        {hasVegLabel && (
          <span className={veg ? 'diet-badge veg' : 'diet-badge non-veg'}>
            <span className="diet-dot" aria-hidden="true" />
            {veg ? 'Veg' : 'Non-veg'}
          </span>
        )}
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{category}</span>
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
            <span>{time} min</span>
          </span>
        </div>

        <h3 className="card-title">{name}</h3>

        <section
          className="card-ingredients"
          aria-label={`${name} ingredients`}
        >
          <div className="ingredient-header">
            <button
              type="button"
              className="ingredients-heading-btn"
              onClick={onOpenIngredients}
              aria-label={`Open full ingredients and instructions for ${name}`}
            >
              Ingredients
            </button>

            <button
              type="button"
              className={
                showIngredients
                  ? 'ingredients-toggle is-open'
                  : 'ingredients-toggle'
              }
              onClick={handleToggleIngredients}
              aria-expanded={showIngredients}
              aria-controls={ingredientsId}
              aria-label={
                showIngredients
                  ? `Collapse ingredients for ${name}`
                  : `Expand ingredients for ${name}`
              }
            >
              <svg
                className="chevron-icon"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m6.5 9.5 5.5 5.5 5.5-5.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {showIngredients && (
            <div id={ingredientsId} className="ingredient-panel">
              <IngredientList ingredients={ingredients} />
            </div>
          )}
        </section>
      </div>
    </article>
  )
}

export default RecipeCard
