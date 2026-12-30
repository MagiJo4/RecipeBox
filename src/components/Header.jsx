function Header({ theme = 'light', onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <header className="site-header">
      <div className="container header-inner">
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

        <div className="header-actions">
          <nav className="header-nav" aria-label="Page sections">
            <a href="#recipes">Recipes</a>
            <a href="#about">About</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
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
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
