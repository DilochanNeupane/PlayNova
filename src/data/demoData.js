/* ==========================================================================
   PLAYNOVA — Local Demo Data
   ========================================================================== */

/* Featured game spotlight — demo data only. No backend or gameplay. */

import cosmicDrift from '../assets/cosmic-drift.svg';

export const featuredGame = {
  id: 1,
  title: "Cosmic Drift",
  category: "Racing / Adventure",
  description:
    "Race through neon-lit cosmic highways in this high-octane arcade racer. Drift through asteroid fields, outrun rival pilots, and claim the leaderboard in the ultimate interstellar challenge.",
  rating: 4.8,
  reviewCount: "1.2K",
  badge: "FEATURED",
  playCount: "500K+ plays",
  image: cosmicDrift,
};

export const homeStats = [
  { value: "500+", label: "Free Games" },
  { value: "20+", label: "Categories" },
  { value: "Zero", label: "Downloads" },
];
