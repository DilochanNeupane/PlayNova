import heroBg from '../assets/himalayan-mountains.svg';
import nepalFlag from '../assets/nepal-flag.svg';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero__overlay" />
      <div className="hero__flag-wrapper">
        <img
          src={nepalFlag}
          alt="Flag of Nepal"
          className="hero__flag"
        />
      </div>
      <div className="hero__container container">
        <div className="hero__content">
          <span className="hero__label">THE HOME OF FREE ONLINE GAMES</span>
          <h1 id="hero-heading" className="hero__title display-lg">
            Adventure starts here.<br />
            <span className="hero__title-accent">Your next game awaits.</span>
          </h1>
          <p className="hero__description lead">
            Discover your next favourite game. Explore a universe of free online
            adventures from the Himalayas to the world.
          </p>
          <div className="hero__actions">
            <a href="/explore" className="btn btn--primary btn--lg">
              Explore Games
            </a>
            <a href="/explore?category=all" className="btn btn--ghost btn--lg">
              Discover What's New
            </a>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-text">Scroll to explore</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 19V5M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
