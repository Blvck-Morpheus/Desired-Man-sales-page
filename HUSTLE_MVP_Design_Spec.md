# HUSTLE — MVP Design Specification

**Version:** MVP v0.1
**Platform:** Mobile-first Web App / PWA → App wrapper
**Market:** Nigeria first
**Date:** October 2026

---

## Table of Contents

1. [Product Vision](#1-product-vision)
2. [Design Language](#2-design-language)
3. [Information Architecture](#3-information-architecture)
4. [Coin Economics](#4-coin-economics)
5. [Arena Cycle](#5-arena-cycle)
6. [Gameplay Model](#6-gameplay-model)
7. [Scoring System](#7-scoring-system)
8. [Payout Model](#8-payout-model)
9. [Leaderboard System](#9-leaderboard-system)
10. [Question Bank](#10-question-bank)
11. [Technical Stack](#11-technical-stack)
12. [Screen Specifications](#12-screen-specifications)
13. [State Flows](#13-state-flows)
14. [Metrics & Measurement](#14-metrics--measurement)
15. [Anti-Cheat](#15-anti-cheat)
16. [Admin Dashboard](#16-admin-dashboard)
17. [What We Don't Build](#17-what-we-dont-build)

---

## 1. Product Vision

HUSTLE is a recurring competitive Arena where everyone faces the same timed challenges, earns a score based on accuracy and speed, competes for leaderboard position, and wins Coins based on their final rank.

**Core promise:** Complete challenges. Beat the competition. Win your share of the pot.

**Core loop:**
```
SEE ARENA → JOIN → COMPETE → RANK → WIN COINS → CHECK POT → ENTER NEXT ARENA
```

**Core question the MVP answers:**
Will people repeatedly spend coins to enter competitive Arenas because they believe they can outperform other players and win more coins?

**In one sentence:** ENTER. HUSTLE. RANK. WIN. REPEAT.

### Target User

Young Nigerian internet user who:
- Enjoys competition
- Enjoys games/challenges
- Likes proving themselves
- Enjoys the possibility of winning money/value
- Is comfortable using mobile web apps
- Has some disposable money for entertainment
- Uses WhatsApp/social media heavily
- Understands simple competitive mechanics quickly

### Product Principles

1. **Competition first** — User always knows who they're competing against
2. **Speed matters** — Game rewards thinking quickly
3. **Accuracy matters** — Fast but wrong doesn't win
4. **Everyone gets the same challenge** — Clean competitive comparison
5. **The pot creates stakes** — Something meaningful at stake
6. **There is always another Arena** — Losing is not the end
7. **Simplicity** — Arena. Score. Rank. Coins. Pot. That's it.

---

## 2. Design Language

### Visual Direction: Dark Esports/Stadium

Near-black base, vivid green accent, broadcast/scoreboard feel.

**Rationale:**
- Dark base makes live moments pop (countdowns, rank changes, pot reveals feel electric)
- Numbers are the product — dark backgrounds let numbers be huge and luminous
- Photographs well for WhatsApp sharing (dark UI + green number = shareable)
- Reads as "not a quiz app" — competition, not school

### Color Palette

| Token | Color | Usage |
|-------|-------|-------|
| Base | Near-black (#0A0E0A, deep green-black) | Background |
| Primary | Vivid green (emerald/lime, luminous) | Coins, correct, success, brand |
| Accent glow | Brighter green | Highlights, CTAs |
| Wrong/Live | Red | Wrong answers, live indicator |
| Text | White / grey hierarchy | Body text, secondary info |
| Ad coins | Amber/blue (TBD) | Ad coin currency, distinct from green |

**Green = money = winning = correct.** One unified meaning. Coins are green. Correct answers earn green coins. Leaderboard climbs are green. The entire positive feedback loop is one color.

### Typography

- **Display:** Bold, condensed, for numbers and headers. Sport/broadcast feel. Tabular figures so countdowns don't jitter.
- **Body:** Clean sans, generous size (mobile, thumb-distance reading).

### Motion

Motion is a design element, not decoration:
- Countdowns tick with weight
- Rank changes animate (↑12 in green, ↓5 in red)
- Score banks with a quick number-roll
- 3-2-1-HUSTLE is a full-screen moment
- Haptics on every correct answer, every rank change, every pot reveal

### Platform Constraints

- Design for one mobile viewport (375–414px wide)
- No responsive desktop layout
- PWA now, Capacitor/React Native WebView wrapper later — same UI, same code
- Respect safe areas (notch, home indicator)
- Design for thumb reach (nav at bottom, primary actions in lower third)
- Assume no hover states — everything is tap

---

## 3. Information Architecture

### Bottom Navigation (4 tabs only)

```
┌─────────────────────────────────────┐
│                                     │
│            HUSTLE APP               │
│                                     │
│          Current Screen             │
│                                     │
├─────────────────────────────────────┤
│                                     │
│ 🔥       📊       🪙       ⚙️       │
│Arena   Dashboard   Pot    Settings  │
│                                     │
└─────────────────────────────────────┘
```

| Tab | Question it answers |
|-----|---------------------|
| 🔥 Arena | Can I win? |
| 📊 Dashboard | How good am I? |
| 🪙 Pot | How much have I got? |
| ⚙️ Settings | How do I control my account? |

**No 5th tab.** No social feed, no friends, no messaging, no categories. If a feature doesn't help answer one of the four questions, it doesn't belong in MVP.

**Global header element:** Coin balance top-right on every screen (tappable → Pot tab). Users always see what they can spend without leaving the current context.

---

## 4. Coin Economics

### Currency System

**Two currencies:**

| Currency | Symbol | Source | Withdrawable | Purpose |
|----------|--------|--------|--------------|---------|
| Grind Coins | 🪙 | Buy with naira, win from Arenas | Yes (minus fee) | Arena entry, the "real" currency |
| Ad Coins | 🎯 | Watch ads | No | Convert to grind coins (top-up only) |

### Ratio

```
₦1 = 10 grind coins
```

**Why 1:10:**
- Transparent enough for mental math (₦500 = 5,000 coins)
- Inflated enough that ad rewards feel meaningful (20 coins per ad, not 2)
- Big numbers for sharing ("I won 350,000 coins" = ₦35,000)
- Not so inflated it feels fake (1:20 would feel like a scam)

### Grind Coins

**Entry price:**
```
1,000 coins = ₦100 per Arena
```

**Buy coins (with volume discounts):**

| Naira | Grind Coins | Discount | Notes |
|-------|-------------|----------|-------|
| ₦500 | 5,000 | — | Base price |
| ₦900 | 10,000 | 10% off | Save ₦100 |
| ₦1,700 | 20,000 | 15% off | Save ₦300, best value |
| ₦4,000 | 50,000 | 20% off | Save ₦1,000 |

**First purchase bonus:** 2X coins (one time only). ₦500 → 10,000 coins on first purchase. This is the highest-ROI conversion lever — the first payment is the hardest to get.

**Withdrawal:**
```
Fee: 10%
Conversion: coins ÷ 10 = naira
Example: 427,500 coins → ₦42,750 → fee ₦4,275 → receive ₦38,475
```

### Ad Coins

**Earning:**
```
1 ad → 100 ad coins
Max 5 ads/day = 500 ad coins
```

**Conversion:**
```
100 ad coins → 20 grind coins (₦2 value)
500 ad coins → 120 grind coins (₦12 value, 20% bonus tier)
```

**Platform economics per ad:**
```
Ad revenue per view:  ₦2.25 (Nigeria mid-CPM estimate)
Grind coins created:  ₦2.00 (20 coins ÷ 10)
Platform net:         +₦0.25 PROFIT per ad
```

**The ad economy is profitable.** Every ad view generates more revenue than the coins it creates. The pot stays clean — every grind coin is over-backed by ad revenue.

**Rules:**
- Ad coins are NOT withdrawable
- Ad coins can only be converted to grind coins
- Ads are top-up only: the "watch ad" option only appears when user has ≥900 grind coins (can't ad-fund more than 10% of entry from zero)
- Daily cap: 5 ads/day = 100 grind coins maximum from ads

### Coin States

| State | Meaning |
|-------|---------|
| Available | Can be used for entry or withdrawal |
| Locked | Temporarily reserved for an active Arena |
| Won | Awarded from an Arena (becomes available) |
| Withdrawable | Eligible for withdrawal per platform rules |

**Display rule:** Only show Available and Locked in the Pot. "Locked: 0" is never shown (if nothing is locked, the line disappears). Withdrawable rules are enforced at the withdraw action, not displayed as a separate balance.

### Welcome Bonus

New users receive **1,000 grind coins (₦100)** on signup — one free Arena entry. This is customer acquisition cost, far cheaper than ads or referral programs. Gets the user into the loop immediately without a paywall.

---

## 5. Arena Cycle

### 10-Minute Cycle

```
Phase              Duration    Running
──────────────────────────────────────
Registration       3:00        3:00
Lock / prep        0:30        3:30
Gameplay           5:00        8:30
Results processing 1:00        9:30
Buffer / next      0:30        10:00
──────────────────────────────────────
Full cycle         10:00
```

**6 Arenas/hour.** A dedicated user could do 20+/day.

### Phase Details

**Registration (3 min):**
- Arena Home shows countdown to lock
- Pot is HIDDEN during registration (per design decision)
- Player count shown live, growing
- Entry cost shown (1,000 coins)
- Users tap JOIN to enter

**Lock / prep (30s):**
- No new players can enter
- Participant list frozen
- Final pot calculated and REVEALED (the pot reveal moment)
- Payout table displayed
- Final numbers shown
- Countdown to gameplay start

**Gameplay (5 min):**
- 3-2-1-HUSTLE countdown
- 25 synchronized questions × 12s each
- Live leaderboard updates after each question
- Server-authoritative timing

**Results processing (1 min, target <30s):**
- Server freezes all scores
- Ranking computed (single sort operation)
- Payouts calculated
- User sees their score immediately, ranking suspense builds
- Target <30s (not 60s) — players will leave if it drags

**Buffer (30s):**
- Breath before next registration
- Next Arena card flips to "open"

### Why This Cadence

- 3-min registration creates urgency (FOMO) not anticipation — fits the 10-min cycle
- 5-min gameplay is the sweet spot — enough for a real difficulty ramp, short enough to feel like a burst
- 1-min results is tight but doable — the moment between TIME! and "here's your rank" is where retention is won
- 30s buffer prevents dead moments
- 6/hour means a hooked user spends 30 min actually playing per hour — sustainable

---

## 6. Gameplay Model

### Format: Synchronized Sequence (Kahoot-style)

```
25 questions × 12s each = 5 minutes exactly
```

Everyone sees the same question at the same time. Everyone has 12s per question. Everyone auto-advances when the timer ends. You cannot out-volume anyone — the only variables are: did you get it right, and how fast?

### Why Synchronized (not answer-as-many-as-you-can)

- Removes the volume problem — everyone gets 25 questions, no "fast player gets 60, slow player gets 27"
- No stalling problem — timer auto-advances
- Simpler server logic — server pushes Q1, collects answers for 12s, scores, pushes Q2
- Simpler anti-cheat — server controls timing, client can't preload next question
- Simpler reconnect — join the current question, missed questions are gone
- Leaderboard moves in discrete beats (25 updates), tied to game events, not arbitrary intervals

### Per-Question Flow

1. Server pushes question to all players simultaneously
2. 12s timer starts (server-authoritative)
3. Player taps an answer → answer locks → feedback shown
4. If correct: "✓ CORRECT +XX" with rank change
5. If wrong: "✗ WRONG +0" with rank change
6. If timer expires: auto-advance as wrong
7. Everyone advances to next question together (lock-and-wait)

### Lock-and-Wait

When you answer before 12s, you see your feedback immediately and wait for the timer to end before the next question. This keeps everyone synchronized (which the live leaderboard depends on) and the wait becomes anticipation, not dead time.

### Difficulty Progression

```
Q1–5     Warm-up      (easy, fast points for everyone)
Q6–15    Medium
Q16–22   Hard
Q23–25   Very hard    (separates the top from the rest)
```

Most players won't reach the very-hard tier in 5 minutes — it becomes aspirational ("I got to Q19 this time").

### Challenge Types

The MVP challenge engine supports these primitives:

| Type | Example | Source |
|------|---------|--------|
| Knowledge | "Nigeria gained independence in which year?" | Curated bank |
| Mathematics | "17 × 24 = ?" | Procedural generator |
| Logic | "If A is taller than B..." | Curated bank |
| Observation | "Find the different symbol" | Procedural generator |
| Memory | "Remember these numbers" | Procedural generator |
| Pattern | "What comes next? 2, 4, 8, 16, ?" | Procedural generator |
| Ordering | "Arrange smallest to largest" | Procedural generator |
| Reaction | "Tap when the circle appears" | Procedural generator |
| Language | "Which word is spelled correctly?" | Curated bank |
| Visual recognition | "Identify this object" | Curated bank (images) |

### Challenge Design Principles

- Not school exams — "let's see how sharp you are"
- Short. Clear. Immediate. Minimal reading. Minimal ambiguity.
- User understands the task almost instantly
- Answer positions randomized at delivery (prevents copying, keeps competition fair)

---

## 7. Scoring System

### Formula

```
Per question (TIME_CAP = 12s, BASE = 100):

  Correct answer:
    points = BASE × (1 - 0.75 × (response_time / TIME_CAP))

    1s  → 100 × 0.94  = 94
    3s  → 100 × 0.81  = 81
    6s  → 100 × 0.63  = 63
    9s  → 100 × 0.44  = 44
    12s → 100 × 0.25  = 25

  Wrong answer:
    0 points

  No answer (timer expires):
    0 points, auto-advance
```

### Design Principles

- **Accuracy is the gate.** Wrong = 0. You must be correct first.
- **Speed is the differentiator.** Among correct answers, faster = more points (up to 4x spread).
- **Slow correct always beats fast wrong.** The floor (25 for slowest correct) is always > 0 (wrong).
- **No streak multiplier in MVP.** Volume + lockout already creates the right incentives.
- **No negative points.** Wrong = 0, not negative. The lost time is the penalty.

### Arena Score vs Coins

| Concept | Determines | Example |
|---------|-----------|---------|
| Arena Score | How well you performed | 18,420 |
| Coins | What you won | +48,200 🪙 |

Arena Score determines rank. Rank determines coins. Accumulated coins do NOT determine Arena rank (prevents wealth/entry count being confused with skill).

### Leaderboard Updates

- Updates after each question (25 beats per Arena)
- Each beat is a moment of tension: "Did I get it right? How fast? Where am I now?"
- Shows: player's rank + 2 above + 2 below + top 3

### Max Possible Score

```
25 × 94 = 2,350 (perfect, instant on every question)
Realistic top score: ~1,800-2,000
```

---

## 8. Payout Model

### Structure: Tiered Decay, Top 25% Paid

```
100% of entries go to the pot. No platform cut.
Top 25% of players win coins.
Curve is steep at top, decaying down.
```

### Payout Curve (example: 2,841 players, 1,000 coin entry)

```
Rank        % of pot     Coins            Naira       Multiple of entry
─────────────────────────────────────────────────────────────────────────
1           12%          340,920          ₦34,092     341x
2           8%           227,280          ₦22,728     227x
3           5%           142,050          ₦14,205     142x
4           4%           113,640          ₦11,364     113x
5           3%           85,230           ₦8,523      85x
6–10        2% each      56,820           ₦5,682      56x
11–25       1% each      28,410           ₦2,841      28x
26–50       0.5% each    14,205           ₦1,420      14x
51–100      0.2% each    5,682            ₦568        5x
101–250     0.08% each   2,273            ₦227        2x
251–710     0.03% each   852              ₦85         0.85x
─────────────────────────────────────────────────────────────────────────
Total paid  ~100%        2,841,000        ₦284,100
Paid to     710 players  (25% of field)
```

### Payout Band Scales with Field Size

Top 25% means with 500 players you pay top 125; with 5,000 you pay top 1,250. The feeling stays consistent regardless of scale. A fixed "top 100" breaks when field size varies.

### Why Tiered Decay

- **Top 3 are heroes.** 340K/227K/142K coins — shareable on WhatsApp. Organic growth.
- **Rank 37 wins ~48,200 coins (48x entry).** The "so close" screen works because the gap between ranks is visible.
- **Rank 101–250 gets 2x entry.** "I doubled my coins." Keeps mid-tier engaged.
- **Rank 251–710 gets ~0.85x entry.** Partial refund feeling. Not a win, not a total loss. This is the return-after-losing band.
- **Rank 711+ gets nothing.** ~75% of field loses. The loss is real. But they saw what they could have won.

### Platform Revenue (no entry cut)

| Source | Mechanism |
|--------|-----------|
| Withdrawal fees | 10% of every withdrawal |
| Coin purchases | ₦500–₦4,000 per purchase |
| Ads | Rewarded video ads (profitable per view) |

The platform is incentivized to make winning feel great — it only makes money when players win and withdraw.

---

## 9. Leaderboard System

### Two Leaderboards

| Type | Scope | Update Frequency | Location |
|------|-------|-------------------|----------|
| In-Arena | Current Arena | After each question (25 beats) | Gameplay screen |
| Global | All-time | After each Arena | Dashboard tab (toggle) |

### In-Arena Leaderboard

- Updates after each question
- Shows: player's rank + 2 above + 2 below + top 3
- Rank changes animate (↑8 green, ↓5 red)

### Global Leaderboard — Elo-Style Rating

**What users see:**
```
HUSTLE RATING: 1,842
Global Rank: #4,892
Top 15% in Nigeria
```

**How it works:**
- New player starts at 1,000 (baseline)
- After each Arena, rating adjusts based on finish percentile (not raw rank)
- Finishing 37th out of 2,500 (top 1.5%) is strong; 37th out of 50 (top 74%) is weak
- Beating higher-rated players earns more than beating lower-rated ones (standard Elo)
- Volatility decays: first ~10 Arenas have large swings (fast convergence), then stabilize
- Users never see the raw math — just a number, rank, and percentile

**Why percentile not rank:** With 6 Arenas/hour and variable field sizes, raw rank is meaningless across Arenas. Percentile normalizes field size.

**Why Elo-style:**
- Fair from game one (usable rank within 2-3 games)
- Cannot buy rank by playing 50 Arenas/day
- Great player playing 3x/week ranks above mediocre player playing 50x/day
- Protects the "skill" promise
- Makes Dashboard meaningful (persistent identity across Arenas)
- Enables fair future features (matched Arenas, tiers) without redesign

### Dashboard Leaderboard View

```
TOP HUSTLERS (top 100)
  🥇 1   SharpGuy    2,840
  🥈 2   Emma        2,795
  🥉 3   PlayerX     2,710
  ...
  10  ColdNerve   2,420

YOUR POSITION (2 above, 2 below)
  #4,890 QuickFingers 1,843
  #4,891 NewPlayer   1,842
  #4,892 YOU         1,842
  #4,893 SlowSteady  1,841
  #4,894 TryHard     1,840
```

Nobody scrolls through rank 2,000–4,800. Top 100 + your neighborhood is the whole product.

---

## 10. Question Bank

### Two Systems

**System 1: Procedural Generators (no bank needed)**

| Type | How it's generated |
|------|-------------------|
| Mathematics | Random operands within difficulty range, compute answer |
| Pattern | Template + random parameters |
| Memory | Random sequence generation |
| Observation | Grid of symbols, one different, randomize |
| Ordering | Generate N numbers, shuffle |
| Reaction | Timed trigger, no content needed |

Infinite supply, zero curation. ~60-70% of challenge types.

**System 2: Curated Knowledge Bank (the real work)**

| Type | Why it needs curation |
|------|----------------------|
| Knowledge | Facts must be accurate, distractors plausible |
| Logic | Must be solvable, unambiguous |
| Language | Needs real words, plausible misspellings |
| Visual recognition | Needs images, labels |

### Volume Math

```
Questions per Arena:        25
Arenas per day:             144 (6/hour × 24)
Questions consumed/day:     3,600
Curated questions/day:     ~1,440 (40% of 25)
7-day no-repeat:           ~10,000
30-day no-repeat:          ~43,000
```

### MVP Target

```
Procedural generators:     6-8 types, code only, infinite supply
Curated knowledge bank:    3,000-5,000 questions
  - Nigeria-relevant:      40% (history, geography, culture, sports, music)
  - General knowledge:     30% (world, science, basic facts)
  - Logic/language:        30%
  - Tagged by difficulty:  warm-up / medium / hard / very_hard
  - Tagged by type:         knowledge / logic / language
```

### Question Schema

```json
{
  "id": "Q_00482",
  "type": "knowledge",
  "difficulty": "medium",
  "question": "Nigeria gained independence in which year?",
  "options": ["1960", "1963", "1957", "1961"],
  "correct_answer": "1960",
  "explanation": null,
  "category": "nigeria_history",
  "status": "active",
  "created_by": "admin_01",
  "created_at": "2026-10-08",
  "times_used": 0,
  "last_used_arena": null,
  "avg_response_time": null,
  "accuracy_rate": null
}
```

`avg_response_time` and `accuracy_rate` enable auto-calibration of difficulty from real play data. A question tagged "medium" that 90% get right in 3s is actually "easy."

### Challenge Leakage Prevention

- Same sequence every hour means a player in Arena #0248 could leak answers to a friend in #0249
- Rotate sequences per Arena
- Within an Arena, simultaneous start + randomized answer positions mitigates in-Arena leakage

### Content Sourcing

1. **Procedural generators** — build 6-8, done. Infinite supply, zero cost.
2. **Curated batch** — 3,000-5,000 questions:
   - Start with Nigeria-relevant content
   - Use AI to generate drafts, then HUMAN-REVIEW every single one
   - Tag difficulty conservatively, let real data recalibrate
3. **Admin challenge editor** — add/edit/retire questions over time

**Critical:** Never let AI write questions unchecked. One wrong "correct" answer in Arena #0248 means 2,841 players scored unfairly. Every curated question needs a human eye.

---

## 11. Technical Stack

### Recommended: Node.js Full Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Real-time game server | Node.js (Fastify/Express + Socket.io/native WS) | WebSocket-native, event-driven, same language as frontend |
| Frontend | React (PWA) | Component-based, large ecosystem, PWA support |
| Database | PostgreSQL | Persistence (users, transactions, questions, Arena history) |
| Cache/Live state | Redis | Live game state, pub/sub, leaderboards, session data |
| Auth | JWT + OTP (Twilio/similar) | Phone OTP for Nigeria, Google OAuth |
| Payments | Paystack/Flutterwave | Nigerian payment gateways |

### Why Node.js for the Game Server

The real-time game loop (push question → collect answers for 12s → score → push ranks → repeat × 25) is an event-driven state machine. This is exactly what Node.js was designed for. PHP/Laravel can do it (with Reverb + Octane) but fights the framework's grain.

### Alternative: Laravel + Node Hybrid

If Laravel expertise is available:
- **Laravel** for app layer (auth, wallet, admin, API, CRUD)
- **Node.js** for game server only (question push, answer collection, scoring, leaderboard broadcasting)
- Communication via Redis pub/sub

### What to Avoid

- Building the real-time game server with HTTP polling. Slow, expensive at scale, breaks server-authoritative timing.
- If going Laravel, commit to Reverb/WebSockets for the real-time layer.

### Server Authority

The server determines:
- Arena state (scheduled, registration, locked, live, ended, completed)
- Start time, end time
- Challenge availability (server pushes questions, client doesn't preload)
- Correctness
- Response timestamp
- Score
- Ranking
- Payout

The frontend displays results. This prevents client manipulation.

### Arena Engine State Machine

```
SCHEDULED
    ↓
REGISTRATION OPEN
    ↓
REGISTRATION CLOSED
    ↓
POT LOCKED
    ↓
STARTING
    ↓
LIVE
    ↓
ENDED
    ↓
RESULTS PROCESSING
    ↓
COMPLETED
```

---

## 12. Screen Specifications

### 12.1 Auth / Onboarding

#### Welcome Screen

```
┌─────────────────────────────┐
│                             │
│                             │
│                             │
│                             │
│        HUSTLE.              │  ← green, bold, brand
│                             │
│   Compete. Win. Repeat.     │  ← tagline
│                             │
│                             │
│                             │
│   ┌───────────────────┐     │
│   │  CONTINUE WITH    │     │
│   │  GOOGLE           │     │  ← fastest path
│   └───────────────────┘     │
│                             │
│   ┌───────────────────┐     │
│   │  PHONE NUMBER     │     │
│   └───────────────────┘     │
│                             │
│   By continuing, you agree  │
│   to Terms & Arena Rules    │
│                             │
└─────────────────────────────┘
```

Two options only. Google is one tap. Phone is OTP. No email/password, no username.

#### Phone Number Entry

```
┌─────────────────────────────┐
│                             │
│      ENTER YOUR NUMBER      │
│                             │
│  ┌─────────────────────┐    │
│  │ 🇳🇬 +234            │    │
│  │    803 123 4567     │    │
│  └─────────────────────┘    │
│                             │
│   ┌───────────────────┐     │
│   │   SEND CODE       │     │
│   └───────────────────┘     │
│                             │
│   [Back]                    │
│                             │
└─────────────────────────────┘
```

#### OTP Entry

```
┌─────────────────────────────┐
│                             │
│      ENTER THE CODE         │
│                             │
│      Sent to +234 803...    │
│                             │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐   │
│  │ 4 │ │ 8 │ │ 2 │ │ 1 │   │  ← 4-digit OTP
│  └───┘ └───┘ └───┘ └───┘   │
│                             │
│   Resend code in 0:42      │
│                             │
│   [Back]                    │
│                             │
└─────────────────────────────┘
```

#### Onboarding (First-Time User)

```
┌─────────────────────────────┐
│                             │
│        WELCOME TO           │
│        HUSTLE               │
│                             │
│   Here's how it works:      │
│                             │
│   1. Join an Arena          │
│   2. Answer 25 challenges   │
│   3. Beat the competition   │
│   4. Win coins              │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│   Your first Arena is free. │
│   We've added 1,000 🪙     │
│   to your Pot.              │
│                             │
│   ┌───────────────────┐     │
│   │   LET'S HUSTLE    │     │
│   └───────────────────┘     │
│                             │
└─────────────────────────────┘
```

**Free first entry is the most important onboarding decision.** A new user with 0 coins faces a paywall immediately and bounces. 1,000 coins (₦100) is a tiny CAC. Gets the user into the full loop without spending.

#### Verification (Deferred)

Verification is NOT required to play. It's required to withdraw. When user taps WITHDRAW for the first time:

```
┌─────────────────────────────┐
│      WITHDRAW                │
│                             │
│  ⚠ Before your first        │
│    withdrawal, we need      │
│    to verify your account.  │
│                             │
│  This protects your winnings.│
│                             │
│  Step 1: Verify phone  ✓    │  ← done at signup
│  Step 2: Verify email    ○  │
│  Step 3: Bank account    ○  │
│                             │
│   ┌───────────────────┐     │
│   │  VERIFY ACCOUNT   │     │
│   └───────────────────┘     │
│                             │
│  [Later]                    │
│                             │
└─────────────────────────────┘
```

**Balance:** Zero friction to play. Verification only when money leaves. Compliance satisfied (unverified users can't withdraw).

---

### 12.2 Arena Flow

#### Arena Home — Registration Open

```
┌─────────────────────────────┐
│ 9:41          🔋 📶         │
├─────────────────────────────┤
│                             │
│ HUSTLE            🪙 487,500│  ← balance, tappable → Pot
│                             │
├─────────────────────────────┤
│                             │
│        ARENA #0248          │
│                             │
│      ┌─────────────┐        │
│      │   02:43     │        │  ← big, ticking, green→amber→red
│      └─────────────┘        │
│      STARTS IN              │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      2,571                  │  ← growing live
│      HUSTLERS IN            │
│                             │
│      ENTRY                  │
│      1,000 🪙               │
│                             │
│   ┌───────────────────┐     │
│   │    JOIN ARENA     │     │  ← thumb-zone CTA
│   └───────────────────┘     │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
│ Arena Dashboard Pot Settings│
└─────────────────────────────┘
```

Below the fold (scroll):

```
┌─────────────────────────────┐
│   ┌───────────────────────┐  │
│   │ 🔴 LIVE   ARENA #0247  │  │
│   │ 04:21 remaining        │  │
│   │ 2,903 hustlers         │  │
│   │            [VIEW LIVE]│  │
│   └───────────────────────┘  │
│                             │
│   YOUR LAST ARENA            │
│   #0246 · Finished #37       │
│   +48,200 🪙       [RESULT]  │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Countdown is the hero, not the Arena number. #0248 is identity; 02:43 is urgency.
- "HUSTLERS IN" not "players" — reinforces brand identity.
- No pot shown during registration (per design decision). Player count is the social proof. Pot reveal saved for lock.
- JOIN is the only action above the nav. No secondary buttons competing.
- LIVE card gives users something to watch while waiting to join.
- Balance top-right, always visible.

#### Arena Home — Registration Closed (Next Arena preview)

When registration is closed/locked/live, the hero card switches:

```
┌─────────────────────────────┐
│ HUSTLE            🪙 487,500│
├─────────────────────────────┤
│                             │
│      NEXT ARENA             │
│      #0249                  │
│                             │
│      ┌─────────────┐        │
│      │   01:30     │        │  ← countdown to registration
│      └─────────────┘        │
│      OPENS IN               │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│   ┌───────────────────────┐  │
│   │ 🔴 LIVE   ARENA #0248  │  │  ← current live Arena
│   │ 03:21 remaining        │  │
│   │ 2,841 hustlers         │  │
│   │            [VIEW LIVE]│  │
│   └───────────────────────┘  │
│                             │
└─────────────────────────────┘
```

Always something to tap. No dead moments.

#### Arena Home — Can't Afford Entry (Top-up)

```
┌─────────────────────────────┐
│        ARENA #0248          │
│      ┌─────────────┐        │
│      │   02:43     │        │
│      └─────────────┘        │
│      STARTS IN              │
│                             │
│      2,571 HUSTLERS IN      │
│      ENTRY: 1,000 🪙        │
│                             │
│   ┌───────────────────┐     │
│   │    JOIN ARENA     │     │  ← greyed out
│   └───────────────────┘     │
│   900 🪙 · Need 100 more   │
│                             │
│   ┌───────────────────┐     │
│   │ 📺 WATCH 5 ADS   │     │  ← only shows when close (≥900 coins)
│   │   Get 100 🪙     │     │
│   └───────────────────┘     │
│                             │
│   Or [BUY 100 🪙 for ₦10]  │
│                             │
└─────────────────────────────┘
```

Two paths offered equally: watch ad (free, takes time) or buy coins (paid, instant). User chooses. Ad option only appears when user has ≥900 coins (top-up, not full funding).

#### Join Confirmation

After tapping JOIN:

```
┌─────────────────────────────┐
│ HUSTLE            🪙 486,500│  ← balance dropped 1,000
├─────────────────────────────┤
│                             │
│      ✓ YOU'RE IN            │
│      ARENA #0248            │
│                             │
│      ┌─────────────┐        │
│      │   02:14     │        │  ← still ticking down
│      └─────────────┘        │
│      STARTS IN              │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      2,571                  │
│      HUSTLERS IN            │
│      (you + 2,570)          │
│                             │
│      1,000 🪙 LOCKED        │  ← "locked" not "spent"
│                             │
│   Arena starts soon.        │
│   Stay on this page.        │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

**Design decisions:**
- Balance updates immediately (cost is real)
- "LOCKED" not "spent" — reinforces reservation, not loss
- No CTA button — nothing to do but wait. "Stay on this page" prevents wandering.
- Player count keeps climbing live — "you + 2,570" makes it personal

#### Lock Screen — Pot Reveal

Registration closes. The pot reveal moment:

```
┌─────────────────────────────┐
│                             │
│      ARENA LOCKED            │
│      #0248                   │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      2,841                  │
│      HUSTLERS               │
│                             │
│      FINAL POT              │
│  ┌─────────────────────┐    │
│  │                     │    │
│  │   2,841,000 🪙      │    │  ← BIG, green, glowing
│  │                     │    │    animates counting up
│  └─────────────────────┘    │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  TOP PRIZES                 │
│  🥇 1st    340,920 🪙      │
│  🥈 2nd    227,280 🪙      │
│  🥉 3rd    142,050 🪙      │
│  ⋮                          │
│  Top 25% win coins          │
│                             │
│                             │
│      STARTING IN            │
│        00:28                │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Pot animates counting up — the reveal is an event, not a static number
- Green, glowing, huge — feels like a stadium scoreboard
- Top 3 prizes shown explicitly — aspirational, shareable
- "Top 25% win coins" tells the rest of the field they have a shot
- No nav — this is a locked moment, you're committed
- "STARTING IN 00:28" — countdown to gameplay, builds final tension

#### 3-2-1-HUSTLE Countdown

Fullscreen. No chrome. No nav.

```
┌─────────────────────────────┐
│                             │
│                             │
│                             │
│                             │
│                             │
│                             │
│                             │
│           3                 │  ← fills the screen, heavy haptic + sound
│                             │
│                             │
│                             │
│                             │
│                             │
│                             │
│                             │
└─────────────────────────────┘
```

Then **2**, then **1**, then:

```
┌─────────────────────────────┐
│                             │
│                             │
│                             │
│                             │
│                             │
│         HUSTLE.             │  ← green, bold, the brand moment
│                             │
│                             │
│                             │
│                             │
│                             │
└─────────────────────────────┘
```

- Each number ~1 second, heavy haptic + sound
- HUSTLE. holds for ~0.5s then Q1 slams in
- The only place the brand name is shouted — the call to action

#### Question Screen — 2 Options

```
┌─────────────────────────────┐
│ Q5/25                #47   │  ← progress + live rank
│ ━━━━━━━░░░░░░░░░░░░░         │
├─────────────────────────────┤
│                             │
│         ┌─────┐             │
│         │ 11  │             │  ← timer, dominant
│         └─────┘             │    green (>8s) → amber (4-8s) → red (<4s)
│                             │
│    Which is larger?         │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │           │ │           ││
│  │    847    │ │    874    ││
│  │           │ │           ││
│  └───────────┘ └───────────┘│
│                             │
└─────────────────────────────┘
```

#### Question Screen — 4 Options

```
┌─────────────────────────────┐
│ Q12/25               #39   │
│ ━━━━━━━━━━━━━░░░░░░         │
├─────────────────────────────┤
│                             │
│         ┌─────┐            │
│         │ 08  │            │
│         └─────┘            │
│                             │
│  Nigeria gained independence │
│  in which year?             │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │   1960    │ │   1963    ││
│  └───────────┘ └───────────┘│
│  ┌───────────┐ ┌───────────┐│
│  │   1957    │ │   1961    ││
│  └───────────┘ └───────────┘│
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Timer is the hero — biggest element, color shifts as it drops
- Rank top-right, subtle but always visible, updates after each question
- Progress bar shows how deep you are — "5 questions left, I need to push"
- Answer options as big tap targets, thumb-sized
- No nav — locked into Arena, full focus

#### Answer Feedback — Correct

```
┌─────────────────────────────┐
│ Q5/25                #47   │
├─────────────────────────────┤
│                             │
│         ✓ CORRECT           │  ← green
│                             │
│           +88               │  ← score banked, rolls up
│                             │
│      RANK #39  ↑8          │  ← green, animated
│                             │
│      Next question           │
│         7s                  │  ← anticipation, not dead time
│                             │
└─────────────────────────────┘
```

#### Answer Feedback — Wrong

```
┌─────────────────────────────┐
│ Q5/25                #47   │
├─────────────────────────────┤
│                             │
│         ✗ WRONG             │  ← red
│                             │
│           +0               │
│                             │
│      RANK #52  ↓5          │  ← red, animated
│                             │
│      Next question           │
│         7s                  │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Rank change is the emotional payload — ↑8 green = "I'm climbing", ↓5 red = "I'm dropping"
- "Next question 7s" is anticipation, not a loading screen
- The wait between questions is the breath before the next tension

#### TIME! — The Buzzer

```
┌─────────────────────────────┐
│                             │
│                             │
│                             │
│                             │
│                             │
│         TIME!               │  ← red, heavy, haptic
│                             │
│                             │
│      Arena complete         │
│                             │
│                             │
│                             │
│                             │
└─────────────────────────────┘
```

Holds for ~1.5s. Then transitions to results processing.

#### Results Processing

```
┌─────────────────────────────┐
│                             │
│      RESULTS PROCESSING     │
│                             │
│      ┌─────────────┐        │
│      │   ◌ ◌ ◌     │        │  ← branded spinner
│      └─────────────┘        │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      2,841 hustlers          │
│      being ranked...         │
│                             │
│      Your score              │
│      18,420                 │  ← shown immediately
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Correct: 42                │  ← stats appear progressively
│  Incorrect: 8               │
│  Avg response: 1.72s        │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Your score and stats appear immediately — server knows your score at TIME!
- "2,841 hustlers being ranked" makes processing feel real
- Target <30s (not 60s) — ranking is a single sort, payouts are a lookup
- Process everyone instantly, flag suspicious for post-hoc review (don't block)

#### Results Screen — Winner

```
┌─────────────────────────────┐
│                             │
│      ARENA COMPLETE         │
│                             │
│      YOU FINISHED            │
│                             │
│  ┌─────────────────────┐    │
│  │       #37           │    │  ← BIG, green, the moment
│  └─────────────────────┘    │
│                             │
│   out of 2,841 hustlers     │
│                             │
│  ┌─────────────────────┐    │
│  │   +48,200 🪙       │    │  ← coins won, green, glowing
│  └─────────────────────┘    │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Correct: 42   Wrong: 8    │
│  Avg response: 1.72s        │
│  Arena Score: 18,420        │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  NEARBY HUSTLERS            │
│  #35  SharpGuy   49,500 🪙│
│  #36  Emma       48,700 🪙│
│  #37  YOU        48,200 🪙│  ← highlighted
│  #38  TundeBolt  47,900 🪙│
│  #39  QueenBee   47,100 🪙│
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      NEXT ARENA             │
│      Starts in 07:18        │
│      Entry: 1,000 🪙       │
│                             │
│   ┌───────────────────┐     │
│   │  JOIN NEXT ARENA  │     │
│   └───────────────────┘     │
│                             │
└─────────────────────────────┘
```

#### Results Screen — Non-Winner

```
┌─────────────────────────────┐
│                             │
│      ARENA COMPLETE         │
│                             │
│      YOU FINISHED            │
│                             │
│  ┌─────────────────────┐    │
│  │       #2,103        │    │  ← white/grey, not green
│  └─────────────────────┘    │
│                             │
│   out of 2,841 hustlers     │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Correct: 31   Wrong: 19    │
│  Avg response: 2.4s         │
│  Arena Score: 11,200        │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  NEARBY HUSTLERS            │
│  #2,101 QuickFingers 11,240 │
│  #2,102 TryHard     11,220 │
│  #2,103 YOU         11,200 │  ← highlighted
│  #2,104 SlowSteady  11,180 │
│  #2,105 NewPlayer   11,160 │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Top 25% won coins.         │
│  You were 705 ranks         │
│  from a payout.             │  ← the "so close" hook
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│      NEXT ARENA             │
│      Starts in 07:18        │
│      Entry: 1,000 🪙       │
│                             │
│   ┌───────────────────┐     │
│   │  JOIN NEXT ARENA  │     │  ← identical prominence to winner
│   └───────────────────┘     │
│                             │
└─────────────────────────────┘
```

**Critical design rules for results screen:**
- **Never say "you lost."** Screen says "YOU FINISHED #X" — a fact, not a judgment.
- **No "+0 coins" for non-winners.** Skip the coins section entirely. Absence is less painful than a zero.
- **"You were X ranks from a payout"** — reframes loss as proximity. Manufactures ambition without lying.
- **Nearby hustlers always shows** — even at rank 2,103, micro-competition ("at least I beat TryHard").
- **NEXT ARENA CTA is identical for winners and non-winners** — same prominence, same urgency. The loop doesn't punish you for losing.

#### Next Arena CTA Behavior

The CTA is a live card. As next Arena's registration opens:

```
NEXT ARENA
Starts in 07:18        →    OPEN NOW
Entry: 1,000 🪙       →    Entry: 1,000 🪙
[JOIN NEXT ARENA]      →    [JOIN ARENA]
```

If user stays on results screen, countdown transitions to "OPEN NOW" and button becomes tappable immediately. The loop is seamless — never need to navigate back to Arena Home.

---

### 12.3 Dashboard

#### My Hustle View

```
┌─────────────────────────────┐
│ HUSTLE            🪙 487,500│
├─────────────────────────────┤
│                             │
│ [MY HUSTLE] [LEADERBOARD]   │  ← toggle
│  ▲                           │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  HUSTLE RATING              │
│  ┌─────────────────────┐    │
│  │     1,842           │    │  ← persistent identity, biggest
│  └─────────────────────┘    │
│                             │
│  Global Rank                │
│  #4,892                     │
│  Top 15% in Nigeria        │
│                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Best Finish      #4        │
│  Arenas Played    42        │
│  Arenas Won       3         │
│  Coins Won        487,500 🪙│
│                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  RECENT ARENAS              │
│  ┌─────────────────────┐    │
│  │ #247  #14  +52,000 🪙│    │
│  │ #246  #37  +48,200 🪙│    │
│  │ #245  #91  +9,000 🪙 │    │
│  │ #244  #8   +85,000 🪙│    │
│  │ #243  #156  —       │    │  ← no win, no coins shown
│  └─────────────────────┘    │
│                             │
│  [View all history]         │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

**Design decisions:**
- Rating is the hero — the one number that persists across Arenas
- "Top 15% in Nigeria" is more meaningful than "#4,892" alone
- Recent Arenas: last 5, tappable for full result. Non-wins show "—" not "+0"
- Stats are a quick scan — four numbers, one row each

#### Leaderboard View

```
┌─────────────────────────────┐
│ HUSTLE            🪙 487,500│
├─────────────────────────────┤
│                             │
│ [MY HUSTLE] [LEADERBOARD]   │
│             ▲                │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  TOP HUSTLERS               │
│                             │
│  🥇 1   SharpGuy    2,840   │
│  🥈 2   Emma        2,795   │
│  🥉 3   PlayerX     2,710   │
│      4   TundeBolt   2,680   │
│      5   QueenBee    2,645   │
│      6   BigBrain    2,590   │
│      7   SwiftMind   2,540   │
│      8   QuickDraw   2,495   │
│      9   AcePlayer   2,450   │
│     10   ColdNerve   2,420   │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  YOUR POSITION              │
│  #4,890 QuickFingers 1,843  │
│  #4,891 NewPlayer   1,842   │
│  #4,892 YOU         1,842   │  ← highlighted
│  #4,893 SlowSteady  1,841   │
│  #4,894 TryHard     1,840   │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

- Top 10 with medals for top 3 — heroes, aspirational, shareable
- Your neighborhood: 2 above, 2 below — direct competition
- Nothing in between — nobody scrolls through rank 500–4,800

---

### 12.4 Pot

#### Pot Main Screen

```
┌─────────────────────────────┐
│ HUSTLE            🪙 487,500│
├─────────────────────────────┤
│                             │
│      YOUR POT                │
│                             │
│  ┌─────────────────────┐    │
│  │                     │    │
│  │   487,500 🪙       │    │  ← BIG, green, the balance
│  │                     │    │
│  └─────────────────────┘    │
│                             │
│  Available: 427,500 🪙     │  ← can spend
│  Locked:    60,000 🪙      │  ← in active Arena (hidden if 0)
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  🎯 AD COINS: 200           │  ← secondary, smaller, different color
│  Watch ad to earn more      │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │ BUY COINS │ │ WITHDRAW  ││  ← equal weight
│  └───────────┘ └───────────┘│
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  TRANSACTIONS               │
│                             │
│  ┌─────────────────────┐    │
│  │ +48,200 🪙          │    │  ← green (win)
│  │ Arena #246          │    │
│  │ 1st–50th payout     │    │
│  │ 2 hours ago         │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │ -1,000 🪙           │    │  ← grey (entry)
│  │ Arena #247 entry    │    │
│  │ 3 hours ago         │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │ +85,000 🪙          │    │  ← green (win)
│  │ Arena #245          │    │
│  │ 1st–10th payout     │    │
│  │ 5 hours ago         │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │ +100,000 🪙         │    │  ← green (purchase)
│  │ Coin purchase       │    │
│  │ ₦10,000             │    │
│  │ Yesterday           │    │
│  └─────────────────────┘    │
│                             │
│  [View all transactions]    │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

**Design decisions:**
- Total balance is the hero — one big number, the answer to "how much have I got?"
- Available vs Locked shown immediately — coin states made visible
- "Locked: 0" never shown — if nothing is locked, the line disappears
- BUY and WITHDRAW are equal-weight buttons — both valid actions
- Transactions are cards, not a table — scannable, not cold
- Wins are green, entries/purchases are grey
- Ad coins shown secondary, smaller, different icon/color

#### Buy Coins (Bottom Sheet)

```
┌─────────────────────────────┐
│      YOUR POT               │
│      487,500 🪙             │
│                             │
├─────────────────────────────┤
│      BUY COINS              │  ← bottom sheet slides up
│                             │
│  ┌─────────────────────┐    │
│  │  ₦500 → 10,000 🪙  │    │  ← FIRST PURCHASE 2X BONUS
│  │  (one time only)    │    │    (only shows if no purchase yet)
│  └─────────────────────┘    │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  ┌─────────────────────┐    │
│  │  ₦500  → 5,000 🪙  │    │  ← base price
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │  ₦900  → 10,000 🪙 │    │  ← 10% off
│  │  Save ₦100          │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │  ₦1,700 → 20,000 🪙│    │  ← 15% off, best value
│  │  Save ₦300          │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │  ₦4,000 → 50,000 🪙│    │  ← 20% off
│  │  Save ₦1,000        │    │
│  └─────────────────────┘    │
│                             │
│  [Cancel]                   │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Four tiers, not custom amount — reduces friction
- Naira → coins shown clearly, no hidden rates
- "Save ₦X" shown explicitly — user sees value of buying big
- ₦500 tier has no discount — that's where the margin is
- ₦1,700 is "best value" — sweet spot for most users
- First purchase 2X bonus — highest-ROI conversion lever
- Bottom sheet, not full page — user stays in Pot context

#### Withdraw (Bottom Sheet)

```
┌─────────────────────────────┐
│      WITHDRAW               │  ← bottom sheet
│                             │
│  Available to withdraw      │
│  427,500 🪙                 │
│  (≈ ₦42,750)                │  ← ÷10
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Withdraw to                │
│  ┌─────────────────────┐    │
│  │ 🏦 GTBank ****4823   │    │  ← saved account
│  └─────────────────────┘    │
│  [Change]                   │
│                             │
│  Amount                     │
│  ┌─────────────────────┐    │
│  │ 0 🪙                │    │
│  └─────────────────────┘    │
│  [Max] [10,000] [50,000]    │  ← quick amounts
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Fee: 10% (₦0)              │  ← transparent, updates live
│  You receive: ₦0            │  ← the number that matters, bigger
│                             │
│   ┌───────────────────┐     │
│   │    WITHDRAW       │     │
│   └───────────────────┘     │
│                             │
│  [Cancel]                   │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Available shown in coins AND naira — user thinks in naira when withdrawing
- Saved bank account — reduces friction
- [Max] is the most important quick amount — one tap to withdraw all
- Fee shown before confirmation — no surprises, builds trust
- "You receive" is bigger than fee — user decides on what lands in account

#### Ad Coins Panel (Bottom Sheet)

```
┌─────────────────────────────┐
│      AD COINS               │  ← bottom sheet
│                             │
│  Balance: 200 🎯            │
│                             │
│  ┌─────────────────────┐    │
│  │ 📺 WATCH AD         │    │
│  │ Earn 100 🎯         │    │
│  │ (3 left today)      │    │  ← daily cap shown inline
│  └─────────────────────┘    │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  CONVERT TO GRIND COINS      │
│                             │
│  ┌─────────────────────┐    │
│  │ 100 🎯 → 20 🪙    │    │
│  └─────────────────────┘    │
│  ┌─────────────────────┐    │
│  │ 500 🎯 → 120 🪙   │    │  ← bonus tier (20% extra)
│  └─────────────────────┘    │
│                             │
│  [Cancel]                   │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Daily cap shown inline ("3 left today") — sets expectations, prevents grinding
- Conversion has bonus tier — rewards saving up, more ad revenue per conversion
- Conversion is explicit — user chooses when, feels ownership
- Ad coins NOT withdrawable (enforced by system, not displayed as option)

---

### 12.5 Settings

```
┌─────────────────────────────┐
│ HUSTLE            🪙 487,500│
├─────────────────────────────┤
│                             │
│      SETTINGS               │
│                             │
│  ACCOUNT                    │
│  ┌─────────────────────┐    │
│  │ Profile             │    │
│  │ Phone & verification│    │
│  └─────────────────────┘    │
│                             │
│  SECURITY                  │
│  ┌─────────────────────┐    │
│  │ Password            │    │
│  │ PIN                 │    │
│  │ 2FA                 │    │
│  │ Active sessions     │    │
│  └─────────────────────┘    │
│                             │
│  PAYMENTS                  │
│  ┌─────────────────────┐    │
│  │ Payment methods     │    │
│  │ Withdrawal account  │    │
│  └─────────────────────┘    │
│                             │
│  GAME                      │
│  ┌─────────────────────┐    │
│  │ Sound        [On]   │    │
│  │ Haptics      [On]   │    │
│  └─────────────────────┘    │
│                             │
│  SUPPORT                   │
│  ┌─────────────────────┐    │
│  │ Help                │    │
│  │ Contact support     │    │
│  │ Report an issue     │    │
│  └─────────────────────┘    │
│                             │
│  LEGAL                     │
│  ┌─────────────────────┐    │
│  │ Terms               │    │
│  │ Privacy             │    │
│  │ Arena rules         │    │  ← prominent, real money involved
│  │ Prize rules         │    │
│  └─────────────────────┘    │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Log out                    │
│  Delete account             │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

**Design decisions:**
- Grouped sections, not flat list — scannable, not overwhelming
- Game settings are just sound and haptics — nothing else in MVP
- Log out and Delete account at bottom, separated — destructive actions standalone
- No profile customization — no avatar, no bio. Identity is rating + rank.
- Arena rules and Prize rules prominent in Legal — real money means these matter

---

## 13. State Flows

### Empty States

#### Dashboard — New User (0 Arenas)

```
┌─────────────────────────────┐
│ HUSTLE            🪙 1,000  │
├─────────────────────────────┤
│                             │
│ [MY HUSTLE] [LEADERBOARD]   │
│  ▲                           │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  HUSTLE RATING              │
│  ┌─────────────────────┐    │
│  │     1,000           │    │  ← baseline, not 0
│  └─────────────────────┘    │
│                             │
│  Global Rank                │
│  Unranked                   │  ← not "—" or "N/A"
│  Play 3 Arenas to rank      │  ← clear path forward
│                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Best Finish      —          │
│  Arenas Played    0         │
│  Arenas Won       0         │
│  Coins Won        0 🪙     │
│                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  RECENT ARENAS              │
│                             │
│  No Arenas yet.             │
│  Your first one is waiting. │
│                             │
│   ┌───────────────────┐     │
│   │  ENTER YOUR FIRST │     │  ← CTA to Arena tab
│   │  ARENA            │     │
│   └───────────────────┘     │
│                             │
├─────────────────────────────┤
│  🔥    📊    🪙    ⚙️       │
└─────────────────────────────┘
```

**Design decisions:**
- Rating shows 1,000 (baseline), not 0 — user is "in the game," not empty
- "Unranked" implies temporary state with path forward
- "Play 3 Arenas to rank" tells them exactly what to do
- Stats show 0 honestly — don't hide, user knows they're new
- CTA redirects to Arena — empty state isn't a dead end

#### Dashboard Leaderboard — New User

```
┌─────────────────────────────┐
│ [MY HUSTLE] [LEADERBOARD]   │
│             ▲                │
│ ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  TOP HUSTLERS               │
│                             │
│  🥇 1   SharpGuy    2,840   │  ← top 10 still shows
│  🥈 2   Emma        2,795   │
│  🥉 3   PlayerX     2,710   │
│  ...                        │
│     10  ColdNerve   2,420   │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  YOUR POSITION              │
│                             │
│  Unranked                   │
│  Play 3 Arenas to appear    │
│  on the leaderboard         │
│                             │
└─────────────────────────────┘
```

Top 10 shows (aspirational). User's position says "Unranked" with clear path.

#### Pot — New User (Only Welcome Bonus)

```
┌─────────────────────────────┐
│      YOUR POT                │
│                             │
│  ┌─────────────────────┐    │
│  │   1,000 🪙          │    │
│  └─────────────────────┘    │
│                             │
│  Available: 1,000 🪙       │
│                             │  ← no "Locked" line (nothing locked)
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  🎯 AD COINS: 0             │
│  Watch ads to earn coins    │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │ BUY COINS │ │ WITHDRAW  ││
│  └───────────┘ └───────────┘│
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  TRANSACTIONS               │
│  ┌─────────────────────┐    │
│  │ +1,000 🪙           │    │  ← welcome bonus
│  │ Welcome bonus       │    │
│  │ Just now            │    │
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Welcome bonus shows as transaction — honest, first entry in history
- No "Locked: 0" line — if nothing locked, line disappears
- Withdraw not greyed — let them tap and discover verification gate

### Disconnect / Reconnect States

#### During Gameplay — Connection Drops

```
┌─────────────────────────────┐
│ Q12/25               #39   │
│ ━━━━━━━━━━━━━░░░░░░         │
├─────────────────────────────┤
│                             │
│         ┌─────┐            │
│         │ 06  │            │  ← client timer frozen
│         └─────┘            │
│                             │
│  Nigeria gained independence │
│  in which year?             │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │   1960    │ │   1963    ││
│  └───────────┘ └───────────┘│
│  ┌───────────┐ ┌───────────┐│
│  │   1957    │ │   1961    ││
│  └───────────┘ └───────────┘│
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  ⚠ RECONNECTING...         │  ← banner, pulsing
│  Your progress is saved.   │
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Question stays visible — don't blank the screen
- "RECONNECTING..." banner, not full-screen overlay — user keeps context
- "Your progress is saved" — prevents panic
- Client timer freezes — can't submit anyway, resyncs on reconnect

#### Reconnection Takes Too Long — Questions Missed

```
┌─────────────────────────────┐
│ Q12/25               #39   │
├─────────────────────────────┤
│                             │
│      ⚠ CONNECTION LOST      │
│                             │
│   You missed Q12 and Q13   │  ← honest about what happened
│   while reconnecting.       │
│                             │
│   Your Arena is still live. │  ← most important line
│   Reconnecting now...       │
│                             │
│   ┌─────────────────────┐    │
│   │   ◌ ◌ ◌             │    │
│   └─────────────────────┘    │
│                             │
│   Current rank: #52          │  ← they dropped (expected)
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- Be honest about missed questions — don't silently drop rank
- "Your Arena is still live" — most important line, they're not out
- Show current rank — dropped is expected, honest to show

#### Reconnected

```
┌─────────────────────────────┐
│ Q14/25               #52   │
│ ━━━━━━━━━━━━━━━━━━━━░░░     │
├─────────────────────────────┤
│                             │
│         ┌─────┐            │
│         │ 11  │            │  ← fresh timer
│         └─────┘            │
│                             │
│  What comes next?           │
│  2, 4, 8, 16, ?            │
│                             │
│  ┌───────────┐ ┌───────────┐│
│  │    24     │ │    32     ││
│  └───────────┘ └───────────┘│
│  ┌───────────┐ ┌───────────┐│
│  │    20     │ │    64     ││
│  └───────────┘ └───────────┘│
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  ✓ CONNECTED               │  ← green, brief, fades out
│                             │
└─────────────────────────────┘
```

**Design decisions:**
- "CONNECTED" appears briefly in green, then fades
- Join current question (Q14), not where they left off (Q12) — server authoritative
- Missed questions are gone — only fair approach in synchronized play
- Rank shows #52 (dropped) — no hiding the cost of disconnect

#### Connection Lost During Results Processing

```
┌─────────────────────────────┐
│      RESULTS PROCESSING     │
│                             │
│  ⚠ RECONNECTING...         │
│                             │
│  Your score is saved.       │
│  Your rank will be ready    │
│  when you reconnect.        │
│                             │
│   ┌─────────────────────┐    │
│  │   ◌ ◌ ◌             │    │
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
```

Score was submitted before TIME!. Results processing is server-side. If disconnect here, nothing lost — see results when reconnect.

### Complete Arena Flow Summary

```
Arena Home (reg open) → JOIN → YOU'RE IN → LOCKED (pot reveal)
→ 3-2-1-HUSTLE → Q1...Q25 (with live rank beats after each)
→ TIME! → RESULTS PROCESSING → RESULTS (winner/non-winner)
→ NEXT ARENA CTA → loop
```

---

## 14. Metrics & Measurement

### North-Star Metric

**Completed Arenas per active player per week**

Someone who repeatedly enters Arenas is telling us "this product is worth coming back to."

### Supporting Metrics

```
ACQUISITION & ACTIVATION
─────────────────────────────
Registration → first Arena conversion
First → second Arena conversion
Time to first Arena (from signup)

ENGAGEMENT
─────────────────────────────
Average Arenas per player (per week)
Average entry value
Completion rate (Arenas started → finished)
Average session length
Average time between Arenas

RETENTION
─────────────────────────────
D1 / D7 / D30 retention
Percentage who return after losing
Percentage who return after winning
Average Arenas per player per week (north star)

MONETIZATION
─────────────────────────────
Average revenue per paying user (ARPPU)
Coin purchase conversion rate
First purchase conversion rate
Withdrawal rate
Average withdrawal amount

AD ECONOMY (critical subset)
─────────────────────────────
1. Ad revenue per view (ARPV) — must stay ≥ ₦2.25
2. Ads watched per user per day — should hit cap (5)
3. Ad-to-pay conversion rate — THE metric, must hit ≥3%
4. Cost per ad-funded top-up — should stay ≤ ₦1
5. Pot dilution from ad coins — must stay <5% of total pot
6. Ad user D7 retention — must be ≥30% or CAC is wasted
7. Ad user Arena frequency — must be ≥3/week or not playing
8. Lifetime value of converted ad users — must exceed CPAE × ads before conversion

FRAUD & INTEGRITY
─────────────────────────────
Suspicious activity rate
Flagged sessions per Arena
Disputed results per Arena
```

### The Single Most Important Ad Metric

**Ad-to-pay conversion rate.** If ad users don't eventually buy coins, the entire ad program is a subsidy with no return. If ≥5% convert, it's highly profitable. Below 3%, reconsider the reward or the cap.

---

## 15. Anti-Cheat

**This is not a future feature. It belongs in MVP.**

### Server Records (per answer)

```
- challenge ID
- player ID
- answer
- correctness
- server timestamp
- response latency
- score
- session ID
- device/session signals
```

### Flag Conditions

```
- Impossible response times (<300ms consistently)
- Automated input patterns
- Suspicious repeated patterns
- Multiple accounts (same device/IP)
- Modified clients
- Challenge leakage (answers known before question shown)
- Abnormal gameplay (perfect scores, inhuman consistency)
```

### Review Process

- High-value winners can be placed into review state before final payout
- For MVP: process everyone instantly, flag suspicious for post-hoc review (don't block results)
- Only act on two signals in MVP: impossible response times and identical answer patterns across sessions

---

## 16. Admin Dashboard

Separate operational interface (not part of the user app).

### Arenas
- Create Arena
- Schedule Arena
- View live Arena
- Cancel Arena
- View results

### Challenges
- Create challenge
- Edit challenge
- Set difficulty
- Set type
- Set correct answer
- Set time limit
- Set status (active/retired/flagged)

### Players
- Search player
- View account
- View Arena history
- View wallet activity
- Flag/suspend

### Finance
- Entries
- Pot totals
- Payouts
- Withdrawals
- Fees
- Reconciliation

### Fraud
- Flagged users
- Suspicious sessions
- Manual review queue

---

## 17. What We Don't Build

This is just as important as what we build.

MVP does NOT include:
- Categories
- Football mode
- Music mode
- Survivor
- Last Man Standing
- Team competition
- Messaging
- Friends
- Social feed
- User-created Arenas
- Avatars
- Seasons
- Achievements
- Complicated XP
- Physical/camera challenges
- Native mobile apps (PWA first)
- Elaborate referral systems
- Streak multipliers
- Variable entry prices (single ₦100 entry for MVP)
- Custom coin purchase amounts (four tiers only)

---

## Appendix: Complete Locked Decisions

| Decision | Value |
|---|---|
| Platform | Mobile web → PWA → app wrapper, same UI |
| Visual language | Dark esports/stadium, green accent |
| Coin ratio | ₦1 = 10 coins |
| Entry price | 1,000 coins (₦100) |
| Arena cycle | 10 min: 3 reg / 0:30 lock / 5 play / 1 results / 0:30 buffer |
| Arenas/hour | 6 |
| Gameplay format | Synchronized sequence (Kahoot-style) |
| Questions per Arena | 25 |
| Time per question | 12s, auto-advance |
| Scoring | 100 × (1 - 0.75 × (response_time / 12)), wrong = 0 |
| Leaderboard updates | After each question (25 beats) |
| Payout model | Tiered decay, top 25% paid |
| Platform cut | 0% (100% entries to pot) |
| Pot display | Hidden during registration, revealed at lock |
| Global leaderboard | Elo-style rating, in Dashboard as toggle |
| Welcome bonus | 1,000 coins (₦100), one free Arena |
| Buy coins | ₦500/₦900/₦1,700/₦4,000 with 0/10/15/20% discounts |
| First purchase | 2X bonus |
| Withdrawal fee | 10% |
| Ad coins | 1 ad → 100 ad coins, 100 ad coins → 20 grind coins |
| Ad daily cap | 5 ads/day = 100 grind coins max |
| Ad revenue model | Profitable (+₦0.25 per ad view) |
| Question bank | 3,000-5,000 curated + procedural generators |
| Stack | Node.js + React PWA + PostgreSQL + Redis |
| Server authority | Server controls all timing, scoring, ranking |
| Anti-cheat | Server records all signals, flags suspicious, post-hoc review |
| Auth | Google OAuth or Phone OTP, verification deferred to withdrawal |

---

*END OF SPECIFICATION*

Generated through collaborative design sessions, October 2026.
