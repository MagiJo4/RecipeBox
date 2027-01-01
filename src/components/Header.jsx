import { useRef } from 'react'

function Header({
  theme = 'light',
  onToggleTheme,
  searchQuery = '',
  onSearchChange,
  onSearchSubmit,
}) {
  const isDark = theme === 'dark'
  const searchInputRef = useRef(null)

  function handleFormSubmit(event) {
    event.preventDefault()
    if (!searchQuery.trim()) {
      searchInputRef.current?.focus()
    } else if (onSearchSubmit) {
      onSearchSubmit()
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="header-left">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M6 15h20c0 6-4.2 10.5-10 10.5S6 21 6 15Z"
                  fill="currentColor"
                />
                <path
                  d="M9.5 11.5c1.6-1.4 3.9-2.2 6.5-2.2s4.9.8 6.5 2.2"
                  stroke="#C79A45"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="7.5" r="1.7" fill="#C79A45" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">RecipeBox</span>
              <span className="brand-tagline">
                A taste of home, and a little beyond.
              </span>
            </span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#top">Home</a>
            <a href="#about">About</a>
          </nav>
        </div>

        <div className="header-right">
          <form
            className="header-search-form"
            role="search"
            onSubmit={handleFormSubmit}
          >
            <div className="header-search-input-wrap">
              <input
                ref={searchInputRef}
                type="search"
                className="header-search-input"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search recipes..."
                aria-label="Search recipes by name"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  data-tooltip="Clear search"
                >
                  ×
                </button>
              )}
            </div>
            <button
              type="submit"
              className="header-search-icon-btn"
              aria-label="Search recipes"
              data-tooltip="Search recipes"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m16.5 16.5 4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            data-tooltip="Switch theme"
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              {isDark ? (
                <svg viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="4.25"
                    stroke="currentColor"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M12 2.75v2.1M12 19.15v2.1M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M2.75 12h2.1M19.15 12h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.2 14.3A8.5 8.5 0 0 1 9.7 3.8a8.5 8.5 0 1 0 10.5 10.5Z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span className="theme-toggle-label">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
