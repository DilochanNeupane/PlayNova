import { gameCategories, getCategoryIcon } from '../data/categories';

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
            const Icon = getCategoryIcon(category.icon);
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
                    <Icon
                      className="category-card__icon"
                      size={isFirst ? 40 : 32}
                      strokeWidth={2.5}
                    />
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
