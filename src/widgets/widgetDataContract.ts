// Widget data contract definitions for native WidgetKit (iOS) and AppWidget (Android) extensions.
// These types define the clean JSON payload that can be serialized from live Zustand store data.

/** Upcoming match widget payload */
export interface NextMatchWidget {
  id: string;
  title: string;
  venue: string;
  kickoffMinutes: number; // minutes until kickoff
  spotCount: number; // current players registered
  maxPlayers: number; // max spots available
  spotStatus: 'Available' | 'Booked' | 'Full';
  userName: string;
}

/** Ticket pass widget payload */
export interface TicketPassWidget {
  id: string;
  matchTitle: string;
  date: string;
  kickoffCountdown: string; // formatted e.g. "01h : 42m : 15s"
  qrCode: string; // encoded ticket ID / hash
  playerName: string;
  bibNumber: number;
  position: string;
  spotStatus: 'Confirmed' | 'Available';
}

/** Standings widget payload */
export interface StandingsWidget {
  id: string;
  leagueTitle: string;
  matchday: string; // e.g. "Matchday 5"
  standings: StandingsEntry[];
  nextMatchday: string; // e.g. "Matchday 6"
}

export interface StandingsEntry {
  pos: number;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number; // goal difference
  pts: number; // points
  isUserTeam: boolean;
}

/** Helper: serialize upcomingMatch from matchStore to NextMatchWidget */
export function serializeNextMatch(widget: NextMatchWidget): NextMatchWidget {
  // In a full impl, map Zustand state -> widget payload
  return widget;
}

/** Helper: serialize myTicket from matchStore to TicketPassWidget */
export function serializeTicketPass(widget: TicketPassWidget): TicketPassWidget {
  return widget;
}

/** Helper: serialize league standings from leaguesStore to StandingsWidget */
export function serializeStandingsWidget(widget: StandingsWidget): StandingsWidget {
  return widget;
}