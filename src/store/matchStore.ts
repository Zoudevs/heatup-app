import { create } from 'zustand';

export type Participant = { id: string; name: string; position: string; skill: number; side: 'Home' | 'Away' | 'Unassigned'; checkedIn: boolean; ticket: string };

const MOCK_PARTICIPANTS: Participant[] = [
  { id: 'p1', name: 'Alex', position: 'Forward', skill: 4.0, side: 'Home', checkedIn: true, ticket: '#TH-88421-X' },
  { id: 'p2', name: 'Sam', position: 'Midfielder', skill: 3.5, side: 'Away', checkedIn: false, ticket: '#TH-88422-Y' },
  { id: 'p3', name: 'Jordan', position: 'Defender', skill: 3.8, side: 'Home', checkedIn: true, ticket: '#TH-88423-Z' },
  { id: 'p4', name: 'Taylor', position: 'Goalkeeper', skill: 4.2, side: 'Away', checkedIn: false, ticket: '#TH-88424-W' },
  { id: 'p5', name: 'Morgan', position: 'Midfielder', skill: 3.2, side: 'Unassigned', checkedIn: false, ticket: '#TH-88425-V' },
];

export type ChatMsg = { id: string; sender: string; side: 'Home' | 'Away' | 'System'; body: string; time: string };

const MOCK_CHAT: ChatMsg[] = [
  { id: 'm1', sender: 'Organizer', side: 'System', body: 'Pitch 4 • Arrive 15 min early. Bibs provided (Green vs White).', time: '18:30' },
  { id: 'm2', sender: 'Alex', side: 'Home', body: 'On my way!', time: '18:45' },
];

interface MatchState {
  participants: Participant[];
  messages: ChatMsg[];
  upcomingMatch: { title: string; venue: string; maxPlayers: number; spotCount: number; spotStatus: string } | null;
  myTicket: { matchTitle: string; date: string; kickoff: string; playerName: string } | null;
  balance: () => void;
  toggleCheckIn: (id: string) => void;
  sendMessage: (body: string) => void;
}

export const useMatchStore = create<MatchState>((set, get) => ({
  participants: MOCK_PARTICIPANTS,
  messages: MOCK_CHAT,
  upcomingMatch: null,
  myTicket: null,
  balance: () => {
    const players = [...get().participants].sort((a, b) => b.skill - a.skill);
    const home: Participant[] = [], away: Participant[] = [];
    players.forEach((p, i) => {
      if (i % 2 === 0) home.push({ ...p, side: 'Home' }); else away.push({ ...p, side: 'Away' });
    });
    set({ participants: [...home, ...away] });
  },
  toggleCheckIn: (id) => set((s) => ({ participants: s.participants.map((p) => p.id === id ? { ...p, checkedIn: !p.checkedIn } : p) })),
  sendMessage: (body) => set((s) => ({ messages: [...s.messages, { id: String(Date.now()), sender: 'You', side: 'Home', body, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] })),
}));
