import { create } from 'zustand';

export type Trophy = { id: string; name: string; status: 'Unlocked' | 'InProgress'; progress: number };

const MOCK_TROPHIES: Trophy[] = [
  { id: 't1', name: '1st Place Trophy', status: 'Unlocked', progress: 1 },
  { id: 't2', name: 'Golden Boot', status: 'Unlocked', progress: 1 },
  { id: 't3', name: 'Fairplay Bronze', status: 'Unlocked', progress: 1 },
  { id: 't4', name: 'Assist King', status: 'InProgress', progress: 0.6 },
  { id: 't5', name: 'Streak Master', status: 'InProgress', progress: 0.4 },
  { id: 't6', name: 'Clean Sheet', status: 'InProgress', progress: 0.2 },
];

interface RewardsState {
  xp: number;
  level: number;
  mvps: number;
  trophies: Trophy[];
  submitOrganizerPGF: (score: { home: number; away: number }) => void;
  submitPlayerPGF: () => void;
}

export const useRewardsStore = create<RewardsState>((set) => ({
  xp: 2450,
  level: 14,
  mvps: 3,
  trophies: MOCK_TROPHIES,
  submitOrganizerPGF: () => set((s) => ({ xp: s.xp + 200 })),
  submitPlayerPGF: () => set((s) => ({ xp: s.xp + 120 })),
}));
