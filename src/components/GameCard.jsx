export default function GameCard({ game, variant = 'standard' }) {
  const { id, title, category, rating, reviewCount, playCount, image, accent } = game

  const isFeatured = variant === 'featured'

  return (
    <a
      href={`/game/${title.toLowerCase().replace(/\s+/g, '-')}`}
      className={`game-card game-card--${variant}`}
      aria-label={`Play ${title}, ${category}`}
    >
      <div className="game-card__image-wrapper">
        <img
          className="game-card__image"
          src={image}
          alt={`${title} cover art`}
          loading="lazy"
        />
        <div className="game-card__play-overlay" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </div>
        <span className="game-card__badge" style={{ color: accent }}>
          {category}
        </span>
      </div>

      <div className="game-card__content">
        <h3 className="game-card__title">{title}</h3>
        <div className="game-card__meta">
          <span className="game-card__rating">{rating}</span>
          <span className="game-card__plays">{playCount}</span>
        </div>
      </div>
    </a>
  );
}
