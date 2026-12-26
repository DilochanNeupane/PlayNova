/* ==========================================================================
   PLAYNOVA — Game Categories Data
   ========================================================================== */

import {
  Zap,
  Timer,
  Map,
  Puzzle,
  Trophy,
  Gamepad2,
  Shield,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  zap: Zap,
  timer: Timer,
  map: Map,
  puzzle: Puzzle,
  trophy: Trophy,
  gamepad2: Gamepad2,
  shield: Shield,
  users: Users,
};

export const gameCategories = [
  {
    id: 'action',
    name: 'Action',
    description: 'Fast-paced combat and reflex challenges.',
    icon: 'zap',
    accent: '#D62839',
  },
  {
    id: 'racing',
    name: 'Racing',
    description: 'High-speed races across wild tracks.',
    icon: 'timer',
    accent: '#D62839',
  },
  {
    id: 'adventure',
    name: 'Adventure',
    description: 'Epic journeys and daring quests.',
    icon: 'map',
    accent: '#2A9D8F',
  },
  {
    id: 'puzzle',
    name: 'Puzzle',
    description: 'Brain-teasing challenges and logic games.',
    icon: 'puzzle',
    accent: '#F4B942',
  },
  {
    id: 'sports',
    name: 'Sports',
    description: 'Competitive athletic showdowns.',
    icon: 'trophy',
    accent: '#2A9D8F',
  },
  {
    id: 'arcade',
    name: 'Arcade',
    description: 'Classic fast-action coin-op fun.',
    icon: 'gamepad2',
    accent: '#F4B942',
  },
  {
    id: 'strategy',
    name: 'Strategy',
    description: 'Tactical planning and resource mastery.',
    icon: 'shield',
    accent: '#D62839',
  },
  {
    id: 'multiplayer',
    name: 'Multiplayer',
    description: 'Play together with friends online.',
    icon: 'users',
    accent: '#2A9D8F',
  },
];

export function getCategoryIcon(iconName) {
  return ICON_MAP[iconName] || Map;
}
