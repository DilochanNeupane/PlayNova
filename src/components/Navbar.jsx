import { useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Explore', href: '/explore' },
  { name: 'Categories', href: '/explore?category=all' },
  { name: 'Trending', href: '/explore' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('Home');

  const closeMenu = () => setIsOpen(false);
  const selectLink = (name) => {
    setActive(name);
    closeMenu();
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar__container">
        <Link
          to="/"
          className="navbar__logo"
          onClick={closeMenu}
          aria-label="PLAYNOVA home"
        >
          PLAY<span className="navbar__logo-accent">NOVA</span>
        </Link>

        <div className="navbar__center">
          <ul className="navbar__nav">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className={`navbar__nav-link${active === link.name ? ' navbar__nav-link--active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    selectLink(link.name);
                  }}
                >
                  {link.name}
                </Link>
                {active === link.name && (
                  <span className="navbar__nav-indicator" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar__right">
          <button
            type="button"
            className="navbar__search"
            aria-label="Search games"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
          <Link to="/sign-in" className="btn btn--sm btn--ghost">
            Sign In
          </Link>
          <Link to="/play" className="btn btn--sm btn--primary">
            Play Now
          </Link>
        </div>

        <button
          type="button"
          className="navbar__menu-toggle"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`navbar__mobile ${isOpen ? 'navbar__mobile--open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <ul className="navbar__mobile-nav">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <Link
                to={link.href}
                className={`navbar__mobile-link${active === link.name ? ' navbar__mobile-link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  selectLink(link.name);
                }}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="navbar__mobile-actions">
          <Link to="/sign-in" className="btn btn--ghost btn--sm" onClick={closeMenu}>
            Sign In
          </Link>
          <Link to="/play" className="btn btn--primary btn--sm" onClick={closeMenu}>
            Play Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
