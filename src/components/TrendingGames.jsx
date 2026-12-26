import { trendingGames } from '../data/games'
import GameCard from './GameCard'

export default function TrendingGames() {
  return (
    <section className="trending-games" aria-labelledby="trending-heading">
      <div className="container">
        <div className="section-header section-header--aligned">
          <div className="section-header__header-text">
            <h2 id="trending-heading" className="trending-games__title">
              Trending Now
            </h2>
            <p className="trending-games__subtitle">
              Discover what players are enjoying.
            </p>
          </div>
          <a href="/explore" className="btn btn--sm trending-games__view-all">
            View All Games
          </a>
        </div>

        <div className="trending-games__grid">
          {trendingGames.map((game, index) => (
            <GameCard
              key={game.id}
              game={game}
              variant={index === 0 ? 'featured' : index === 1 ? 'wide' : 'standard'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
