import { gameCategories } from '../data/categories';

export default function GameCategories() {
  return (
    <section className="game-categories" aria-labelledby="categories-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="categories-heading" className="game-categories__title">
            Game Categories
          </h2>
          <p className="game-categories__subtitle">
            Explore games by genre.
          </p>
        </div>

        <div className="game-categories__grid">
          {gameCategories.map((category, index) => {
            const isFirst = index === 0;
            return (
              <a
                key={category.id}
                href={`/explore?category=${category.id}`}
                className={`category-card${isFirst ? ' category-card--featured' : ''}`}
                aria-label={`Explore ${category.name} games`}
              >
                <div className="category-card__media">
                  <div className="category-card__icon-wrapper">
                    <svg
                      className="category-card__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={isFirst ? 3 : 2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {getCategoryIcon(category.icon)}
                    </svg>
                  </div>
                </div>
                <div className="category-card__content">
                  <span className="category-card__accent-dot" />
                  <h3 className="category-card__title">{category.name}</h3>
                  <p className="category-card__description">
                    {category.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function getCategoryIcon(iconName) {
  const icons = {
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/><path d="M18 8h10"/><path d="M2 16h10"/>',
    timer: '<path d="M12 2v20"/><path d="M5 12h14"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M5 12h2"/><path d="M17 12h2"/>',
    map: '<polygon points="1 6 1 22 8 10 12 2 15 10 21 22 21 6"/><path d="M3 6h18"/><path d="M12 2v18"/>',
    puzzle: '<path d="M12 2C7.58 2 4 5.58 4 10c0 2.36 1.01 4.36 2.5 5.88L4 16l3 3 2-2 1 1 3-3-2.12-2.12C11.36 15.01 13.36 16 16 16c4.42 0 8-3.58 8-8s-3.58-8-8-8z"/><path d="M12 10h2v2h-2z"/><path d="M8 10h2v2H8z"/><path d="M10 8h2v2h-2z"/><path d="M14 14h2v2h-2z"/><path d="M6 14h2v2H6z"/><path d="M10 14h2v2h-2z"/>',
    trophy: '<path d="M14 3v4h3v4h-1v6H6v-6H3V8h3V3z"/><path d="M12 12l-2-2"/><path d="M12 12l2-2"/><path d="M12 12v2"/><path d="M12 12h2"/><path d="M8 12h2"/><path d="M8 12v2"/>',
    gamepad2: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M9 12l2 2 4-4"/><rect x="7" y="13" width="1" height="8" rx="2"/><rect x="16" y="13" width="1" height="8" rx="2"/><circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 7v4"/><path d="M9 10h2"/><path d="M12 15h2"/><path d="M9 15h2"/><path d="M12 12v2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M11 21h10a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2"/><path d="M16 21v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"/>',
  };
  return icons[iconName] || icons.map;
}