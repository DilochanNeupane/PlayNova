import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedGame from './components/FeaturedGame';
import TrendingGames from './components/TrendingGames';
import GameCategories from './components/GameCategories';
import Footer from './components/Footer';
import Explore from './pages/Explore';
import GameDetails from './pages/GameDetails';

function HomeLayout() {
  return (
    <>
      <Hero />
      <FeaturedGame />
      <TrendingGames />
      <GameCategories />
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeLayout />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/game/:slug" element={<GameDetails />} />
      </Routes>
      <Footer />
    </>
  );
}
