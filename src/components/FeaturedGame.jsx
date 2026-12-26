import { featuredGame, homeStats } from '../data/demoData';

export default function FeaturedGame() {
  return (
    <section className="featured-game-section" aria-labelledby="featured-heading">
      <div className="container">
        <article className="featured-game split split--reverse">
          <div className="split__content">
            <span className="featured-game__badge uppercase-sm">
              Featured
            </span>
            <h2 id="featured-heading" className="featured-game__title display-md">
              {featuredGame.title}
            </h2>
            <p className="featured-game__description lead">
              {featuredGame.description}
            </p>
            <div className="featured-game__meta">
              <span className="featured-game__rating">
                <span className="featured-game__rating-score">{featuredGame.rating}</span>
                <span className="featured-game__rating-label">
                  • {featuredGame.reviewCount} reviews
                </span>
              </span>
              <span className="featured-game__plays">
                {featuredGame.playCount}
              </span>
            </div>
            <a href="/game/cosmic-drift" className="btn btn--primary btn--lg featured-game__cta">
              Play Now
            </a>
          </div>
          <div className="split__media">
            <div className="featured-game__image-wrapper">
              <img
                className="featured-game__image"
                src={featuredGame.image}
                alt={`${featuredGame.title} game artwork`}
                loading="lazy"
              />
              <span className="featured-game__badge-positioned uppercase-sm">
                Featured
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
