import { useState } from 'react'
import IngredientList from './IngredientList'

function RecipeCard({
  name,
  category,
  mealType,
  time,
  image,
  description,
  ingredients,
  veg,
  isFavourite,
  onToggleFavourite,
  onOpenDetails,
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  const hasVegLabel = typeof veg === 'boolean'

  function handleFlipToBack() {
    setIsFlipped(true)
  }

  function handleFlipToFront(event) {
    event.stopPropagation()
    setIsFlipped(false)
  }

  function handleFavouriteClick(event) {
    event.stopPropagation()
    onToggleFavourite()
  }

  function handleOpenDetailsClick(event) {
    event.stopPropagation()
    onOpenDetails()
  }

  function handleFrontKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsFlipped(true)
    }
  }

  const favouriteLabel = isFavourite
    ? 'Remove from favourites'
    : 'Add to favourites'

  return (
    <article
      className={
        isFlipped ? 'recipe-card-scene is-flipped-scene' : 'recipe-card-scene'
      }
    >
      <div
        className={isFlipped ? 'recipe-card-inner is-flipped' : 'recipe-card-inner'}
      >
        {/* Front face */}
        <div
          className="card-face card-face-front"
          onClick={handleFlipToBack}
          onKeyDown={handleFrontKeyDown}
          role="button"
          tabIndex={isFlipped ? -1 : 0}
          aria-hidden={isFlipped}
          aria-label={`View recipe ingredients for ${name}`}
        >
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
              onClick={handleFavouriteClick}
              onKeyDown={(event) => event.stopPropagation()}
              tabIndex={isFlipped ? -1 : 0}
              aria-pressed={isFavourite}
              aria-label={`${favouriteLabel}: ${name}`}
              data-tooltip={favouriteLabel}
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

            <div className="card-flip-hint">
              <span>Ingredients preview</span>
              <span
                className="flip-hint-icon"
                aria-hidden="true"
                data-tooltip="View ingredients"
              >
                ↻
              </span>
            </div>
          </div>
        </div>

        {/* Back face */}
        <div
          className="card-face card-face-back"
          aria-hidden={!isFlipped}
        >
          <div className="card-back-header">
            <div className="card-back-title-group">
              <span className="card-category">
                {category}
                {mealType ? ` · ${mealType}` : ''}
              </span>
              <h3 className="card-back-title">{name}</h3>
            </div>

            <button
              type="button"
              className="flip-back-btn"
              onClick={handleFlipToFront}
              tabIndex={isFlipped ? 0 : -1}
              aria-label={`Flip ${name} card back to front`}
              data-tooltip="Flip card back"
            >
              <span aria-hidden="true">↺</span>
              <span>Back</span>
            </button>
          </div>

          {description && <p className="card-back-description">{description}</p>}

          <div className="card-back-ingredients">
            <h4 className="card-back-label">Key Ingredients</h4>
            <IngredientList ingredients={ingredients} />
          </div>

          <div className="card-back-actions">
            <button
              type="button"
              className="btn-primary card-details-btn"
              onClick={handleOpenDetailsClick}
              tabIndex={isFlipped ? 0 : -1}
              data-tooltip="View full recipe"
            >
              <span>View Cooking Details</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default RecipeCard
