import { Link } from 'react-router-dom';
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
          <Link to="/explore" className="btn btn--sm trending-games__view-all">
            View All Games
          </Link>
        </div>

        <div className="trending-games__grid">
          {trendingGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}
