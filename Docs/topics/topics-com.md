# ObjectiveWire (.com) — Topics, Beats & Announcement Calendar

**Domain:** `https://www.objectivewire.com` (`OBJECTWIRE_SITE=main`)  
**Last Updated:** December 9, 2026  
**Purpose:** Track active `.com` beats (Cars, Sports, World Cup, Creators, Tech/Gaming), published anchors, and **Next Milestone / Announcement Dates** so every developing story or product launch gets timely follow-up coverage.

---

## 1. Cars & Automotive Beat (`/cars`)

| Vehicle / Story | Slug | Current Status | Next Milestone / Announcement Date | Next Follow-Up Angle |
|---|---|---|---|---|
| **2028 Genesis GV80 & G80 Hybrids** | `/cars/genesis/gv80-g80-hybrid-debut-2028` | **LIVE** (Nov 22, 2026) | **Q1–Q2 2027** (Official US Pricing & EPA MPG Release; Dealership Arrival Early–Mid 2027) | Official US MSRP, final EPA combined MPG, and trim-by-trim comparison vs. BMW X5 xDrive50e / Mercedes GLE |
| **2027 Genesis GV60 Magma** | `/cars/genesis/gv60-magma-641hp-performance-ev-2027` | **LIVE** (Jul 21, 2026) | **Early 2027** (US Allocation & North American MSRP Announcement) | US pricing, EPA range, and track test vs. Hyundai Ioniq 5 N / BMW i4 M50 |
| **2027 Genesis GV90 Flagship EV** | `/cars/genesis/gv90-flagship-electric-suv-2027` | **LIVE** | **2027 Production Reveal** (Final US Specs & Coach-Door Trim Pricing) | Production interior reveal, battery/charging specs, and Escalade IQ comparison |
| **2027 Aston Martin Valhalla** | `/cars/aston-martin-valhalla-1000hp-mid-engine-hybrid-2027` | **LIVE** (Sep 23, 2026) | **2027 Customer Deliveries** | First-drive performance numbers & US allocation updates |
| **Audi Nuvolari (1,001-HP F1 Hybrid)** | `/cars/audi/nuvolari-1001hp-f1-hybrid-supercar` | **LIVE** (Sep 23, 2026) | **2027 Production Confirmation / Allocation** | Final homologation specs & 499-unit reservation status |
| **2027 Toyota GR GT** | `/cars/toyota/gr-gt/2027` | **LIVE** (Sep 23, 2026) | **2027 US Dealer Pricing & Delivery Window** | Full dyno/track figures and GR GT3 homologation tie-in |

---

## 2. Sports Beat (`/mlb`, `/mls`, `/world-cup`, `/premier-league`, `/golf`)

| Beat / Story | Slug | Current Status | Next Milestone / Announcement Date | Next Follow-Up Angle |
|---|---|---|---|---|
| **Tarik Skubal $450M Mets Contract** | `/mlb/tarik-skubal-450-million-mets-deal-explained` | **LIVE** (Nov 22, 2026) | **Dec 2026 – Feb 2027** (MLB Winter Meetings / CBA Luxury Tax Fallout & Spring Training Report) | How Skubal's deferrals impact Mets CBT payroll & 2027 CBA negotiations |
| **2026 MLS Cup Final Matchup Scenarios** | `/mls/2026-mls-cup-final-matchup-scenarios-hosting-rules` | **LIVE** (Dec 10, 2026) | **Sat Dec 12, 2026** (Conference Finals) & **Fri Dec 18, 2026** (MLS Cup Final) | Lock in the winning Conference Finalists, host stadium, and Dec 18 MLS Cup Final preview & recap |
| **2026 MLS Cup Playoffs Recap & Upsets** | `/mls/2026-mls-cup-playoffs-recap-upsets-bracket` | **LIVE** (Dec 10, 2026) | **Fri Dec 18, 2026** (Post-Final Full Postseason Wrap) | Update full bracket results after Conference Finals & Dec 18 MLS Cup Final |
| **2026 MLS Cup Playoffs & Odds** | `/mls/2026-mls-cup-odds-favorites-predictions` | **LIVE** (Nov 22, 2026) | **Archived / Pre-Playoffs** | Superseded by Matchup Scenarios & Playoffs Recap |
| **2026 FIFA World Cup** | `/world-cup` | **LIVE** | **Ongoing → Post-Tournament 2026/2027 Offseason** | World Cup legacy, host-city economic impact audit, and 2030 cycle preview |
| **Premier League & Golf** | `/premier-league`, `/golf` | **LIVE** | **Weekly / Major Calendar** | Transfer window (Jan 2027) and 2027 PGA Tour opening swing |

---

## 3. Creators, Gaming & Tech Beat (`/creator`, `/video-games`, `/news`)

| Target / Story | Slug / Path | Current Status | Next Milestone / Announcement Date | Next Follow-Up Angle |
|---|---|---|---|---|
| **Fortnite Chapter 6 Season 2** | `/video-games/fortnite` | **LIVE** (Map, Battle Pass, Weapons) | **Next Season Launch / FNCS Majors** | Ranked mode rebalance, Icon Series 2026–2027 collabs, and Festival season updates |
| **GTA 6** | `/video-games` | **LIVE** (Trailer 2 Breakdown) | **Next Rockstar Trailer / Release Window** | Pre-order editions, PC release timeline, and online economy breakdown |
| **Female Creators / YouTubers** | `/creator` | **Backlog** | **On Major Creator Announcements / Controversies** | Tier 1 targets: SSSniperWolf, Pokimane, Alix Earle, Charli D'Amelio, Emma Chamberlain, Valkyrae |
| **AI & Hardware (GPT-5 / RTX 5090)** | `/news` | **Backlog** | **On Official Launch / Earnings** | Model benchmarks, pricing tiers, and developer API impact |

---

## 4. .com Editorial & Registry Workflow

1. **Pick Target:** Choose a story with an upcoming **Milestone Date** above or breaking news in Cars, Sports, or Creators.
2. **Draft Page:** Create `app/<category>/<slug>/page.tsx` using `<NewsArticle>` + `<NewsArticleSchema>` and a 1200x630 thumbnail in `public/thumbnails/`.
3. **Sync & Verify:**
   ```bash
   OBJECTWIRE_SITE=main npx tsx scripts/sync-registry.ts --write
   npx tsc --noEmit
   ```
