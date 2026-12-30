# PlacementPrep

> **Learn easy. Get placed.** — An all-in-one full-stack placement preparation platform combining DSA video courses, a side-by-side online compiler, company-wise prep, SQL & CS Core notes, real-time community chat, and an integrated **AI Tutor chatbot** with automatic multi-provider fallback (**Groq → Gemini → OpenAI**).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dsa--resources.netlify.app-4f46e5?style=for-the-badge)](https://dsa-resources.netlify.app/)
[![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-8.0-512bd4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-EF%20Core%208-cc2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/sql-server)
[![SignalR](https://img.shields.io/badge/Real--Time-SignalR%20WS-0284c7?style=for-the-badge)](https://learn.microsoft.com/aspnet/core/signalr/)

---

## Why PlacementPrep?

Most students preparing for campus placements bounce between YouTube playlists, coding sheets, SQL notes, separate online compilers, and AI chat tabs. **PlacementPrep** unifies everything into one clean, trackable, dark/light-themed workspace so you can go from watching a concept to running code and asking doubts without leaving the page.

---

## Key Features

### 🤖 AI Tutor Chatbot (Multi-Provider Fallback)
- **Floating + Full-Screen Mode** — Compact corner drawer (`390×560px`) or spacious full-view workspace with centered reading column and blurred backdrop (supports `Esc` to exit/close).
- **Automatic Failover Chain:** `Groq (openai/gpt-oss-120b)` → `Google Gemini (gemini-3.5-flash-lite)` → `OpenAI (gpt-4o-mini)`. If one provider hits a rate limit, quota error, or timeout, the backend automatically retries the next.
- **Secure Backend Proxy:** API keys never reach the browser — stored via `dotnet user-secrets` locally or environment variables in production.
- **Context-Aware & XSS-Safe:** Knows the active course, topic, or prep tab you are studying, persists history in `localStorage` (sends the latest 20 messages), and renders bold text, inline code, and fenced code blocks with one-click **Copy** buttons — without `innerHTML`.
- **Protected:** Fixed-window rate limiting (`15 req/min`), strict `user`/`assistant` role allowlist (blocks system-prompt injection), and payload/token caps.

### 🎥 Watch & Code Studio
- Multi-series DSA video courses (**C++**, **Java**, and **Python**) plus a curated **24-video DSA pattern playlist**.
- **Balanced Side-by-Side Workspace** — Watch lectures alongside an embedded **C++ / Java / Python online compiler** with Split/Stack layout toggle, Reset button, and zero awkward blank space under the video.
- **Persistent Navigation Controls** — Course hero, series switcher, "Jump to video" dropdown, Now Playing bar, Mark Watched button, and Previous/Next controls stay accessible while videos play.
- **Lazy Click-to-Load Player** using privacy-enhanced `youtube-nocookie.com` embeds with playback state sync and progress auto-saved in `localStorage`.

### 📚 Placement Prep Hub
- **Company-Wise Prep** (TCS, Infosys, Wipro, EPAM, Zoho, Accenture, and more)
- **Aptitude & Entry-Level Coding**
- **SQL Mastery** & interview cheat sheets
- **CS Core** (OS, DBMS, Computer Networks, OOP)
- **Interactive Quizzes, Flashcards & Daily Rapid Challenge**
- **Readable Multi-Language Solutions** (C++, Java, Python) with clear variable naming (`low`/`high`, `minVal`/`maxVal`, `temp`, `visited`, `lowerHalf`/`upperHalf`) and visual memory walkthroughs.
- **Built-in Study Tools:** Readiness progress tracker, bookmarks, Pomodoro focus timer, global search (`⌘K`), and dark/light theme toggle.

### 💬 Real-Time Community & Auth
- **Live Presence Widget** with multi-tab deduplication (`(userId, sessionId)`), powered by a custom **SignalR JSON Hub Protocol v1** client (no extra Angular npm dependency).
- **Direct Messaging:** Chat requests, accept/decline flow, real-time DMs, typing indicators, read receipts (`✓✓`), block enforcement, and abuse reporting.
- **Production-Grade Auth:** BCrypt password hashing, short-lived JWT access tokens (30 min), refresh token rotation (14 days), automatic `401` refresh interceptor, self-only profile edits, and per-route rate limiting.

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Angular 21 Frontend (Netlify / localhost:4200)"]
    UI["Courses · Prep Hub · Compiler"]
    AIUI["AI Tutor Widget (Compact / Full)"]
    SR["SignalR Client (WS JSON v1)"]
  end

  subgraph API["ASP.NET Core 8 Web API (localhost:5100)"]
    AUTH["UserController (BCrypt + JWT)"]
    CHAT["ChatController + CommunityHub"]
    PRES["PresenceController + CleanupSvc"]
    AIPROXY["AiChatController (/api/ai/*)"]
  end

  DB[("SQL Server\n(EF Core 8)")]
  GROQ["1. Groq\nopenai/gpt-oss-120b"]
  GEM["2. Gemini\ngemini-3.5-flash-lite"]
  OAI["3. OpenAI\ngpt-4o-mini"]

  UI -->|REST + JWT| AUTH
  SR <-->|WSS| CHAT
  AIUI -->|POST /api/ai/chat| AIPROXY
  AUTH --> DB
  CHAT --> DB
  PRES --> DB
  AIPROXY --> GROQ
  GROQ -.->|fallback| GEM
  GEM -.->|fallback| OAI
```

---

## Local Setup

### 1. Frontend (Angular 21)
```bash
cd study-hub
npm install
npm start
```
Open `http://localhost:4200`.

### 2. Backend (ASP.NET Core 8 + SQL Server)
*(If running the backend separately alongside this frontend)*
```powershell
cd backend
dotnet user-secrets init

# Add one or more AI provider keys (never commit keys to Git!)
dotnet user-secrets set "Groq:ApiKey"   "gsk_YOUR_GROQ_KEY"
dotnet user-secrets set "Gemini:ApiKey" "YOUR_GEMINI_KEY"
dotnet user-secrets set "OpenAI:ApiKey" "sk-proj-YOUR_OPENAI_KEY"

dotnet run --launch-profile http
```
- API & SignalR Hub: `http://localhost:5100`
- Health check: `http://localhost:5100/health`
- AI status check: `http://localhost:5100/api/ai/status`
- Swagger UI (Development): `http://localhost:5100/swagger`

### Production Configuration
Inject backend URLs before Angular boots via `window.__PLACEMENTPREP_CONFIG__` in `index.html`:
```html
<script>
  window.__PLACEMENTPREP_CONFIG__ = {
    apiBaseUrl: 'https://your-api-domain.example.com/api',
    hubUrl: 'https://your-api-domain.example.com/hubs/community'
  };
</script>
```
Configure `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `Jwt__SigningKey`, and `Cors__AllowedOrigins` as environment variables on your API host.

---

## Security Highlights
- **Zero client-side secrets** — all LLM keys live strictly on the server (`user-secrets` / env vars).
- **XSS-safe AI rendering** — typed block/inline parser using Angular `{{ }}` interpolation (no `innerHTML`).
- **Role allowlisting & prompt bounds** — blocks fake `system` role injection; caps messages & tokens.
- **JWT identity enforcement** — server derives user identity from token claims, never client payloads.
- **Rate limiting** — fixed-window policies for `auth` (20/m), `presence` (30/m), `chat-requests` (10/m), `chat-messages` (30/m), and `ai-chat` (15/m).
- **BCrypt + Refresh Rotation + Explicit CORS** — no wildcard origins with credentials.

---

## Tech Stack
- **Frontend:** Angular 21, TypeScript 5.9, Standalone Components, Signals, `@defer` lazy loading, RxJS 7.8, Vitest 4.0
- **Backend:** ASP.NET Core 8 Web API, Entity Framework Core 8, SQL Server, SignalR, BCrypt.Net-Next, JWT Bearer
- **AI Providers:** Groq, Google Gemini, OpenAI (via OpenAI-compatible `/chat/completions` proxy)
- **Deployment:** Netlify (Frontend)

---

## Author

Built by **Vashisth Tembhare**
- **Live Site:** [dsa-resources.netlify.app](https://dsa-resources.netlify.app/)
- **GitHub:** [@Vashisth7](https://github.com/Vashisth7)
- **LinkedIn:** [vashisth-tembhare-770937352](https://www.linkedin.com/in/vashisth-tembhare-770937352)
- **Email:** vishaltembhare1432@gmail.com
