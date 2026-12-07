# AlgoQuest Web

Interactive Data Structures & Algorithms (DSA) learning platform built with **React + Vite**, sharing the centralized **PHP + MySQL** backend (`algoquest_backend`) with the AlgoQuest Android app and powered by the **Python Flask + Ollama (`qwen3:4b`)** AI tutor.

---

## 1. Project Overview

AlgoQuest Web brings the Android learning experience to desktop and mobile browsers:
- **Quest Map & 65-Topic DSA Catalogue**: 7 progressive Adventure Roadmap chapters, all 65 DSA Catalogue subtopics across 12 categories with difficulty filters and completion sync, plus curated Web Learning Resources.
- **Interactive Lesson Player**: Reading theory, synchronized Visualizer activities, and Mastery Check quizzes.
- **Visualizer Lab (65 Scenarios)**: 65 interactive DSA visualization scenarios across 12 categories with specialized renderers (`ARRAY`, `SEARCH`, `SORT`, `STRING`, `FLOWCHART`, `LINKED_LIST`, `STACK`, `QUEUE`, `RECURSION`, `TREE`, `GRAPH`, `GREEDY`, `DP_TABLE`), `Kotlin`/`Python`/`Java` templates, playback controls (`Initialize`, `Randomize`, `Prev`, `Play`/`Pause`, `Reset`, `0.5x`–`2x`), and an **Inline Ask AI** slide-over drawer.
- **Quiz Hub**: 20 DSA topics × 3 difficulty tiers (`easy`, `medium`, `hard`), elapsed-time tracking, per-question validation, question navigator, and attempt history.
- **AI Ally**: Streaming Qwen3:4b tutor with Markdown + code block rendering, persistent MySQL chat sessions, and live Visualizer Lab context handoff.

---

## 2. Technology Stack

- **Web Frontend**: React 19, Vite 8, React Router DOM 7, Lucide React
- **Android App**: Kotlin + Jetpack Compose (`C:\Users\SCAD LAB\AndroidStudioProjects\MyApplication`)
- **Backend REST API**: PHP (`C:\xampp\htdocs\algoquest_backend`)
- **Database**: MySQL (`algoquest_db`)
- **AI Backend**: Python Flask (`C:\Users\SCAD LAB\AlgoQuestAI\api.py`, port `5001`) + Ollama `qwen3:4b` (CPU mode, `num_gpu: 0`, `think: false`)

---

## 3. System Architecture

```text
React Web App (localhost:5173)  ──┐
                                  ├──▶  PHP REST API (localhost/algoquest_backend) ──▶ MySQL (algoquest_db)
Android App (Kotlin / Compose)  ──┘
                                  │
                                  └──▶  Python Flask AI (127.0.0.1:5001) ──▶ Ollama (qwen3:4b @ 127.0.0.1:11434)
```

---

## 4. Folder Structure (`algoquest-web/src`)

```text
src/
├── components/
│   ├── ai/MarkdownMessage.jsx          # Markdown + fenced code block renderer (<think> stripped)
│   ├── common/StateFeedback.jsx        # LoadingState, ErrorState, EmptyState
│   ├── navigation/AppShell.jsx         # Persistent collapsible left sidebar, mobile hamburger drawer & bottom nav
│   └── visualizer/VisualizerStage.jsx  # Category-specific visualizers (Tree, Graph, Stack, Queue, DP, etc.)
├── context/AuthContext.jsx             # Auth state, token restore, refreshUser()
├── data/
│   ├── dsaCatalogue.js                 # 65 DSA Catalogue subtopics across 12 categories
│   └── lessonContent.js                # Structured reading lessons
├── pages/
│   ├── Home.jsx, DailyQuest.jsx, QuestMap.jsx, LessonPlayer.jsx
│   ├── QuizHub.jsx, Quiz.jsx
│   ├── VisualizerLab.jsx, AIAlly.jsx
│   ├── Profile.jsx, Login.jsx, Register.jsx, ForgotPassword.jsx
├── styles/
│   ├── theme.css                        # Futuristic Dark (#0B1020/#151C30/#7657F6/#28C7D9) & Light theme tokens
│   └── global.css                       # Shared cards, buttons, inputs, badges, progress bars, modals, grids
├── utils/
│   ├── dailyQuest.js                    # Date-rotated 4-step Daily Quest catalog & per-user persistence
├── services/
│   ├── api.js, authService.js, dashboardService.js
│   ├── learningService.js, quizService.js, profileService.js, aiService.js
├── styles/ (theme.css, global.css)     # Dark & Light theme CSS variables
└── utils/
    ├── visualizerEngine.js             # Unified 65-scenario registry + slug aliases
    ├── codeTemplates.js                # Kotlin, Python, Java templates
    └── visualizer/                     # 6 modular category generator files
```

---

## 5. Android vs. Web Feature Comparison

