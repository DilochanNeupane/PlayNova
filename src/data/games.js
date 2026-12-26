/* ==========================================================================
   PLAYNOVA — Trending Games Demo Data
   ========================================================================== */

/* Local demo data only. No backend or actual gameplay functionality. */

import neonRacer from '../assets/games/neon-racer.svg'
import shadowQuest from '../assets/games/shadow-quest.svg'
import pixelKingdom from '../assets/games/pixel-kingdom.svg'
import skybound from '../assets/games/skybound.svg'
import cyberClash from '../assets/games/cyber-clash.svg'
import mysticTiles from '../assets/games/mystic-tiles.svg'

export const trendingGames = [
  {
    id: 1,
    title: 'Neon Racer',
    category: 'Racing',
    rating: 4.6,
    reviewCount: '12.5K',
    playCount: '120K+ plays',
    image: neonRacer,
    accent: '#D62839',
  },
  {
    id: 2,
    title: 'Shadow Quest',
    category: 'Adventure',
    rating: 4.4,
    reviewCount: '8.1K',
    playCount: '89K+ plays',
    image: shadowQuest,
    accent: '#2A9D8F',
  },
  {
    id: 3,
    title: 'Pixel Kingdom',
    category: 'Strategy',
    rating: 4.7,
    reviewCount: '21.3K',
    playCount: '210K+ plays',
    image: pixelKingdom,
    accent: '#F4B942',
  },
  {
    id: 4,
    title: 'Skybound',
    category: 'Arcade',
    rating: 4.5,
    reviewCount: '15.9K',
    playCount: '156K+ plays',
    image: skybound,
    accent: '#2A9D8F',
  },
  {
    id: 5,
    title: 'Cyber Clash',
    category: 'Action',
    rating: 4.8,
    reviewCount: '34.2K',
    playCount: '340K+ plays',
    image: cyberClash,
    accent: '#D62839',
  },
  {
    id: 6,
    title: 'Mystic Tiles',
    category: 'Puzzle',
    rating: 4.3,
    reviewCount: '6.7K',
    playCount: '67K+ plays',
    image: mysticTiles,
    accent: '#F4B942',
  },
]
