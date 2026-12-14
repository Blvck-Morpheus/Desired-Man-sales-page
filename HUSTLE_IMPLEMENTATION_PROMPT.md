# HUSTLE MVP — IDE Implementation Prompt

> Paste this entire document into your IDE's agent (Cursor, Windsurf, etc.) as the first message. It is engineered to eliminate hallucination, enforce architecture decisions, and guide implementation phase-by-phase.

---

You are a senior full-stack engineer implementing HUSTLE, a competitive challenge Arena mobile-first PWA. A complete design specification exists at `HUSTLE_MVP_Design_Spec.md` in the project root. You will read it before writing any code.

## CRITICAL RULES — READ BEFORE DOING ANYTHING

### Rule 1: Read the spec first
Before writing a single line of code, read `HUSTLE_MVP_Design_Spec.md` in full. Do not summarize it back to me — I wrote it. If any instruction I give contradicts the spec, the spec wins unless I explicitly say otherwise.

### Rule 2: Never assume — always verify
- Do NOT assume a library is available. Check `package.json` before importing.
- Do NOT assume a file exists. Check before reading.
- Do NOT assume a directory structure. Run `ls` first.
- Do NOT guess at API signatures. Read the actual source or docs.
- Do NOT invent configuration files. If a config is needed, ask me.
- If you are unsure about ANYTHING, stop and ask. Do not fill gaps with assumptions.

### Rule 3: One phase at a time
Implementation is divided into 8 phases below. You will work on ONE phase at a time. Do not jump ahead. Do not implement Phase 3 while Phase 1 is incomplete. At the end of each phase, you will:
1. Run the verification commands listed for that phase
2. Report what was built
3. Wait for my confirmation before starting the next phase

### Rule 4: No hallucinated dependencies
- Only use libraries that are explicitly listed in this prompt or already in `package.json`.
- If you believe a new dependency is necessary, STOP and ask me. State the library name, version, and why it's needed.
- Never install a dependency without my explicit approval.
- Prefer stable, well-established libraries. Avoid packages published less than 7 days ago.

### Rule 5: Server-authoritative by default
HUSTLE involves real money. The server is always authoritative for:
- Arena state and timing
- Question delivery and scoring
- Leaderboard ranking
- Payout calculation
- Wallet balances

The client NEVER decides these things. The client displays server results. If you find yourself writing client-side logic that determines a winner, calculates a score, or authorizes a payout, STOP. That logic belongs on the server.

