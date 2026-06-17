---
name: Mini Dora Architecture
description: How Mini Dora Mode is structured — session-based, special feature (not a theme), 5 sub-themes.
---

## Rule
- Mini Dora Mode is NOT a theme. It lives in Settings → ✨ Special Features (not in the Themes grid).
- It is session-based: all state in `sessionStorage` (keys: dora_active, dora_show_welcome, dora_theme). Clears automatically on tab/browser close.
- Passcode: `atob('NzQ2MjYwOTEw')` — never display it.
- Flow after correct passcode: activateDora() → dispatch `dora-activated` CustomEvent → App.tsx shows MiniDoraWelcome → then MiniDoraThemePicker → then app.
- 5 sub-themes in DORA_THEMES (doraMode.ts): pink_dream (default), love_letters, mini_dora_classic, turtle_garden, goodnight_barru.
- `applyDoraTheme()` in doraMode.ts writes CSS vars from the active sub-theme. Call it whenever sub-theme changes.

**Why:** User wanted Dora to reset every session (like incognito) and to have multiple light/dark Dora palettes. Separating it from Themes keeps the regular theme grid clean.

**How to apply:** If Dora state needs to be checked, always use sessionStorage via the helpers in `src/lib/doraMode.ts`. Do not touch localStorage for Dora state.
