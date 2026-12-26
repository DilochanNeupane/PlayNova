import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trendingGames } from '../data/games';
import { gameCategories } from '../data/categories';
import GameCard from '../components/GameCard';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'title-asc', label: 'Title A–Z' },
  { value: 'title-desc', label: 'Title Z–A' },
  { value: 'rating-desc', label: 'Rating High–Low' },
];

export default function Explore() {
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || ''
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');

  const filteredAndSortedGames = useMemo(() => {
    let result = trendingGames;

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter((game) =>
        game.title.toLowerCase().includes(query)
      );
    }

    if (selectedCategory && selectedCategory !== 'all') {
      const category = gameCategories.find((c) => c.id === selectedCategory);
      if (category) {
        result = result.filter((game) => game.category === category.name);
      }
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'rating-desc':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    (selectedCategory && selectedCategory !== 'all');

  const selectedCategoryObj =
    selectedCategory && selectedCategory !== 'all'
      ? gameCategories.find((c) => c.id === selectedCategory)
      : null;

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
  };

  const categoryName = selectedCategoryObj
    ? selectedCategoryObj.name
    : 'All';

  return (
    <section className="explore-page" aria-labelledby="explore-heading">
      <div className="container">
        <div className="section-header section-header--aligned">
          <div>
            <h1 id="explore-heading" className="explore-page__title">
              Explore Games
            </h1>
            <p className="explore-page__subtitle">
              {filteredAndSortedGames.length} game{
                filteredAndSortedGames.length !== 1 ? 's' : ''
              } available.
            </p>
          </div>
        </div>

        <div className="explore-filters">
          <div className="explore-filters__search">
            <span className="explore-filters__search-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              type="text"
              className="explore-filters__search-input"
              placeholder="Search games by title…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="explore-filters__selects">
            <select
              className="explore-filters__select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {gameCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <select
              className="explore-filters__select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort games"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn--sm explore-filters__clear"
              onClick={clearFilters}
            >
              Clear all filters
            </button>
          )}
        </div>

        <>
          <div className="explore-page__grid">
            {filteredAndSortedGames.map((game, index) => (
              <GameCard
                key={game.id}
                game={game}
                variant={index === 0 ? 'featured' : 'standard'}
              />
            ))}
          </div>

          {filteredAndSortedGames.length === 0 && (
            <div className="explore-page__empty">
              <div className="explore-page__empty-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="15" y1="12" x2="9" y2="12" />
                </svg>
              </div>
              <h2 className="explore-page__empty-title">
                No games found
              </h2>
              <p className="explore-page__empty-description">
                Try adjusting your search, category, or sorting filters.
              </p>
              <button type="button" className="btn btn--primary" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          )}
        </>
      </div>
    </section>
  );
}
