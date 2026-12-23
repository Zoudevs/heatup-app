import { create } from 'zustand';

export interface LeagueFixture {
  id: string;
  opponent: string;
  date: string;
  time: string;
  venue: string;
  status: 'Upcoming' | 'Live' | 'Completed';
}

export interface LeagueStanding {
  pos: number;
  teamId: string;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number; // goal difference
  pts: number;
}

export interface League {
  id: string;
  name: string;
  sport: 'Football';
  format: '5v5' | '7v7' | '8v8' | '11v11';
  season: string;
  maxTeams: number;
  teamsRegistered: number;
  prizePool: string;
  status: 'Registration' | 'Active' | 'Completed';
  fixtures: LeagueFixture[];
  standings: LeagueStanding[];
}

export interface LeaguesState {
  leagues: League[];
  myLeagues: League[];
  selectedLeague: League | null;
  fetchLeagues: () => void;
  selectLeague: (league: League) => void;
  createLeague: (league: Omit<League, 'id' | 'fixtures' | 'standings'>) => void;
}

export const useLeaguesStore = create<LeaguesState>((set) => ({
  leagues: [],
  myLeagues: [],
  selectedLeague: null,
  fetchLeagues: () => {},
  selectLeague: (league) => set({ selectedLeague: league }),
  createLeague: (league) =>
    set((s) => ({
      leagues: [...s.leagues, { ...league, id: String(Date.now()), fixtures: [], standings: [] }],
      myLeagues: [...s.myLeagues, { ...league, id: String(Date.now()), fixtures: [], standings: [] }],
    })),
}));
