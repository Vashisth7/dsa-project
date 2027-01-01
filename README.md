# PlacementPrep

> **Learn easy. Get placed.** — An all-in-one full-stack placement preparation platform combining **245 DSA practice questions across 19 topics** with **3D cue-driven animations & continuous female English voice narration**, an interactive **SQL Server Management Studio (SSMS) step-by-step simulator** + 3 embedded full SQL courses, **CS Core** (3D OS Round Robin + real photo backgrounds for DBMS & Networks + expanded OOP theory), stay-on-site **sandboxed video courses** with a side-by-side online compiler, company-wise prep, real-time SignalR chat with **200 photorealistic die-cut stickers**, **Gmail OTP verification & password reset**, and a config-driven **10-provider AI Tutor** (12h caching & 25/day fair quota).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dsa--resources.netlify.app-4f46e5?style=for-the-badge)](https://dsa-resources.netlify.app/)
[![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-8.0-512bd4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-EF%20Core%208-cc2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/sql-server)
[![SignalR](https://img.shields.io/badge/Real--Time-SignalR%20WS-0284c7?style=for-the-badge)](https://learn.microsoft.com/aspnet/core/signalr/)

<p align="center">
  <img src="./docs/demo.gif" alt="PlacementPrep — Voice-Synced DSA Visualizer Demo" width="900" />
</p>

---

## Why PlacementPrep?

Most students preparing for campus placements bounce between YouTube playlists, coding sheets, SQL notes, separate online compilers, peer chat apps, and AI chat tabs. **PlacementPrep** unifies everything into one fast, layered-glass, dark/light-themed workspace so you can learn a concept visually, hear it explained step by step, run code side by side, chat with peers, and ask doubts without ever leaving the site.

**Top Navigation Order:** `Home` → `DSA` → `Companies` → `Aptitude` → `Coding` → `SQL` → `CS Core` → `Quiz`

---

## Key Features

### 🧠 19-Topic 3D Cue-Driven DSA Studio & Hardened English Voice Narrator
- **Reusable `CueEngine` + `<dsa-concept-visualizer />`** — Framework-agnostic timeline engine (`src/app/core/services/cue-engine.ts`) driving declarative 3D presets (`src/app/data/concept-cues.ts`) with zero hard-coded DOM IDs.
- **Real Data-Structure Visualizers (Upgrading One Topic at a Time)** — Dedicated reusable SVG **Binary Tree Visualizer** (single & dual trees with node/edge highlights, annotations, and traversal order strips for all 10 Tree questions) and **Stack & Queue Visualizer** (vertical LIFO stack with `top`, linked-list stack, horizontal FIFO queue with `front`/`rear`, two-stack queue, and circular queue ring buffer with `% 3` wrap-around for all 10 Stack & Queue questions), alongside the 3D isometric cube stage for arrays/strings/sorting/etc.
- **245 Interactive Question Walkthroughs** — Every question renders its own unique title and parsed input data (no generic fallback leaks), word-triggered arc-crossing swap animations (e.g., `str-1` Reverse String, `arr-3` Reverse Array, `str-6` Remove Duplicates, `arr-4` Second Largest, `srch-5` Peak Element), synced live mini cube strip inside the code panel, sticky `◀ Step X` badges, **Approach / Why It Works / Edge Cases**, and **Main Line Explained (`What happens` + `How & why`)** cards.
- **Hardened English Voice Narrator (`VoiceNarratorService`)** — Prefers natural female English voices (falling back gracefully to any available English voice so speech never goes silent on devices without one), hardened against Chromium/Edge speech hangs with strong utterance references, `60ms` conditional cancel→speak delay, single-settle callbacks, stall watchdog auto-recovery, and gentle `pause()/resume()` keepalive on long sentences. Speed selector: `0.75× / 1× / 1.25×`.

### ⛁ SQL Mastery — Dark SSMS Simulator + 3 Full Embedded Courses
- **Free SQL Video Courses (Stay-On-Site):** Three full MySQL/SQL courses embedded right above the SQL sheet via the sandboxed `<youtube-video-player />`:
  1. **SQL One Shot using MySQL (3 Hours)** — *Apna College* (`Hindi / Hinglish`)
  2. **SQL Course for Beginners [Full Course]** — *Programming with Mosh* (`English`)
  3. **SQL Full Course in Hindi** — *CodeWithHarry* (`Hindi`)
- **All 50 SQL Questions with `<dsa-sql-ssms-player />`:**
  - **Basics First** card explaining SQL behavior before running the query.
  - Authentic dark **SQL Server Management Studio (SSMS)** window: Object Explorer (`PlacementPrepDb → Tables` with comments & CTE aliases stripped cleanly), yellow `SQLQuery1.sql ●` tab, syntax highlighting (zero `innerHTML`), and orange status bar.
  - **`▶ Execute + Voice (F5)`** smoothly types the query, speaks a brief intro, then steps through the real logical execution order (`FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `TOP / LIMIT`, or `PARSE → PLAN → EXECUTE → COMMIT` for DDL/DML).
  - Live SQL line highlighting with amber left bar, sticky **`◀ Step X · CLAUSE`** badge, dimmed inactive lines, **`Running line:`** code chip, transforming Results grid, and `0.75× / 1× / 1.25×` voice speed controls.

### ◎ CS Fundamentals — OS, DBMS, Networks & Expanded OOP Theory
- **OS (`19` concepts):**
  - **CPU Scheduling (`os-cpu-scheduling`):** Interactive **Round Robin (`q = 2ms`)** simulator with 3D extruded process cubes (`P1`–`P4`) moving across **Ready Queue (RAM)**, **CPU Core**, and **Completed** trays + **Live Gantt Chart (`0ms → 14ms`)**.
  - **18 Topic-Specific OS Stages:** Dedicated flat-vector SVG hardware/system visuals for every concept (e.g., **File Systems & Inodes**, **Deadlock**, **Booting Process**, **RAID Levels**, **Paging & TLB**, **Banker's Algorithm**, **Cache Hierarchy**, etc.) with clickable cards, gliding pills, and live wrapper trays.
- **DBMS (`15` concepts) & Networks (`19` concepts):** Full-bleed **real 16:9 dark editorial photographs** bundled locally in `public/images/cs/` (`dbms-server-room.jpg`, `dbms-schema-monitor.jpg`, `dbms-index-analytics.jpg`, `net-switch-rack.jpg`, `net-global-fiber.jpg`, `net-security-padlock.jpg`) with frosted glass step overlays, clickable step tabs, chips, and voice narration.
- **OOP (`15` concepts) — Theory-Only Deep Guides:** Zero voice bars or visual clutter — expanded, interview-ready summaries, 6–7 key points per concept, comparison tables, code snippets, and multiple Q&As.

### 🎥 Stay-On-Site Sandboxed Video Player (DSA & SQL)
- Multi-series DSA video courses (**C++**, **Java**, and **Python**) paired with a side-by-side online compiler (Split/Stack toggle, progress saved in `localStorage`).
- **No external YouTube exits:** Removed all `"Open on YouTube"` and `"Watch on YouTube"` links across DSA and SQL — clicking course cards switches videos right inside the embedded player.
- **Sandboxed `youtube-nocookie.com` iframe:** Uses `sandbox="allow-scripts allow-same-origin allow-presentation"` (no `allow-popups` or `allow-top-navigation`), `rel=0` (same-channel suggestions only), and **unmounts the iframe on video end** to show a custom **VIDEO COMPLETE** screen (`↺ Replay video` + **`Next course →`** / `Next video →`).

### 📚 Placement Prep Hub & Clean Card UI
- **Unified `Explain` CTA** across Entry-Level Coding (`50`), SQL Mastery (`50`), and CS Fundamentals (`68`) — one clean purple-indigo button opens the full explanation (voice + visual/simulator/code/theory) with zero distracting Notes clutter.
- **Company-Wise Prep** (TCS, Infosys, Wipro, EPAM, Zoho, Accenture, and more), **Aptitude Round**, **Quick Quiz & Flashcards**, **Daily Rapid Challenge**, bookmarks, Pomodoro focus timer, global search (`⌘K`), and dark/light theme toggle.

### 🤖 AI Tutor Chatbot (Config-Driven 10-Provider Chain + Cache + Quota)
- **Floating + Full-Screen Mode** — Compact corner drawer or spacious full-view workspace (`Esc` to exit/close).
- **Ordered Failover Chain:** Groq → Gemini → Cerebras → OpenRouter → Mistral → DeepSeek → Together *(optional)* → xAI → Claude (native `/v1/messages`) → OpenAI.
- **`[Authorize]` JWT Protection**, thread-safe **25 messages/user/UTC day** quota (`cached` & `failed` cost 0), **12h SHA-256 response cache**, sliding 8-message context, `15 req/min` rate limiting, and XSS-safe typed Angular rendering (zero `innerHTML`).

### 💬 Real-Time Community, Auth & Gmail OTP
- **SignalR JSON Hub Protocol v1** live presence widget and direct messaging (requests, typing indicators, read receipts, block/report).
- **WhatsApp-Style Chat Keyboard** with ~108 emojis, 8 DSA quick replies, and **200 photorealistic die-cut stickers** (64 local WebP portraits, `259.1 KB` total) + persistent `★ My Favorites`.
- **BCrypt + JWT (30 min) + Refresh Rotation (14 days)**, strict `@gmail.com` OTP verification & password reset (`dbo.EmailOtps`, SHA-256 hashed 6-digit OTPs, 10m expiry, 5 attempts, 60s cooldown), and full session revocation on reset.

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Angular 21 Frontend (Azure SWA / localhost:4200)"]
    DSA["245 DSA Questions\nCueEngine · 3D Cubes · Voice"]
    SQL["SQL Mastery (50 + 3 Videos)\nSSMS Step-by-Step Simulator"]
    CS["CS Core (68 Concepts)\n3D OS · Real Photos · OOP Theory"]
    VID["Sandboxed YouTube Player\n(rel=0 · custom end screen)"]
    AIUI["AI Tutor Widget\n(8 msgs · X/25 left)"]
    CHATUI["SignalR Chat + 200 Stickers"]
  end

  subgraph API["ASP.NET Core 8 Web API (localhost:5100)"]
    AUTH["UserController\n(BCrypt · JWT · OTP · Reset)"]
    CHAT["ChatController + CommunityHub"]
    AIPROXY["AiChatController ([Authorize])\n12h IMemoryCache · 25/day UTC"]
  end

  DB[("SQL Server Express\nEF Core 8 · EmailOtps")]
  CHAIN["10-Provider Config Chain\nGroq · Gemini · Cerebras · OpenRouter\nMistral · DeepSeek · Together* · xAI\nClaude (Anthropic) · OpenAI"]

  Client -->|REST + JWT| AUTH
  CHATUI <-->|WSS| CHAT
  AIUI -->|POST /api/ai/chat| AIPROXY
  AUTH --> DB
  CHAT --> DB
  AIPROXY --> CHAIN
```

---

## Local Setup

### 1. Frontend (Angular 21)
```bash
npm install
npm start
```
Open `http://localhost:4200`.

To verify a local build offline (without Google Fonts network inlining):
```bash
npm run build -- --configuration development
```

### 2. Backend (ASP.NET Core 8 + SQL Server)
*(Run separately alongside this frontend repo)*
```powershell
cd backend
dotnet user-secrets init

# Add one or more AI provider keys (never commit keys to Git!)
dotnet user-secrets set "Groq:ApiKey"       "YOUR_GROQ_KEY"
dotnet user-secrets set "Gemini:ApiKey"     "YOUR_GEMINI_KEY"
dotnet user-secrets set "Cerebras:ApiKey"   "YOUR_CEREBRAS_KEY"
dotnet user-secrets set "OpenRouter:ApiKey" "YOUR_OPENROUTER_KEY"
dotnet user-secrets set "Mistral:ApiKey"    "YOUR_MISTRAL_KEY"
dotnet user-secrets set "DeepSeek:ApiKey"   "YOUR_DEEPSEEK_KEY"
dotnet user-secrets set "xAI:ApiKey"        "YOUR_XAI_KEY"
dotnet user-secrets set "Claude:ApiKey"     "YOUR_CLAUDE_KEY"
dotnet user-secrets set "OpenAI:ApiKey"     "YOUR_OPENAI_KEY"

# Gmail SMTP for OTP verification & Forgot Password (dev mode logs code if unset)
dotnet user-secrets set "Smtp:Username"  "YOUR_GMAIL@gmail.com"
dotnet user-secrets set "Smtp:FromEmail" "YOUR_GMAIL@gmail.com"
dotnet user-secrets set "Smtp:Password"  "YOUR_16_CHAR_APP_PASSWORD"

dotnet run --launch-profile http
```
- API & SignalR Hub: `http://localhost:5100`
- Health check: `http://localhost:5100/health`
- AI status / usage: `http://localhost:5100/api/ai/status` · `http://localhost:5100/api/ai/usage`
- Swagger UI (Development): `http://localhost:5100/swagger`

### Production Hosting Configuration (Azure Static Web Apps)
Runtime API URLs are configured via `public/config.js` (`window.__PLACEMENTPREP_CONFIG__`), with SPA fallback routing in `public/staticwebapp.config.json`:
```js
window.__PLACEMENTPREP_CONFIG__ = {
  apiBaseUrl: 'https://your-api-domain.example.com/api',
  hubUrl: 'https://your-api-domain.example.com/hubs/community'
};
```
Configure `Jwt__SigningKey`, `Smtp__Username`, `Smtp__Password`, `Cors__AllowedOrigins`, and provider env vars on your backend host.

---

## Security Highlights
- **Zero client-side secrets** — AI keys, SMTP credentials & JWT signing keys stay strictly server-side.
- **XSS-safe rendering** — SQL syntax highlighting, AI markdown, and code blocks render through typed Angular arrays + `{{ }}` interpolation (zero `innerHTML`).
- **Sandboxed video embeds** — `youtube-nocookie.com` iframes with `sandbox="allow-scripts allow-same-origin allow-presentation"`, `rel=0`, and custom end screens keeping students on your site.
- **OTP, Auth & Rate limiting** — BCrypt hashes, SHA-256 OTPs, refresh-token rotation + revocation on reset, EF Core parameterized queries, explicit CORS allowlist, and fixed-window rate limits (`auth` 20/m, `presence` 30/m, `chat-requests` 10/m, `chat-messages` 30/m, `ai-chat` 15/m).

---

## Tech Stack
- **Frontend:** Angular 21, TypeScript 5.9, Standalone Components, Signals, `@defer` lazy loading, RxJS 7.8, Web Speech API (English female voices), Vitest 4.0
- **Backend:** ASP.NET Core 8 Web API, Entity Framework Core 8, SQL Server Express, SignalR (JSON v1), `IMemoryCache`, `BCrypt.Net-Next`, JWT Bearer, Gmail SMTP
- **Assets & Config:** 6 local dark editorial DBMS/Networks photographs (`public/images/cs/`), 64 local WebP sticker portraits (`259.1 KB` powering 200 stickers), Azure Static Web Apps config (`public/staticwebapp.config.json`)

---

## Author

Built by **Vashisth Tembhare**
- **Live Site:** [dsa-resources.netlify.app](https://dsa-resources.netlify.app/)
- **GitHub:** [@Vashisth7](https://github.com/Vashisth7)
- **LinkedIn:** [vashisth-tembhare-770937352](https://www.linkedin.com/in/vashisth-tembhare-770937352)
- **Email:** vishaltembhare1432@gmail.com