| Feature | Android | Web | Implementation Status | Verification Status | Remaining Work |
|---|---|---|---|---|---|
| Auth (Login / Register / Logout) | `LoginScreen`, `CreateAccountScreen` | `Login.jsx`, `Register.jsx`, `AppShell.jsx` | COMPLETED | Verified | None |
| Forgot / Reset Password | `ForgotPasswordScreen` | `ForgotPassword.jsx` | COMPLETED | Build verified | Live email/SMTP test depends on XAMPP mail config |
| Dashboard (XP, Streak, Quests) | `HomeScreen` | `Home.jsx` | COMPLETED | Browser verified | None |
| Quest Map (7 Chapters) | `QuestMapScreen` | `QuestMap.jsx` | COMPLETED | Browser verified | None |
| 65-Topic DSA Catalogue | `DsaTopicCatalogueRepository` | `QuestMap.jsx` + `dsaCatalogue.js` | COMPLETED | Browser verified | None |
| Web Learning Resources | `LearningResourcesScreen` | `QuestMap.jsx` (Web Resources tab) | COMPLETED | Browser verified | None |
| Visualizer Lab (65 Scenarios) | `DsaVisualizationRegistry` (65) | `visualizerEngine.js` (65) + `VisualizerStage.jsx` | COMPLETED | 65/65 automated + browser spot-check | None |
| Inline Visualizer AI (5 Actions) | `AlgorithmVisualizerScreen` sheet | `VisualizerLab.jsx` slide-over drawer | COMPLETED | All 12 Step 3 E2E tests passed | None |
| AI Ally & Persistent Sessions | `QuestAiChatScreen` | `AIAlly.jsx` + `aiService.js` | COMPLETED | Browser verified | None |
| Quiz Hub & Topic Quizzes | `QuizHubScreen`, `QuizScreen` | `QuizHub.jsx`, `Quiz.jsx` | COMPLETED | Browser verified | None |
| Profile & Theme Toggle | `ProfileScreen`, `SettingsScreen` | `Profile.jsx` + `theme.css` | COMPLETED | Browser verified | Avatar upload not implemented in Android or PHP |
| OS Local Alarm Reminders | `ReminderScheduler` (`AlarmManager`) | N/A (Browser) | NOT APPLICABLE | — | Native Android OS feature |

---

## 6. API & Database Integration

- **PHP REST API** (`VITE_API_BASE_URL`, default `http://localhost/algoquest_backend/api/index.php?route=`):
  - Auth: `auth/login`, `auth/register`, `auth/forgot-password`, `auth/reset-password`, `auth/me`, `auth/logout`
  - Dashboard & Learning: `dashboard`, `topics`, `topics/{id}`, `lessons/{id}/complete`, `catalogue/progress`, `catalogue/lessons/complete`, `algorithms`, `learning-resources/topics`, `learning-resources`
  - Quizzes: `quizzes/topics`, `quizzes/topic/{slug}`, `quizzes/topic/{id}/answer`, `quizzes/topic/{id}/submit`, `quizzes/history`, `quizzes/lesson/{lessonId}`
  - Profile & AI Sessions: `profile`, `ai/chat`, `ai/history`, `ai/sessions`, `ai/sessions/{id}`, `ai/sessions/{id}/messages`
- **Shared MySQL Database (`algoquest_db`)**: All accounts, XP, streaks, chapter/catalogue completions, quiz attempts, and AI chat sessions are stored in the same MySQL tables used by Android.

---

## 7. AI Model & Grounding Architecture

- **Flask Backend (`C:\Users\SCAD LAB\AlgoQuestAI\api.py`)** on `http://127.0.0.1:5001`:
  - Endpoints: `GET /health`, `POST /chat`, `POST /chat/stream` (SSE).
  - Model: Ollama `qwen3:4b` on CPU (`num_gpu: 0`, `think: false`).
  - **Grounding Architecture**: `api.py` does **not** use ChromaDB or a vector database; instead it uses `AlgorithmVerifier` deterministic rule/regex topic & intent classification, live `visualizer_context` prompt injection (`[LIVE VISUALIZER LAB CONTEXT]`), Python algorithm simulations, `COMPLEXITY_MAP`, and `verify_and_fix_response()` post-processing.

---

## 8. Installation, Environment Variables & Execution

1. **Install dependencies**:
   ```bash
   cd "C:\Users\SCAD LAB\Desktop\algoquest-web"
   npm install
   ```
2. **Environment variables** (`.env`):
   ```env
   VITE_API_BASE_URL=http://localhost/algoquest_backend/api/index.php?route=
   VITE_AI_API_BASE_URL=http://127.0.0.1:5001
   ```
3. **Start required services**:
   - Start Apache & MySQL in **XAMPP**.
   - Start Ollama (`ollama serve`, with `qwen3:4b` pulled).
   - Start Flask AI server:
     ```bash
     cd "C:\Users\SCAD LAB\AlgoQuestAI"
     venv\Scripts\python.exe api.py
     ```
   - Start React Web dev server:
     ```bash
     cd "C:\Users\SCAD LAB\Desktop\algoquest-web"
     npm run dev
     ```

---

## 9. Production Build & Deployment

```bash
cd "C:\Users\SCAD LAB\Desktop\algoquest-web"
npm run build
```
Outputs optimized code-split static assets into `dist/` (deployable to Apache, Nginx, Vercel, or Netlify; ensure `VITE_API_BASE_URL` and `VITE_AI_API_BASE_URL` point to your target hosts and CORS is configured accordingly).

---

## 10. Testing & Verification Summary

- **Python Backend Unit Tests (`pytest test_algorithm_verifier.py -q`)**: `96 passed`
- **Live Flask `/chat` & `/chat/stream` Integration Tests**: `16 passed`
- **Step 3 Inline Visualizer AI Browser E2E**: `12 passed` (Binary Search, 5 quick actions, step updates, follow-ups, drawer state, Stack PUSH/POP, Continue in AI Ally, loading/error/retry/Markdown)
- **All 65 Visualizer Scenarios Automated Check**: `65` scenarios across `12` categories, `0` failures (`Kotlin`/`Python`/`Java` templates verified)
- **Browser Navigation & Feature Verification (`http://localhost:5173`)**: Verified Home (`hanoofa` live DB account), Quest Map (7 chapters + 65 DSA Catalogue + Web Resources), Visualizer Lab (`tree_inorder` + `DP_TABLE`), Quiz Hub (20 topics), AI Ally (`● Online` + Saved Sessions), Profile (Theme switch Dark/Light + Logout confirmation modal).
- **Production Build (`npm run build`)**: Passed in `579ms` (`2248 modules transformed`, route-split chunks, zero warnings).
