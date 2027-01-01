import { useEffect, useState } from 'react'
import Header from './components/Header'
import IngredientModal from './components/IngredientModal'
import RecipeCard from './components/RecipeCard'
import recipes from './data/recipes'

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Drinks']
const THEME_STORAGE_KEY = 'recipebox-theme'
const HERO_PHRASES = [
  'Good food. Beautifully discovered.',
  'Ethiopian classics. Global favourites.',
  'Warm dishes. Shared together.',
]

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : 'light'
  } catch {
    return 'light'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [favourites, setFavourites] = useState([])
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false)
  const [reducedMotion] = useState(prefersReducedMotion)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charCount, setCharCount] = useState(() =>
    prefersReducedMotion() ? HERO_PHRASES[0].length : 0,
  )
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      return undefined
    }

    const activePhrase = HERO_PHRASES[phraseIndex]
    let delay = 115

    if (!isDeleting && charCount === activePhrase.length) {
      delay = 1800
    } else if (isDeleting && charCount > 0) {
      delay = 60
    } else if (isDeleting && charCount === 0) {
      delay = 350
    }

    const timerId = window.setTimeout(() => {
      if (!isDeleting && charCount < activePhrase.length) {
        setCharCount((count) => count + 1)
      } else if (!isDeleting && charCount === activePhrase.length) {
        setIsDeleting(true)
      } else if (isDeleting && charCount > 0) {
        setCharCount((count) => count - 1)
      } else {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % HERO_PHRASES.length)
      }
    }, delay)

    return () => window.clearTimeout(timerId)
  }, [reducedMotion, phraseIndex, charCount, isDeleting])

  const displayedHeading = HERO_PHRASES[phraseIndex].slice(0, charCount)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme])

  function handleToggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  function handleToggleFavourite(recipeId) {
    setFavourites((currentFavourites) => {
      if (currentFavourites.includes(recipeId)) {
        return currentFavourites.filter((id) => id !== recipeId)
      }
      return [...currentFavourites, recipeId]
    })
  }

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCategory('All')
    setShowFavouritesOnly(false)
  }

  function handleSearchSubmit() {
    const recipesSection = document.getElementById('recipes')
    if (recipesSection) {
      recipesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const normalizedSearch = searchQuery.trim().toLowerCase()
  const normalizedCategory = selectedCategory.trim().toLowerCase()

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(normalizedSearch)
    const matchesCategory =
      normalizedCategory === 'all' ||
      (recipe.mealType || '').trim().toLowerCase() === normalizedCategory
    const matchesFavourite =
      !showFavouritesOnly || favourites.includes(recipe.id)

    return matchesSearch && matchesCategory && matchesFavourite
  })

  return (
    <div id="top" className="page" data-theme={theme}>
      <div className="page-bg" aria-hidden="true" />
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="main-content">
        <section className="hero" aria-labelledby="intro-heading">
          <div className="container hero-content">
            <p className="eyebrow">Ethiopian Table &amp; Beyond</p>
            <h1
              id="intro-heading"
              className="intro-heading"
              aria-label={HERO_PHRASES[0]}
            >
              {displayedHeading}
              {!reducedMotion && (
                <span className="hero-cursor" aria-hidden="true" />
              )}
            </h1>
            <p className="intro-copy">
              Explore a thoughtful collection of Ethiopian favourites and
              international recipes, bringing everyday ingredients and memorable
              flavours together.
            </p>
            <a href="#recipes" className="btn-primary">
              <span>Explore Recipes</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </section>

        <section
          id="recipes"
          className="collection-section"
          aria-labelledby="collection-heading"
        >
          <div className="container">
            <div className="section-heading">
              <div className="section-heading-text">
                <h2 id="collection-heading">Explore the collection</h2>
                <p className="section-subtitle">
                  Click any card to preview ingredients, or flip to open full
                  cooking instructions.
                </p>
              </div>
              <a
                href="#recipes"
                className="btn-primary"
                onClick={handleResetFilters}
              >
                <span>See All Recipes</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>

            <div className="filters-bar" aria-label="Filter recipes">
              <div
                className="category-group"
                role="group"
                aria-label="Filter by meal category"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      className={
                        isActive ? 'category-btn is-active' : 'category-btn'
                      }
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              <div className="filters-right">
                <button
                  type="button"
                  className={
                    showFavouritesOnly
                      ? 'favourites-toggle is-active'
                      : 'favourites-toggle'
                  }
                  onClick={() =>
                    setShowFavouritesOnly((currentValue) => !currentValue)
                  }
                  aria-pressed={showFavouritesOnly}
                >
                  <svg
                    className="favourites-toggle-icon"
                    viewBox="0 0 24 24"
                    fill={showFavouritesOnly ? 'currentColor' : 'none'}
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
                  <span>Favourites only</span>
                  <span className="favourites-count">{favourites.length}</span>
                </button>

                <p className="results-summary" aria-live="polite">
                  Showing {visibleRecipes.length} of {recipes.length}
                </p>
              </div>
            </div>

            {visibleRecipes.length > 0 ? (
              <div className="recipe-grid">
                {visibleRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    name={recipe.name}
                    category={recipe.category}
                    mealType={recipe.mealType}
                    time={recipe.time}
                    image={recipe.image}
                    description={recipe.description}
                    ingredients={recipe.ingredients}
                    veg={recipe.veg}
                    isFavourite={favourites.includes(recipe.id)}
                    onToggleFavourite={() => handleToggleFavourite(recipe.id)}
                    onOpenDetails={() => setSelectedRecipe(recipe)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state" role="status">
                <p className="empty-state-title">
                  No recipes found. Try another search or change your filters.
                </p>
                <button
                  type="button"
                  className="empty-reset-btn"
                  onClick={handleResetFilters}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section
          id="about"
          className="about-section"
          aria-labelledby="about-heading"
        >
          <div className="container about-inner">
            <p className="about-eyebrow">About RecipeBox</p>
            <h2 id="about-heading" className="about-heading">
              Celebrating Ethiopian home cooking alongside global favourites.
            </h2>
            <p className="about-copy">
              RecipeBox brings together classic Ethiopian stews, flatbread
              dishes, and spiced greens, from Doro Wat and Shiro Wat to Kitfo
              and Beyaynetu, with a curated handful of international comfort
              meals. Every dish includes realistic ingredients and practical
              step-by-step instructions so anyone can explore and cook with
              confidence.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-copy">
            <p className="footer-brand">RecipeBox</p>
            <p className="footer-note">
              Warm dishes from Ethiopia and beyond, built with React,
              components, props, and interactive state.
            </p>
          </div>

          <div className="footer-right">
            <nav className="footer-links" aria-label="SkillMeIn links">
              {/* TODO: Replace placeholder URL with the official SkillMeIn About page URL */}
              <a
                href="#about"
                className="footer-text-link"
                data-placeholder="skillmein-about-url"
              >
                About SkillMeIn
              </a>
              {/* TODO: Replace placeholder URL with the official SkillMeIn Recipes page URL */}
              <a
                href="#recipes"
                className="footer-text-link"
                data-placeholder="skillmein-recipes-url"
              >
                Explore SkillMeIn Recipes
              </a>
            </nav>

            <div className="footer-socials" aria-label="Social links">
              <a
                href="https://github.com/MagiJo4"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Visit RecipeBox creator on GitHub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/maireg-shewangizaw-8529b7458"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Visit RecipeBox creator on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {selectedRecipe && (
        <IngredientModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  )
}

export default App
