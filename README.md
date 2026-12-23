# Heatup App

## Project Overview
Heatup is a mobile application for managing football/soccer matches, teams, leagues, and post-game reports. Built with Expo, React Native, and TypeScript, with Zustand state management and Supabase backend integration.

## Tech Stack
- **Framework:** Expo Router (file-based routing)
- **Language:** TypeScript
- **State Management:** Zustand (`src/store/`):
  - `authStore.ts` — user auth, profile, updateProfile, changePassword
  - `matchStore.ts` — matches, tickets, chat
  - `leaguesStore.ts` — leagues, standings
  - `teamsStore.ts` — teams, squads
  - `rewardsStore.ts` — trophies, rewards
- **UI Components:** `src/components/ui/` — Button, Card, Badge
- **Theme:** `src/theme/tokens.ts` — dark-slate & emerald color tokens
- **Navigation:** Expo Router with `(tabs)` and `(auth)` stacks
- **State Persistence:** Mock data with Supabase hooks as placeholders

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the app:**
   ```bash
   npx expo start
   ```

3. **Optional: Supabase configuration**
   Create a `.env` file in the app root with:
   ```
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
   *Note: The app runs fully in mock mode without Supabase credentials.*

## Screen Map

| Route | Screen |
|-------|--------|
| `/(auth)/login` | Auth login |
| `/(auth)/register` | Auth register |
| `/(tabs)/matches` | Match feed & discovery |
| `/tickets` | My match tickets |
| `/(tabs)/teams` | My teams & squads |
| `/(tabs)/leagues` | Leagues & standings |
| `/rewards` | Trophy cabinet & rewards |
| `/stats` | Player stats & history |
| `/notifications` | Notifications & alerts |
| `/settings` | Settings & account privacy |
| `/settings/change-password` | Change password |
| `/support/contact` | Contact support / report bug |
| `/widgets` | Home-screen widgets gallery |
| `/game/[id]/ticket` | Match ticket |
| `/game/[id]/chat` | Match chat |
| `/game/[id]/pgf-organizer` | Post-game report (organizer) |
| `/game/[id]/pgf-player` | Post-game report (player) |
| `/menu` | Slide-out menu drawer |

## Mock Mode Testing
- All screens operate with mocked data out of the box.
- No Supabase credentials needed for basic functionality.
- Profile, trophies, match data, leagues, and standings all render with mock values.
- Widgets preview gallery (`/widgets`) demonstrates all three widget types with mock data.

## Native Widget Integration (Future)
- `src/widgets/widgetDataContract.ts` defines the JSON payload types (`NextMatchWidget`, `TicketPassWidget`, `StandingsWidget`) that can be serialized from Zustand store state.
- These payloads are designed for native **WidgetKit (iOS)** and **AppWidget (Android)** extensions.
- To integrate: consume the serialized payloads in a native module and register the widget targets in `ios/Runner.xcworkspace` and `android/app/build.gradle`.

## Available Scripts
- `npx tsc --noEmit --skipLibCheck` — Type-check all files (zero errors expected)
- `npx expo start` — Start Expo dev server
- `npm run lint` — Run linter (if configured)