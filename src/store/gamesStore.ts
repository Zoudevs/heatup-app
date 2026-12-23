import { create } from 'zustand';
import { MOCK_GAMES } from '@/src/data/games';

interface GamesState {
  games: typeof MOCK_GAMES;
  createGame: (g: any) => void;
}

export const useGamesStore = create<GamesState>((set) => ({
  games: MOCK_GAMES,
  createGame: (g) => set((s) => ({ games: [g, ...s.games] })),
}));
