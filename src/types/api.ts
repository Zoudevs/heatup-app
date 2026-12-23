// src/types/api.ts
// Shared TypeScript interfaces matching the Supabase schema

export type Position = 'Forward' | 'Midfielder' | 'Defender' | 'Goalkeeper';
export type GameStatus = 'Upcoming' | 'Completed' | 'Cancelled';
export type ParticipantStatus = 'Confirmed' | 'Waitlist' | 'Cancelled' | 'CheckedIn';

export interface Profile {
  id: string;
  full_name: string;
  username?: string;
  preferred_position?: Position;
  skill_rating: number;
  fair_play_rating: number;
  xp: number;
  level: number;
  avatar_url?: string;
}

export interface Game {
  id: string;
  title: string;
  venue: string;
  kickoff_at: string;
  format: string;
  surface: string;
  max_players: number;
  price_cents: number;
  status: GameStatus;
  organizer_id: string;
}

export interface Team {
  id: string;
  name: string;
  play_format: string;
  wins: number;
  draws: number;
  losses: number;
  crest_url?: string;
}
