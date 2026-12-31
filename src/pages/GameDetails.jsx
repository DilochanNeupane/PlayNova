import { useParams } from 'react-router-dom';
import { trendingGames } from '../data/games';
import GameCard from '../components/GameCard';

export function getGameBySlug(slug) {
  return trendingGames.find(
    (game) =>
      game.title.toLowerCase().replace(/\s+/g, '-') === slug
  );
}

export default function GameDetails() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);

  if (!game) {
    return (
      <section className="game-details" aria-label="Game not found">
        <div className="container">
          <div className="section-header">
            <h1 className="game-details__not-found-title display-lg">
              Game Not Found
            </h1>
            <p className="game-details__not-found-description lead">
              The game you're looking for doesn't exist or has been removed.
            </p>
          </div>
          <a href="/explore" className="btn btn--primary btn--lg">
            Browse All Games
          </a>
        </div>
      </section>
    );
  }

  const { title, category, description, rating, reviewCount, playCount, image, accent } = game;

  const relatedGames = trendingGames.filter(
    (g) => g.category === category && g.title !== title
  );

  return (
    <section className="game-details" aria-labelledby="game-details-heading">
      <div className="container">
        <div className="section-header">
          <span className="game-details__badge uppercase-sm" style={{ color: accent }}>
            {category}
          </span>
          <h1 id="game-details-heading" className="game-details__title display-lg">
            {title}
          </h1>
          <div className="game-details__meta">
            <span className="game-details__rating">
              <span className="game-details__rating-score">{rating}</span>
              <span className="game-details__rating-label">
                • {reviewCount} reviews
              </span>
            </span>
            <span className="game-details__plays">{playCount}</span>
          </div>
        </div>

        <p className="game-details__description lead">{description}</p>

        <div className="game-details__player">
          <div className="game-details__player-placeholder">
            <div className="game-details__player-image">
              <img
                src={image}
                alt={`${title} gameplay preview`}
                loading="lazy"
                width="800"
                height="450"
              />
            </div>
            <div className="game-details__player-overlay">
              <div className="game-details__player-label">
                DEMO PREVIEW — NOT PLAYABLE
              </div>
              <div className="game-details__player-actions">
                <button
                  type="button"
                  className="btn btn--primary btn--lg game-details__play-btn"
                  disabled
                >
                  Play Now (Coming Soon)
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--lg game-details__fullscreen-btn"
                  disabled
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="game-details__fullscreen-icon"
                  >
                    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                    <path d="M21 3h-6a2 2 0 0 0-2 2v3" />
                    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                  </svg>
                  Fullscreen (Coming Soon)
                </button>
              </div>
            </div>
          </div>
          <p className="game-details__player-note">
            This is a demo preview placeholder. Actual gameplay requires
            authorized game files or embeds, which are not part of this frontend-only project.
          </p>
        </div>

        {relatedGames.length > 0 && (
          <div className="game-details__related">
            <h2 className="game-details__related-title">
              More {category} Games
            </h2>
            <div className="game-details__related-grid">
              {relatedGames.map((related) => (
                <GameCard key={related.id} game={related} variant="standard" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
