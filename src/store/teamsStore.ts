import { create } from 'zustand';

export type TeamRole = 'Captain' | 'Co-Captain' | 'Member';

export interface PlayerInvite {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  invitedAt: string;
}

export interface Team {
  id: string;
  name: string;
  motto: string;
  format: '5v5' | '7v7' | '8v8' | '11v11';
  skillLevel: 'Casual' | 'Intermediate' | 'Competitive' | 'Elite';
  privacy: 'Public' | 'Private';
  captainId: string;
  memberCount: number;
  maxMembers: number;
  record: { wins: number; draws: number; losses: number };
  winRate: number;
  tier: string;
  crest: string;
  colorPrimary: string;
  colorSecondary: string;
  colorAccent: string;
  createdAt: string;
  invites: PlayerInvite[];
}

export interface TeamsState {
  teams: Team[];
  pendingInvites: string[];
  draft: Partial<Team>;
  selectedTeam: Team | null;
  fetchTeams: () => void;
  addTeam: (team: Omit<Team, 'id' | 'createdAt' | 'invites'>) => void;
  setSelectedTeam: (team: Team | null) => void;
  addInvite: (invite: PlayerInvite) => void;
  removeInvite: (id: string) => void;
  updateDraft: (fields: Partial<Team>) => void;
  clearDraft: () => void;
}

export const useTeamsStore = create<TeamsState>((set) => ({
  teams: [],
  pendingInvites: [],
  draft: {},
  selectedTeam: null,
  fetchTeams: () => {},
  addTeam: (team: Omit<Team, 'id' | 'createdAt' | 'invites'>) => set((s) => ({ teams: [...s.teams, { ...team, id: String(Date.now()), createdAt: new Date().toISOString(), invites: [] }] })),
  setSelectedTeam: (team: Team | null) => set({ selectedTeam: team }),
  addInvite: (invite: PlayerInvite) => set((s: TeamsState) => {
    const exists = s.teams.some((t: Team) => t.invites.some((i: PlayerInvite) => i.email === invite.email));
    if (!exists) {
      return { teams: s.teams.map((t: Team) => t.id === s.teams[0]?.id ? { ...t, invites: [...t.invites, invite] } : t) };
    }
    return s;
  }),
  removeInvite: (id: string) => set((s: TeamsState) => ({
    teams: s.teams.map((t: Team) => ({
      ...t,
      invites: t.invites.filter((i: PlayerInvite) => i.id !== id)
    }))
  })),
  updateDraft: (fields: Partial<Team>) => set((s: TeamsState) => ({ draft: { ...s.draft, ...fields } })),
  clearDraft: () => set({ draft: {} }),
}));