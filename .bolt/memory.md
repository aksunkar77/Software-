# Project memory

## Product intent & audience

- Smart Campus Room Availability Checker — single-page web app for students to check classroom/meeting room availability on campus.
- Availability checking only; no booking creation, no persistence, no authentication.
- Academic project: Software Engineering Practice #12 (Task 01 = read-only baseline freeze completed).

## Brand personality & voice

- Student-friendly, clear, educational tone.
- Validation feedback is "understandable"; AI explanations are labeled as AI-generated and kept to max 2 sentences.

## Visual design & UX direction

- React 18 + TypeScript 5.5 + Vite 5.4 SPA; Tailwind CSS 3.4; lucide-react icons.
- Responsive single-page layout (desktop + mobile via Tailwind classes).
- Component composition: RoomFilters → RoomSelector → TimePicker → ResultBanner → ExplanationPanel → Timeline → BookingList; NoMatchingRooms empty state.
- Visual day timeline shows existing bookings + requested slot.
- Available/Unavailable banner with reason text; optional "Explain Availability" button appears post-check.

## Decisions, constraints & rationale

- All data hardcoded in `src/data/rooms.ts` — 5 fictional rooms, no database/API.
- `CURRENT_TIME_DEFAULT` = 540 (09:00) for deterministic testing.
- Validation order in `checkAvailability`: NaN → boundaries (0–1440) → start<end → future start → blocked room → max duration (>120 rejected, ==120 allowed) → half-open overlap (endpoint touching OK) → success.
- `getSlotMessages` provides field-level UI hints; booking data never mutated.
- AI explanation: mock LLM adapter (`explanation.ts`), `deriveReasonCode` maps deterministic result to structured codes; input validation + fallbacks (timeout, API error, missing key); request-ID guard prevents stale explanations; never overrides deterministic result.
- 92 tests across 7 files; quality gates: `npm test`, `npm run build`, `npm run lint`, `npm run typecheck` — all pass.
- No git repo; version history via Bolt built-in feature.

## Open questions & assumptions

- `deriveReasonCode` couples to `availability.ts` reason text via substring matching — fragile (Medium finding from Practice #11, unfixed).
- `@supabase/supabase-js` listed but unused; `AGENTS copy.md` is a 0-byte duplicate; `AGENTS.md` doesn't document AI explanation files.
- `npm audit` reports 25 dev-dependency vulnerabilities (not affecting build/tests).
- Practice #12 tasks beyond Task 01 not yet specified.