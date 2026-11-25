# Project memory

## Product intent & audience

- Multi-role web platform (French-language) with a public site and authenticated areas.
- Roles/spaces: admin, participant, donateur (donor), commercial — each with dedicated pages.
- Public-facing site plus login/connexion entry point.

## Brand personality & voice

- French-language UI and communication.
- Production-quality, polished presentation expected (per `.bolt/prompt`).

## Visual design & UX direction

- Routing via `react-router-dom` connecting public site → login → role-specific spaces.
- Styling: Tailwind CSS classes; icons: `lucide-react` (per `.bolt/prompt`).
- Import path alias `@/` → `src/` (per `.bolt/prompt`).
- No additional UI/theme/icon packages unless explicitly requested.

## Decisions, constraints & rationale

- `react-router-dom` is the chosen navigation library; must be installed before server start or preview breaks.
- Preview failure root cause (this turn): dependency not yet available at server boot — resolved by ensuring install + cache clear + server restart.
- Build verified clean; all pages route correctly.

## Open questions & assumptions

- Detailed feature scope per role space not yet specified.
- No explicit design system/color palette/typography chosen yet beyond "beautiful, not cookie cutter."
- Data/backend strategy for auth and role-based content not yet discussed.