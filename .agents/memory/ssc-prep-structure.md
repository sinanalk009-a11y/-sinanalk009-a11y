---
name: SSC Prep App Structure
description: Key import paths, conventions, and component patterns for the ix:x SSC Prep PWA in artifacts/ssc-prep/
---

## Key Import Paths (NOT derivable from directory listing alone)

- Subjects + getTotalChapters: `../data/syllabusData` (exports `SUBJECTS`, `getTotalChapters`, `getSubjectByKey`)
- Achievements: `../data/achievementsData` (exports `ACHIEVEMENTS`)
- Readiness + exam utils: `../lib/readinessEngine` (exports `computeReadiness`, `getReadinessLabel`, `getDaysUntilExam`, `predictedScore`)
- Mini Dora Mode helpers: `../lib/doraMode` (exports `isDoraActive`, `checkDoraPasscode`, `activateDora`, `shouldShowDoraWelcome`, `dismissDoraWelcome`, `getDoraGreeting`, `getDoraMotivation`)
- Concept frequency data: `../data/conceptFrequency` (exports `CONCEPT_FREQUENCY`, `getConceptById`)

## Component Conventions

- `ProgressRing` is defined INLINE in HomeTab.tsx — it is NOT a separate file in components/
- Theme interface has optional `passcodeProtected?: boolean` field (added for Mini Dora)
- Mini Dora theme id: `mini_dora`; passcode stored as `atob('NzQ2MjYwOTEw')`
- Revision progress stored in localStorage key `ix_revision_v1`
- Dora welcome flag: `dora_show_welcome` in localStorage

## Routing

- App router: `Router base={import.meta.env.BASE_URL.replace(/\/$/, "")}`
- Routes: `/`, `/study`, `/study/:subjectKey`, `/papers`, `/paper/:id`, `/pyq`, `/tests`, `/me`, `/focus`, `/settings`, `/revision`
- `/revision` and `/paper/:id` and `/focus` hide the bottom nav

**Why:** Mismatching import paths causes hard Vite build errors (not runtime — must be fixed before HMR can update). ProgressRing inline prevents an unnecessary file dependency.
