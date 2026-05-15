# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

```bash
npm install            # install dependencies
npm start              # start dev server (Expo)
npm run web            # start web-only dev server
npm run lint           # run ESLint
npx tsc --noEmit       # type-check without emitting
```

## Architecture

This is an Expo SDK 55 + React Native 0.83 + Expo Router app — a premium ski/snowboard community MVP called **Snow Social**.

### Routing (expo-router, file-system based)

- Root layout: `src/app/_layout.tsx` — wraps `ThemeProvider`, `AppStoreProvider`, splash overlay, and `AppTabs`
- 5 main tabs: Home (`/`), Discover (`/discover`), Create (`/create`), Messages (`/messages`), Profile (`/profile`)
- Secondary routes: `/resort-detail`, `/shop`, `/settings`, `/my-posts`, `/ledgers`, `/post/[id]`, `/chat/[id]`, `/gear/[id]`, `/topic/[name]`, `/search`, `/user/[id]`, `/notifications`
- Tab implementations: `src/components/app-tabs.tsx` (native, via `expo-router/unstable-native-tabs`), `app-tabs.web.tsx` (web, via `expo-router/ui` Tabs)
- Path aliases: `@/*` → `./src/*`, `@/assets/*` → `./assets/*`
- `typedRoutes` and `reactCompiler` experiments enabled in `app.json`

### Data Layer (two parallel systems)

1. **Community/lifestyle content** — `src/data/product-design.ts`
   - Static seed data: `feedPosts`, `resorts`, `gear`, `topics`, `notifications`, `conversations`
   - Each item has an `id` field used for route params (e.g., `/post/[id]`, `/gear/[id]`)
   - Consumed by the home feed, discover, shop, messages, and all new detail subpages

2. **Legacy collaboration system** — `src/data/app-store.tsx` + `src/data/seed.ts` + `src/types/domain.ts`
   - React Context + `useState` in-memory store for carpool/lodging posts, AA ledgers, expenses, settlements
   - `useAppStore()` hook exposes read queries (`profileById`, `membersForPost`, `expensesForLedger`, etc.) and write methods (`createPost`, `addExpense`, `toggleSettlement`, etc.)
   - Seed data: 4 profiles (current user `u-tai`), 3 posts, 2 ledgers, expenses, settlements
   - Used by: `create.tsx` (publish), `my-posts.tsx`, `ledgers.tsx`

### UI System

- Core component library: `src/components/mvp-ui.tsx`
  - Exports: `Screen`, `Header`, `Card`, `MediaCard`, `HeroCard`, `Pill`, `Button`, `Field`, `ChipRow`, `Stat`, `ListItem`, `QuickLink`, `EmptyState`, `SearchBar`, `SectionTitle`
  - Also exports design tokens: `palette` (colors), `textStyles` (typography), `images` (Unsplash URLs)
- Theme constants: `src/constants/theme.ts` — `Colors` (light/dark), `BottomTabInset` (platform-specific), `MaxContentWidth` (920px)
- Global styles: `src/global.css` — Inter font family, scrollbar styling
- Colors: primary `#0058bc`, coral `#db3237`, mint `#00837c`, dark bg `#0b1118`

### Supabase

- Client: `src/lib/supabase.ts` — initialized from `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY` env vars
- `hasSupabaseConfig` boolean controls demo mode (runs without backend if env vars are missing)
- SQL schema: `supabase/schema.sql` — 10 tables, RLS policies, realtime publications
- Auth: Apple/Google OAuth wired in `profile.tsx`; CRUD not yet connected to Supabase (still in-memory)

### Navigation Patterns

- Use `<Link href={...} asChild>` wrapping a `<Pressable>` for tappable cards/items — see any page for examples
- Route params via `useLocalSearchParams<{ id: string }>()` in dynamic `[id].tsx` pages
- Native tabs use `NativeTabs.Trigger` with tab bar icons from `assets/images/tabIcons/`

## Constraints

- Never delete files in batch (`rm -rf`, `del /s`). Delete one file at a time.
- Use `npm` only (not yarn/pnpm/bun).
- Keep UTF-8 encoding for all files, especially Chinese text.
- Don't edit `.expo`, `node_modules`, or `dist` directories.
- Detailed product specs are in `agent.md`.