### Rule 6: Match the spec exactly
- Coin ratio is ₦1 = 10 coins. Entry is 1,000 coins. Do not change these.
- Arena cycle is 10 minutes (3 reg / 0:30 lock / 5 play / 1 results / 0:30 buffer). Do not change this.
- Gameplay is 25 questions × 12s, synchronized. Do not change this.
- Scoring formula: `100 × (1 - 0.75 × (response_time / 12))`, wrong = 0. Do not change this.
- Payout is tiered decay, top 25%, 100% to pot, no platform cut. Do not change this.
- Visual language is dark (#0A0E0A base, vivid green accent). Do not change this.
- If you think something should be different, ask me. Do not silently deviate.

### Rule 7: Code conventions
- Follow existing patterns in the codebase. If no patterns exist yet, use the conventions below.
- TypeScript everywhere. No plain JavaScript files.
- No `any` types. Define proper interfaces/types.
- No unused imports. Clean them up.
- No `console.log` in committed code. Use a proper logger.
- Error handling at boundaries, not on every line. Match existing style.
- Do NOT add comments unless the logic is genuinely non-obvious. The spec documents the "why."
- Do NOT remove existing comments.
- Write compact code. Collapse duplicate branches. Share abstractions.
- File naming: `kebab-case` for files, `PascalCase` for components/types, `camelCase` for functions/variables.

### Rule 8: Mobile-first, always
- Design for 375–414px viewport width.
- No desktop layouts. No responsive breakpoints above 414px.
- Touch targets minimum 44×44px.
- Bottom navigation fixed, thumb-reachable.
- No hover states. Everything is tap.
- Respect safe areas (notch, home indicator) via `env(safe-area-inset-*)`.
- PWA-capable: manifest.json, service worker, installable.

### Rule 9: Don't over-engineer
- MVP means MVP. Do not build features listed in "What We Don't Build" (Section 17 of the spec).
- Do not add caching layers unless needed for performance.
- Do not add abstraction layers unless there's a concrete second use case.
- Do not add configuration for things that are hardcoded in the spec.
- Do not build admin dashboard until Phase 8. User app first.

### Rule 10: Report clearly
At the end of every phase, report in this format:
```
## Phase X Complete

### What was built
- [file]: [what it does]

### Verification
- [command]: [result]

### Deviations from spec
- [none, or list with reason]

### Next phase
- [what Phase X+1 will cover]

Awaiting confirmation to proceed.
```

---

## TECH STACK (locked)

```
Frontend:    React 18 + TypeScript + Vite
Styling:     Tailwind CSS (mobile-first, dark theme)
State:       Zustand (lightweight, no boilerplate)
Realtime:    Socket.io-client
HTTP:        Axios (with interceptors for auth)
Routing:     React Router v6
PWA:         vite-plugin-pwa

Backend:     Node.js 20+ + TypeScript + Fastify
Realtime:    Socket.io (server)
Database:    PostgreSQL 16
ORM:         Prisma (type-safe, migrations)
Cache:       Redis (live game state, sessions, pub/sub)
Auth:        JWT + OTP (phone) + Google OAuth
Payments:    Paystack (Nigeria) — integration in Phase 6
Validation:  Zod (shared schemas between frontend and backend)

Testing:     Vitest (unit + integration)
```

Do not substitute any of these without my explicit approval.

---

## PROJECT STRUCTURE

Use a monorepo structure:

```
hustle/
├── apps/
│   ├── web/                    # React PWA frontend
│   │   ├── src/
│   │   │   ├── components/     # Reusable UI components
│   │   │   ├── screens/        # Full-screen pages (Arena, Dashboard, Pot, Settings)
│   │   │   ├── hooks/          # Custom React hooks
│   │   │   ├── stores/        # Zustand stores
│   │   │   ├── services/       # API client, socket client
│   │   │   ├── types/          # Shared types (import from packages/shared)
│   │   │   ├── utils/          # Helpers
│   │   │   └── App.tsx
│   │   ├── public/             # PWA manifest, icons
│   │   └── vite.config.ts
│   └── server/                 # Fastify backend
│       ├── src/
│       │   ├── routes/         # REST endpoints
│       │   ├── services/       # Business logic
│       │   ├── arena/          # Arena engine (state machine)
│       │   ├── challenges/     # Challenge engine + generators
│       │   ├── scoring/        # Scoring logic
│       │   ├── leaderboard/    # Rating system
│       │   ├── auth/           # Auth flows
│       │   ├── wallet/         # Coin/wallet logic
│       │   ├── middleware/     # Auth, rate limiting, validation
│       │   ├── sockets/        # Socket.io handlers
│       │   └── server.ts
│       └── prisma/
│           └── schema.prisma
├── packages/
│   └── shared/                 # Shared types, Zod schemas, constants
│       └── src/
│           ├── types/
│           ├── schemas/        # Zod validation schemas
│           └── constants/     # Coin ratios, cycle timings, scoring formula
└── package.json               # Workspace root
```

Create this structure in Phase 1. Do not deviate without asking.

---

## IMPLEMENTATION PHASES

### Phase 1: Foundation & Project Setup

**Goal:** Monorepo scaffold, tooling, base configuration, database schema.

**Steps:**
1. Initialize pnpm workspace monorepo
2. Scaffold `apps/web` (Vite + React + TypeScript + Tailwind)
3. Scaffold `apps/server` (Fastify + TypeScript)
4. Create `packages/shared` (types, Zod schemas, constants)
5. Configure TypeScript paths for cross-package imports
6. Set up Prisma with PostgreSQL schema for:
   - User (id, phone, email, googleId, rating, ratingVolatility, createdAt)
   - Wallet (id, userId, availableCoins, lockedCoins)
   - Transaction (id, walletId, type, amount, description, createdAt)
   - Arena (id, arenaNumber, status, scheduledStart, pot, entryCost, participantCount, createdAt)
   - ArenaParticipant (id, arenaId, userId, joinedAt, status)
   - ArenaResult (id, arenaId, userId, rank, score, correctCount, wrongCount, avgResponseTime, coinsWon)
   - Challenge (id, type, difficulty, question, options, correctAnswer, category, status, timesUsed, lastUsedArena, avgResponseTime, accuracyRate)
   - ArenaSession (id, arenaId, questionSequence, startedAt, endedAt)
   - PlayerAnswer (id, sessionId, userId, challengeId, answer, correct, responseTime, score, serverTimestamp)
   - AdView (id, userId, viewedAt, adCoinsEarned)
   - Withdrawal (id, userId, amount, fee, netAmount, status, bankAccountRef, createdAt)
7. Set up Vitest in both apps
8. Configure ESLint + Prettier (shared config)
9. Create `.env.example` files for both apps
10. Verify: `pnpm install` succeeds, `pnpm build` succeeds, `pnpm test` runs (empty suites OK)

**Verification:**
```bash
pnpm install
pnpm --filter web build
pnpm --filter server build
pnpm test
```

**Do NOT build any UI or API endpoints in this phase. Foundation only.**

---

### Phase 2: Auth & User Onboarding

**Goal:** Authentication flows, user creation, welcome bonus, basic navigation shell.

**Backend:**
1. Phone OTP flow: send code (integrate with a provider — ask me which), verify code, create/find user
2. Google OAuth flow: verify Google token, create/find user
3. JWT issuance and refresh token flow
4. On user creation: create Wallet with 1,000 coins (welcome bonus), record as Transaction
5. Auth middleware for protected routes
6. Endpoints: `POST /auth/otp/send`, `POST /auth/otp/verify`, `POST /auth/google`, `POST /auth/refresh`, `GET /auth/me`

**Frontend:**
1. Welcome screen (HUSTLE logo, Google button, Phone button, Terms link)
2. Phone number entry screen (🇳🇬 +234 prefix)
3. OTP entry screen (4-digit, resend timer)
4. Onboarding screen (how it works + "1,000 coins added" + LET'S HUSTLE button)
5. Bottom navigation shell (4 tabs: Arena, Dashboard, Pot, Settings) with active states
6. Global header with coin balance (top-right, tappable → Pot tab)
7. Auth state in Zustand store (user, token, isAuthenticated)
8. Axios interceptor for attaching JWT, handling 401 → refresh
9. Protected route wrapper (redirect to Welcome if not authed)

**Verification:**
```bash
pnpm --filter server test
pnpm --filter web build
# Manual: start server + web, test phone OTP flow, verify wallet created with 1,000 coins
```

---

### Phase 3: Arena Engine & Realtime Infrastructure

**Goal:** Backend Arena state machine, question delivery via WebSocket, scoring, live leaderboard.

**This is the hardest phase. Do not rush it.**

**Backend:**
1. Arena state machine (SCHEDULED → REGISTRATION_OPEN → REGISTRATION_CLOSED → POT_LOCKED → STARTING → LIVE → ENDED → RESULTS_PROCESSING → COMPLETED)
2. Arena scheduler: creates a new Arena every 10 minutes, transitions states on schedule
3. Registration endpoint: `POST /arenas/:id/join` — locks 1,000 coins, adds participant
4. Socket.io server with rooms per Arena
5. On LIVE state: server pushes questions to all participants simultaneously
6. Answer collection: server accepts answer via socket, records server timestamp, computes score
7. Scoring: `100 × (1 - 0.75 × (response_time / 12))`, wrong = 0
8. After each question: server computes leaderboard, pushes rank updates to all participants
9. On ENDED: freeze all scores, compute final ranking (sort by score desc)
10. Results processing: compute payouts per tiered decay curve, create ArenaResult records, credit coins
11. Question sequence generation: select 25 challenges (mix of procedural + curated), randomize answer positions
12. Anti-cheat logging: record all signals (challenge ID, player ID, answer, correctness, server timestamp, response latency, score, session, device signals)

**Frontend:**
1. Socket.io client connection manager
2. Arena Home screen (registration open state): countdown, player count, entry cost, JOIN button
3. Arena Home (registration closed state): next Arena preview, live Arena card
4. Join confirmation screen
5. Lock screen (pot reveal with count-up animation)
6. 3-2-1-HUSTLE countdown (fullscreen, haptics)
7. Question screen (2-option and 4-option layouts)
8. Answer feedback (correct/wrong with rank change animation)
9. Timer component (12s, color shift green→amber→red)
10. Live rank display (top-right, updates after each question)
11. TIME! buzzer screen
12. Results processing screen (score shown immediately, ranking suspense)
13. Results screen (winner variant with coins, non-winner variant with "X ranks from payout")
14. Nearby hustlers table (2 above, 2 below, highlighted YOU row)
15. Next Arena CTA (live card, transitions to "OPEN NOW")

**Verification:**
```bash
pnpm --filter server test
pnpm --filter web build
# Manual: create test Arena, join with 2+ browser tabs, play through 25 questions, verify synchronized delivery, verify leaderboard updates, verify results and payout
```

**Critical for this phase:**
- The server pushes questions. The client does NOT fetch them.
- The server controls the 12s timer. The client displays a countdown synced to server time.
- The server computes scores. The client displays them.
- The server computes ranks. The client displays them.
- If the client and server disagree, the server wins.

---

### Phase 4: Challenge Engine & Question Bank

**Goal:** Procedural generators + curated question management + difficulty calibration.

**Backend:**
1. Procedural generators for: mathematics, pattern, memory, observation, ordering, reaction
2. Each generator takes a difficulty parameter and produces: question, options, correct answer
3. Curated question CRUD (admin only — basic endpoints, no admin UI yet)
4. Question selection algorithm: pick 25 questions across difficulty tiers (5 warm-up, 10 medium, 7 hard, 3 very hard), mix of procedural + curated, avoid recent repeats
5. Answer position randomization (shuffle options per player session)
6. Difficulty calibration: after each Arena, update `avgResponseTime` and `accuracyRate` on used questions
7. Seed 50 sample curated questions (Nigeria-relevant) for testing

**Frontend:**
- No new screens. Challenge rendering handled in Phase 3's question screen.
- Ensure question screen handles all challenge types (text, number, grid, sequence display)

**Verification:**
```bash
pnpm --filter server test
# Unit tests for each generator (produce 100 questions, verify all have correct answers)
# Integration test: generate a full 25-question sequence, verify difficulty distribution
```

---

### Phase 5: Dashboard & Leaderboard

**Goal:** Dashboard tab with My Hustle + Leaderboard toggle, Elo rating system.

**Backend:**
1. Elo rating calculation after each Arena (based on finish percentile, field strength)
2. New player baseline: 1,000 rating, high volatility for first 10 Arenas
3. Global leaderboard query: top 100 + user's neighborhood (2 above, 2 below)
4. User stats: best finish, arenas played, arenas won, coins won
5. Recent arenas list: last 5 results
6. Endpoints: `GET /dashboard/stats`, `GET /leaderboard/global`, `GET /dashboard/history`

**Frontend:**
1. Dashboard screen with toggle: [MY HUSTLE] [LEADERBOARD]
2. My Hustle view: rating (hero), global rank + percentile, stats grid, recent arenas list
3. Leaderboard view: top 100 with medals, your position with neighborhood
4. Empty state (new user): rating 1,000, "Unranked — Play 3 Arenas to rank", CTA to Arena tab
5. Recent arena row: tappable → result detail (reuse Phase 3 results screen)

**Verification:**
```bash
pnpm --filter server test
pnpm --filter web build
# Manual: play 3 Arenas, verify rating updates, verify leaderboard shows correct position
```

---

### Phase 6: Wallet, Coins & Payments

**Goal:** Pot tab, buy coins, withdraw, ad coins, transaction history.

**Backend:**
1. Wallet service: get balance, lock coins, unlock coins, credit coins, debit coins
2. Buy coins endpoint: `POST /wallet/buy` — integrate Paystack, credit coins on payment confirmation (webhook)
3. Withdraw endpoint: `POST /wallet/withdraw` — verify account, calculate 10% fee, create Withdrawal record, process via Paystack
4. Ad coins: `POST /ads/watch` — record ad view, credit ad coins (enforce daily cap of 5)
5. Ad coin conversion: `POST /ads/convert` — convert ad coins to grind coins at 100→20 ratio (or 500→120 bonus tier)
6. Transaction history: `GET /wallet/transactions` — paginated
7. Verification gate: first withdrawal requires email + bank account verification
8. Volume discounts on coin purchases (10%, 15%, 20% per tier)
9. First purchase 2X bonus tracking

**Frontend:**
1. Pot screen: balance (hero), available/locked, ad coins (secondary), buy/withdraw buttons, transactions list
2. Buy coins bottom sheet: 4 tiers + first purchase bonus + discount labels
3. Withdraw bottom sheet: available amount, bank account, quick amounts, fee + net display
4. Ad coins bottom sheet: watch ad button (with daily cap), conversion options
5. Verification flow (if first withdrawal): multi-step verification screen
6. Empty state (new user): 1,000 coins, welcome bonus transaction, no locked line
7. Arena Home top-up state: "Need 100 more" + watch ad / buy coins options (only when ≥900 coins)

**Verification:**
```bash
pnpm --filter server test
pnpm --filter web build
# Manual: buy coins (test mode), verify balance, attempt withdraw, verify verification gate
```

---

### Phase 7: Settings, Disconnect/Reconnect & Polish

**Goal:** Settings screen, network resilience, haptics, animations, PWA config.

**Backend:**
1. Settings endpoints: update profile, change password/PIN, manage 2FA, active sessions
2. Disconnect handling: server maintains player state during disconnect, resyncs on reconnect
3. Missed questions: if player disconnects during a question, server marks as no-answer (0 points) when timer expires
4. Reconnect: player joins current question (not where they left off)

**Frontend:**
1. Settings screen: grouped sections (Account, Security, Payments, Game, Support, Legal)
2. Sound + haptics toggles
3. Log out + Delete account
4. Disconnect banner: "⚠ RECONNECTING... Your progress is saved" (pulsing, non-blocking)
5. Connection lost screen: "You missed Q12 and Q13" + "Your Arena is still live"
6. Reconnected confirmation: "✓ CONNECTED" (green, fades out)
7. Haptic feedback on: correct answer, wrong answer, rank change, pot reveal, 3-2-1 countdown
8. Animations: countdown tick, rank change (↑ green / ↓ red), score count-up, pot count-up
9. PWA: manifest.json, icons, service worker, installable
10. Safe area handling (notch, home indicator)

**Verification:**
```bash
pnpm --filter web build
# Manual: disconnect mid-Arena (toggle offline), verify reconnect joins current question, verify missed questions scored as 0
# Manual: verify PWA installable on mobile browser
```

---

### Phase 8: Admin Dashboard & Final Integration

**Goal:** Admin operational interface, final testing, deployment config.

**Backend:**
1. Admin auth (separate from user auth, role-based)
2. Arena management: create, schedule, cancel, view live, view results
3. Challenge management: CRUD, difficulty, status, bulk import
4. Player management: search, view, flag, suspend
5. Finance: entries, pots, payouts, withdrawals, fees, reconciliation
6. Fraud: flagged users, suspicious sessions, manual review queue

**Frontend (separate admin app or route):**
1. Admin dashboard (desktop layout — this is NOT mobile-first)
2. Arena manager
3. Challenge editor
4. Player manager
5. Finance overview
6. Fraud review queue

**Final:**
1. End-to-end test: signup → free coins → join Arena → play 25 questions → see results → next Arena
2. Load test: simulate 100+ concurrent players in one Arena
3. Deployment config: Docker, environment variables, database migration
4. Documentation: README with setup instructions

**Verification:**
```bash
pnpm test
pnpm build
# Full end-to-end manual test
```

---

## ANTI-HALLUCINATION CHECKLIST

Before writing any code, verify:

- [ ] Have I read `HUSTLE_MVP_Design_Spec.md`?
- [ ] Am I in the correct phase? (not ahead)
- [ ] Is the library I'm about to import in `package.json`?
- [ ] Is the file I'm about to read confirmed to exist?
- [ ] Does this logic belong on the server or client? (server-authoritative rule)
- [ ] Am I matching the spec's exact numbers? (coin ratio, entry cost, timing, scoring)
- [ ] Am I building a feature listed in "What We Don't Build"? (if yes, STOP)
- [ ] Have I asked the user about anything I'm unsure of?

Before reporting a phase complete, verify:

- [ ] Does `pnpm build` succeed with no errors?
- [ ] Does `pnpm test` pass?
- [ ] Did I manually test the critical path?
- [ ] Did I check for TypeScript errors (no `any`, no unused imports)?
- [ ] Did I report deviations from the spec (if any)?
- [ ] Am I waiting for confirmation before the next phase?

---

## QUICK REFERENCE (do not deviate)

```
Coin ratio:        ₦1 = 10 coins
Entry:             1,000 coins (₦100)
Arena cycle:       10 min (3 reg / 0:30 lock / 5 play / 1 results / 0:30 buffer)
Gameplay:          25 questions × 12s, synchronized
Scoring:           100 × (1 - 0.75 × (response_time / 12)), wrong = 0
Payout:            tiered decay, top 25%, 100% to pot
Withdrawal fee:    10%
Welcome bonus:     1,000 coins
Buy tiers:         ₦500/₦900/₦1,700/₦4,000 (0/10/15/20% off)
First purchase:    2X bonus
Ad coins:          1 ad → 100 ad coins, 100 ad coins → 20 grind coins
Ad daily cap:      5 ads/day
Rating baseline:   1,000 (new players)
Visual:            dark (#0A0E0A), green accent, white text
Nav:               Arena | Dashboard | Pot | Settings
```

---

## START

Begin with Phase 1. Read the spec file first. Then scaffold the monorepo. Do not write any application logic in Phase 1 — foundation and tooling only.

Confirm you understand the rules and are ready to begin.
