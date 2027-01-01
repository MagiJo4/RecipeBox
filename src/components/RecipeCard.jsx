import { useId, useState } from 'react'
import IngredientList from './IngredientList'

function RecipeCard({
  name,
  category,
  mealType,
  time,
  image,
  ingredients,
  veg,
  isFavourite,
  onToggleFavourite,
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

        <button
          type="button"
          className={isFavourite ? 'favourite-btn is-active' : 'favourite-btn'}
          onClick={onToggleFavourite}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${name} from favourites`
              : `Add ${name} to favourites`
          }
        >
          <svg
            className="heart-icon"
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            aria-hidden="true"
          >
            <path
              d="M12 20.5s-7-4.55-9.15-8.5C1.12 8.85 2.75 5 6.6 5c2.15 0 3.72 1.15 4.65 2.42L12 8.4l.75-.98C13.68 6.15 15.25 5 17.4 5c3.85 0 5.48 3.85 3.75 7-2.15 3.95-9.15 8.5-9.15 8.5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {hasVegLabel && (
          <span className={veg ? 'diet-badge veg' : 'diet-badge non-veg'}>
            <span className="diet-dot" aria-hidden="true" />
            {veg ? 'Veg' : 'Non-veg'}
          </span>
        )}
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">
            {category}
            {mealType ? ` · ${mealType}` : ''}
          </span>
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
