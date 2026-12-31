# PlacementPrep

> **Learn easy. Get placed.** — An all-in-one full-stack placement preparation platform combining **19 animated DSA topic concepts** with Indian-accent voice narration, video courses with a side-by-side online compiler, company-wise prep, SQL & CS Core notes, real-time SignalR chat with **200 photorealistic die-cut stickers**, **Gmail OTP verification & password reset**, and a config-driven **10-provider AI Tutor** (9 active keys, native Claude adapter, 12h caching & 25/day fair quota).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dsa--resources.netlify.app-4f46e5?style=for-the-badge)](https://dsa-resources.netlify.app/)
[![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-8.0-512bd4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-EF%20Core%208-cc2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/sql-server)
[![SignalR](https://img.shields.io/badge/Real--Time-SignalR%20WS-0284c7?style=for-the-badge)](https://learn.microsoft.com/aspnet/core/signalr/)

---

## Why PlacementPrep?

Most students preparing for campus placements bounce between YouTube playlists, coding sheets, SQL notes, separate online compilers, peer chat apps, and AI chat tabs. **PlacementPrep** unifies everything into one fast, layered-glass, dark/light-themed workspace so you can learn a concept visually, hear it explained naturally, run code side-by-side, chat with peers, and ask doubts without leaving the page.

---

## Key Features

### 🤖 AI Tutor Chatbot (Config-Driven 10-Provider Chain + Cache + Quota)
- **Floating + Full-Screen Mode** — Compact corner drawer (`390×560px`) or spacious full-view workspace with centered reading column and blurred backdrop (supports `Esc` to exit/close).
- **Config-Driven Automatic Failover:** Ordered JSON `AiProviders` array (zero repetitive `if` blocks) supporting **OpenAI-compatible** (`max_tokens`), **OpenAI** (`max_completion_tokens`), and native **Anthropic Claude** (`/v1/messages`, `x-api-key`) formats:
  1. **Groq** (`openai/gpt-oss-120b`) → 2. **Gemini** (`gemini-3.5-flash-lite`) → 3. **Cerebras** (`llama-3.3-70b`) → 4. **OpenRouter** (`deepseek/deepseek-r1:free`) → 5. **Mistral** (`mistral-small-latest`) → 6. **DeepSeek** (`deepseek-chat`) → 7. **Together** *(optional)* → 8. **xAI** (`grok-3-mini`) → 9. **Claude** (`claude-3-5-haiku-latest`) → 10. **OpenAI** (`gpt-4o-mini`).
- **Built for 200+ Students:**
  - **`[Authorize]`** JWT protection on `POST /api/ai/chat` & `GET /api/ai/usage` (`GET /api/ai/status` stays public).
  - **Fair Daily Quota:** Thread-safe **25 messages/user/UTC day** cap (`ConcurrentDictionary` lock + `IMemoryCache`). Live `X / 25 left today · Provider` badge in the header. **Cached & failed calls cost 0 quota.**
  - **12-Hour Response Cache:** Single-turn DSA questions are SHA-256 keyed in `IMemoryCache` — repeated questions return instantly at **0 tokens**.
  - **Token Discipline:** Sliding context sends the latest **8 messages** (40 stored locally in `localStorage`, ~60% input token savings), max **2,000 output tokens** (clamped `256..4096`), 4,000 chars/msg, and `15 req/min` rate limiting.
- **Secure & XSS-Safe:** Keys never reach the browser (`dotnet user-secrets` / env vars), strict `user`/`assistant` role allowlist blocks system-prompt injection, and markdown/code blocks render via typed arrays + Angular `{{ }}` interpolation (zero `innerHTML`).

### 🧠 19-Topic Visual DSA Studio & Indian-Accent Voice Narrator
- **19 Unique Animated Topic Concepts** (Arrays, Strings, Recursion, Searching, Sorting, Hashing, Two Pointers, Sliding Window, Prefix Sum, Bit Manipulation, Math Basics, Matrix, Linked List, Stack & Queue, Trees, Graphs, Dynamic Programming, Greedy, Heap/PQ) — each with a concrete worked SVG/CSS example shown once at the top of the topic.
- **Beginner-First Copy:** Rewritten **Strings** mental model (*"numbered boxes 0, 1, 2 like a letter train"*) introducing technical terms like immutability and `StringBuilder` only after the core idea clicks.
- **245+ Interactive Question Walkthroughs** — Dynamically parses `sampleInput` arrays, strings, and targets straight into animated step traces synced with C++, Java, and Python code (no duplicate topic intro inside individual questions).
- **Zero-Dropdown Indian-Accent Voice (`VoiceNarratorService`):** Uses the browser-native Web Speech API locked strictly to 1st-language **Indian English (`en-IN`)** and **Hindi (`hi-IN`)** voices with **no foreign-accent fallback** (auto-falls back to timed captions if unavailable). Simple **`EN | Hinglish`** toggle + speed control (`0.75×–1.45×`), persisted in `localStorage`.
- **Visual Polish:** 8-point spacing grid, layered translucent glass (`backdrop-filter: blur`), and subtle indigo/cyan ambient radial lighting.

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
- **Readable Multi-Language Solutions** (C++, Java, Python) with clear variable naming (`low`/`high`, `minVal`/`maxVal`, `temp`, `visited`, `lowerHalf`/`upperHalf`).
- **Built-in Study Tools:** Readiness progress tracker, bookmarks, Pomodoro focus timer, global search (`⌘K`), and dark/light theme toggle.

### 💬 Real-Time Community, WhatsApp-Style Keyboard & 200 Die-Cut Stickers
- **Live Presence Widget** with multi-tab deduplication (`(userId, sessionId)`), powered by a custom **SignalR JSON Hub Protocol v1** client (no extra Angular npm dependency).
- **Direct Messaging:** Chat requests, accept/decline flow, real-time DMs, typing indicators, read receipts (`✓✓`), block enforcement, and abuse reporting.
- **WhatsApp-Style Chat Keyboard:** Multi-line composer (`Enter` sends, `Shift+Enter` newline), morphing `👍` ↔ `➤` send button, search, `⌫` backspace, ~108 emojis, 8 DSA quick replies, and **200 photorealistic white die-cut meme cat & animal stickers** (8 categories × 25) powered by **64 local WebP portraits (`259.1 KB` total)**.
- **Zero DB Migration Sticker Protocol:** Transmitted as `[[STICKER:id|imageUrl|label|caption]]` (backward compatible with legacy emoji tokens) with a persistent **`★ My Favorites`** section saved in `localStorage`.

### 🔐 Authentication, Gmail OTP Verification & Password Reset
- **BCrypt** password hashing, short-lived **JWT access tokens (30 min)**, **refresh token rotation (14 days)**, and automatic `401` refresh interceptor.
- **Real Gmail Verification & Forgot Password:** Strict `@gmail.com` validation (canonicalizes dots/`+tag`), **`EmailService`** (Gmail SMTP, auto-strips spaces from App Passwords), and **`dbo.EmailOtps`** table storing **SHA-256 hashed 6-digit OTPs** with 10-minute expiry, max 5 attempts, and 60-second resend cooldown.
- **Full Session Revocation on Reset:** `POST /api/User/reset-password` updates the BCrypt hash, marks `EmailVerified = true`, and revokes all active refresh tokens immediately.
- **Autofill Fix:** Prevents browsers from autofilling Gmail into the `UNIQUE USERNAME` signup input (`autocomplete="nickname"` + `@` hint + 1-click suggestion chip).

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Angular 21 Frontend (Netlify / localhost:4200)"]
    UI["19 Topic Visuals · Voice (en-IN/hi-IN)\nCourses · Prep Hub · Compiler"]
    CHATUI["WhatsApp Keyboard\n200 WebP Stickers (259 KB)"]
    AIUI["AI Tutor Widget\n(8 msgs · X/25 left)"]
    SR["SignalR Client (WS JSON v1)"]
  end

  subgraph API["ASP.NET Core 8 Web API (localhost:5100)"]
    AUTH["UserController\n(BCrypt · JWT · OTP · Reset)"]
    SMTP["EmailService\n(Gmail SMTP)"]
    CHAT["ChatController + CommunityHub"]
    PRES["PresenceController + CleanupSvc"]
    AIPROXY["AiChatController ([Authorize])\n12h IMemoryCache · 25/day UTC"]
  end

  DB[("SQL Server Express\nEF Core 8 · EmailOtps")]
  GMAIL["smtp.gmail.com:587"]
  CHAIN["10-Provider Config Chain\nGroq · Gemini · Cerebras · OpenRouter\nMistral · DeepSeek · Together* · xAI\nClaude (Anthropic) · OpenAI"]

  UI -->|REST + JWT| AUTH
  AUTH --> SMTP --> GMAIL
  CHATUI --> SR
  SR <-->|WSS| CHAT
  AIUI -->|POST /api/ai/chat| AIPROXY
  AUTH --> DB
  CHAT --> DB
  PRES --> DB
  AIPROXY --> CHAIN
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

> **SQL Server Express tip:** In local dev, `appsettings.Development.json` can connect via Named Pipes (`Server=np:\\.\pipe\MSSQL$SQLEXPRESS\sql\query;...`) if `SQLBrowser` is disabled (prevents Error 26).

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
Configure `Jwt__SigningKey`, `Smtp__Username`, `Smtp__Password`, `Cors__AllowedOrigins`, and provider env vars (`GROQ_API_KEY`, `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, etc.) on your API host.

---

## Security Highlights
- **Zero client-side secrets** — all AI keys, SMTP credentials & JWT signing keys stay strictly server-side (`user-secrets` / env vars).
- **XSS-safe AI rendering** — typed block/inline parser using Angular `{{ }}` interpolation (zero `innerHTML` / `bypassSecurityTrust*`).
- **Role allowlisting, Auth & Daily Cap** — `[Authorize]` + 25/day UTC quota + 12h cache + strict `user`/`assistant` role allowlist.
- **OTP & Auth hardening** — BCrypt password hashes, SHA-256 hashed 6-digit OTPs (10m expiry, 5-try cap, 60s cooldown), refresh-token rotation & full revocation on password reset.
- **SQLi, IDOR & Rate limiting** — parameterized EF Core 8 queries, JWT-derived identity checks, bidirectional block enforcement, explicit CORS allowlist, and fixed-window rate limits (`auth` 20/m, `presence` 30/m, `chat-requests` 10/m, `chat-messages` 30/m, `ai-chat` 15/m).

---

## Tech Stack
- **Frontend:** Angular 21, TypeScript 5.9, Standalone Components, Signals, `@defer` lazy loading, RxJS 7.8, Web Speech API (`en-IN`/`hi-IN`), Vitest 4.0
- **Backend:** ASP.NET Core 8 Web API, Entity Framework Core 8, SQL Server Express, SignalR (JSON v1), `IMemoryCache`, `BCrypt.Net-Next`, JWT Bearer, Gmail SMTP
- **AI Providers:** Config-driven 10-provider chain (Groq, Gemini, Cerebras, OpenRouter, Mistral, DeepSeek, Together*, xAI, Claude/Anthropic, OpenAI)
- **Assets & Deployment:** 64 local WebP sticker portraits (259.1 KB) powering 200 stickers · Netlify (Frontend)

---

## Author

Built by **Vashisth Tembhare**
- **Live Site:** [dsa-resources.netlify.app](https://dsa-resources.netlify.app/)
- **GitHub:** [@Vashisth7](https://github.com/Vashisth7)
- **LinkedIn:** [vashisth-tembhare-770937352](https://www.linkedin.com/in/vashisth-tembhare-770937352)
- **Email:** vishaltembhare1432@gmail.com
