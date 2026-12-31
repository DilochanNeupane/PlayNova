import { Link } from 'react-router-dom';
import { featuredGame, homeStats } from '../data/demoData';
import StatItem from './StatItem';

export default function FeaturedGame() {
  return (
    <section className="featured-game-section" aria-labelledby="featured-heading">
      <div className="container">
        <article className="featured-game">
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
          <div className="featured-game__content">
            <span className="featured-game__badge uppercase-sm">
              Featured
            </span>
            <h2 id="featured-heading" className="featured-game__title display-lg">
              {featuredGame.title}
            </h2>
            <span className="featured-game__category">{featuredGame.category}</span>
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
            <span className="featured-game__demo-note">Demo data</span>
            <Link
              to="/game/cosmic-drift"
              className="btn btn--primary btn--lg featured-game__cta"
            >
              Play Now
            </Link>
          </div>
        </article>
        <div className="featured-game-stats">
          {homeStats.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
