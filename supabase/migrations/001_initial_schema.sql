-- supabase/migrations/001_initial_schema.sql
-- Teammates (Heatup) initial PostgreSQL / Supabase schema

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  username TEXT UNIQUE,
  phone TEXT,
  preferred_position TEXT CHECK (preferred_position IN ('Forward', 'Midfielder', 'Defender', 'Goalkeeper')),
  preferred_foot TEXT CHECK (preferred_foot IN ('Left', 'Right', 'Both')),
  skill_rating NUMERIC(2,1) DEFAULT 3.5,
  fair_play_rating NUMERIC(2,1) DEFAULT 5.0,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  motto TEXT,
  home_ground TEXT,
  play_format TEXT DEFAULT '7v7',
  skill_level TEXT DEFAULT 'Intermediate',
  privacy TEXT CHECK (privacy IN ('Public', 'Private')) DEFAULT 'Public',
  primary_color TEXT DEFAULT '#0B3E25',
  secondary_color TEXT DEFAULT '#C6FF00',
  crest_url TEXT,
  captain_id UUID REFERENCES profiles(id),
  wins INTEGER DEFAULT 0,
  draws INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE team_members (
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('Captain', 'Co-Captain', 'Member')) DEFAULT 'Member',
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (team_id, user_id)
);

CREATE TABLE games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  venue TEXT NOT NULL,
  kickoff_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER DEFAULT 90,
  format TEXT NOT NULL,
  surface TEXT DEFAULT 'Synthetic Turf',
  access_type TEXT CHECK (access_type IN ('Public', 'Private')) DEFAULT 'Public',
  skill_level TEXT DEFAULT 'All Levels',
  price_cents INTEGER DEFAULT 0,
  max_players INTEGER NOT NULL DEFAULT 14,
  waitlist_allowed BOOLEAN DEFAULT TRUE,
  bibs_provided BOOLEAN DEFAULT TRUE,
  referee_included BOOLEAN DEFAULT FALSE,
  auto_balance BOOLEAN DEFAULT TRUE,
  organizer_notes TEXT,
  organizer_id UUID REFERENCES profiles(id),
  status TEXT CHECK (status IN ('Upcoming', 'Completed', 'Cancelled')) DEFAULT 'Upcoming',
  home_score INTEGER,
  away_score INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE game_participants (
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  team_side TEXT CHECK (team_side IN ('Home', 'Away', 'Unassigned')) DEFAULT 'Unassigned',
  status TEXT CHECK (status IN ('Confirmed', 'Waitlist', 'Cancelled', 'CheckedIn')) DEFAULT 'Confirmed',
  ticket_code TEXT UNIQUE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (game_id, user_id)
);

CREATE TABLE match_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  body TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE pgf_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES profiles(id),
  intensity_rating NUMERIC(2,1),
  pitch_rating NUMERIC(2,1),
  fair_play_rating NUMERIC(2,1),
  mvp_vote_user_id UUID REFERENCES profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE leagues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  region TEXT,
  format TEXT DEFAULT '7v7',
  season TEXT,
  status TEXT DEFAULT 'Registering',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE league_standings (
  league_id UUID REFERENCES leagues(id) ON DELETE CASCADE,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  played INTEGER DEFAULT 0,
  won INTEGER DEFAULT 0,
  drawn INTEGER DEFAULT 0,
  lost INTEGER DEFAULT 0,
  goal_diff INTEGER DEFAULT 0,
  points INTEGER DEFAULT 0,
  PRIMARY KEY (league_id, team_id)
);
