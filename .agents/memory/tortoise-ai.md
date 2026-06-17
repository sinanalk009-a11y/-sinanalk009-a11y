---
name: Tortoise AI / Gemini Integration
description: How the Tortoise AI backend works — route, SDK, key, and PYQ solution extension.
---

## Rule
- API route: `POST /api/gemini` in `artifacts/api-server/src/routes/gemini.ts`
- SDK: `@google/genai` (package `@google/genai`), model `gemini-2.5-flash`
- Secret: `GEMINI_API_KEY` env var (set via Replit secrets)
- Request body: `{ messages: [{role, content}][], subject?: string }`
- Response: `{ message: string }` on success, `{ error: string }` on failure
- PYQ solution modal: `src/components/TortoiseSolution.tsx` — sends structured prompt, parses sections (✅📖🧠❌💡), caches in sessionStorage with prefix `pyq_sol_v1_<id>`
- "Explain Simpler" sends a follow-up prompt, does NOT cache (intentionally fresh each time)

**Why:** Gemini 2.5 Flash is fast and handles SSC content well. The structured prompt forces section headers so the modal can parse and display them cleanly.

**How to apply:** Do NOT create another AI provider or chatbot. Extend via this route only. For new AI features, add new message types or prompt variants to the existing endpoint.
