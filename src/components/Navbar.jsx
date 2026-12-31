import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';

const MotionLink = motion.create(Link);

const EASE = [0.22, 1, 0.36, 1];
const DESKTOP_QUERY = '(min-width: 1100px)';

const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Explore', to: '/explore' },
  { name: 'Categories', to: '/explore?category=all' },
  { name: 'Trending', to: '/explore?sort=rating-desc' },
];

function isLinkActive(link, pathname, searchParams) {
  if (link.to === '/') return pathname === '/';
  if (pathname !== '/explore') return false;

  const category = searchParams.get('category');
  const sort = searchParams.get('sort');

  if (link.name === 'Trending') return sort === 'rating-desc';
  if (link.name === 'Categories') {
    return category === 'all' && sort !== 'rating-desc';
  }
  return category !== 'all' && sort !== 'rating-desc';
}

const menuVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.04 } },
};

const menuItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const routeKey = `${location.pathname}${location.search}`;
  const [menu, setMenu] = useState({ open: false, routeKey });
  const isOpen = menu.open && menu.routeKey === routeKey;
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const searchBoxRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchButtonRef = useRef(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  const searchParams = new URLSearchParams(location.search);
  const activeLink = NAV_LINKS.find((link) =>
    isLinkActive(link, location.pathname, searchParams)
  )?.name;

  // Start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Close the mobile menu if the window grows to the desktop layout.
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => {
      if (event.matches) setMenu((prev) => ({ ...prev, open: false }));
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Focus the search field when it opens.
  useEffect(() => {
    if (!isSearchOpen) return undefined;
    const timer = window.setTimeout(() => searchInputRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [isSearchOpen]);

  // Close search on outside click or Escape.
  useEffect(() => {
    if (!isSearchOpen) return undefined;

    const handlePointerDown = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
        setSearchQuery('');
        searchButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSearchOpen]);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenu((prev) => ({ ...prev, open: false }));
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const hoverLink = prefersReducedMotion ? undefined : { y: -1 };
  const tapNav = prefersReducedMotion ? undefined : { scale: 0.97 };
  const hoverButton = prefersReducedMotion ? undefined : { y: -2 };
  const tapButton = prefersReducedMotion ? undefined : { y: 0, scale: 0.97 };

  const closeMenu = () => setMenu((prev) => ({ ...prev, open: false }));

  const toggleMenu = () => {
    setMenu({ open: !isOpen, routeKey });
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      setSearchQuery('');
    } else {
      setIsSearchOpen(true);
      setMenu((prev) => ({ ...prev, open: false }));
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/explore?search=${encodeURIComponent(query)}` : '/explore');
    setIsSearchOpen(false);
    setSearchQuery('');
    setMenu((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <div className="navbar__spacer" aria-hidden="true" />
      <motion.nav
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
      aria-label="Main navigation"
      initial={prefersReducedMotion ? false : { y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="navbar__container">
        <MotionLink
          to="/"
          className="navbar__logo"
          onClick={closeMenu}
          aria-label="PLAYNOVA home"
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          PLAY<span className="navbar__logo-accent">NOVA</span>
        </MotionLink>

        <div className="navbar__center">
          <ul className="navbar__nav">
            {NAV_LINKS.map((link) => {
              const active = activeLink === link.name;
              return (
                <li key={link.name}>
                  <MotionLink
                    to={link.to}
                    className={`navbar__nav-link${active ? ' navbar__nav-link--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    whileHover={hoverLink}
                    whileTap={tapNav}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        className="navbar__nav-indicator"
                        layoutId="navbar-active-indicator"
                        transition={{ duration: 0.3, ease: EASE }}
                        aria-hidden="true"
                      />
                    )}
                  </MotionLink>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="navbar__right">
          <div className="navbar__search-box" ref={searchBoxRef}>
            <motion.button
              ref={searchButtonRef}
              type="button"
              className={`navbar__search${isSearchOpen ? ' navbar__search--open' : ''}`}
              aria-label={isSearchOpen ? 'Close search' : 'Search games'}
              aria-expanded={isSearchOpen}
              aria-controls="navbar-search-form"
              onClick={toggleSearch}
              whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              {isSearchOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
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
              )}
            </motion.button>

            <AnimatePresence>
              {isSearchOpen && (
                <motion.form
                  id="navbar-search-form"
                  className="navbar__search-form"
                  role="search"
                  onSubmit={handleSearchSubmit}
                  initial={prefersReducedMotion ? false : { width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <input
                    ref={searchInputRef}
                    type="search"
                    className="navbar__search-input"
                    placeholder="Search games…"
                    aria-label="Search games"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    autoComplete="off"
                  />
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <MotionLink
            to="/sign-in"
            className="btn btn--sm btn--ghost navbar__action"
            onClick={closeMenu}
            whileHover={hoverButton}
            whileTap={tapButton}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            Sign In
          </MotionLink>
          <MotionLink
            to="/play"
            className="btn btn--sm btn--primary navbar__action"
            onClick={closeMenu}
            whileHover={hoverButton}
            whileTap={tapButton}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            Play Now
          </MotionLink>

          <motion.button
            type="button"
            className="navbar__menu-toggle"
            aria-expanded={isOpen}
            aria-controls="navbar-mobile-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMenu}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.svg
                key={isOpen ? 'close' : 'open'}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 45, opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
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
              </motion.svg>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="navbar-mobile-menu"
            className="navbar__mobile"
            role="navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.28, ease: EASE }}
          >
            <motion.div
              className="navbar__mobile-inner"
              variants={menuVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
            >
              <ul className="navbar__mobile-nav">
                {NAV_LINKS.map((link) => {
                  const active = activeLink === link.name;
                  return (
                    <motion.li key={link.name} variants={menuItemVariants}>
                      <MotionLink
                        to={link.to}
                        className={`navbar__mobile-link${active ? ' navbar__mobile-link--active' : ''}`}
                        aria-current={active ? 'page' : undefined}
                        onClick={closeMenu}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                      >
                        {link.name}
                      </MotionLink>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                className="navbar__mobile-actions"
                variants={menuItemVariants}
              >
                <MotionLink
                  to="/sign-in"
                  className="btn btn--ghost btn--sm"
                  onClick={closeMenu}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  Sign In
                </MotionLink>
                <MotionLink
                  to="/play"
                  className="btn btn--primary btn--sm"
                  onClick={closeMenu}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  Play Now
                </MotionLink>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.nav>
    </>
  );
}
