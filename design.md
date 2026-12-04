# Studyroom design

Studyroom uses soft neo-brutalism to make student screens welcoming and give staff dense workflows a clear hierarchy. Use [the mixed-exam prototype](previews/studyroom-mixed-exams.html) for visual intent and the running application for current behavior. The earlier HTML files document the evolution of the design.

## Visual foundations

| Token | Value | Use |
| --- | --- | --- |
| Paper / surface | `#F8F7F2` / `#FFFEFA` | Page backgrounds and cards |
| Ink / muted | `#1C1C1B` / `#66655F` | Primary text, borders and secondary text |
| Line | `#D7D5CA` | Dividers and quiet boundaries |
| Lavender | `#D9CDF5` | Student features, reading and in-progress states |
| Mustard | `#F0C34E` | Grade accent, flags and attention states |
| Green | `#C5D9BC` | Completion, progress and positive states |
| Error / error surface | `#B62B30` / `#FBE6E4` | Validation and error feedback |

Reuse the CSS variables in [the static page](frontend/index.html). Typography uses Arial, Helvetica, and sans-serif fallbacks with heavy, compact headings. Cards typically have a 12 px radius and 1–2 px visible strokes. Reserve the 4 px hard-offset shadow for prominent surfaces and actions. Reuse the geometric illustrations in [public/art](public/art/).

## Layout by workflow

- **Portal and student workspace** use the grade bands, geometric illustrations, and subject accents to establish hierarchy. Keep primary actions easy to find and give progress labels enough context to explain what was counted.
- **Teacher and admin workspaces** use compact fields, tables, panels, and labeled statuses. Keep filters close to the data and place errors beside the form or field that needs attention.
- **Assessments** keep the timer and question position visible. Place reading passages beside questions where space permits. Stack passages above the question at narrower widths. Preserve question navigation and provide keyboard-accessible controls for adding, removing, and undoing tiles.
- **Results and review** distinguish provisional scores, finalized scores, and answer release with explicit text. In staff views, keep browser signals separate from the reviewer’s decision and rationale.

## Responsive and accessible changes

Reuse existing media queries and tokens across routes. The portal stacks at 790 px and the mixed reading layout stacks at 1220 px. Check content at both sides of any breakpoint you modify, including long titles, passages, validation messages, and narrow tables.

Use labeled fields, semantic buttons and links, visible keyboard focus, and text alongside status colors. Verify dialog entry and exit, question navigation, reduced-motion behavior, and that essential actions remain reachable at mobile widths.

## Visual verification

Run `bun run screenshots:reference` to capture the prototype and the [browser suite](tests/studyroom.spec.ts) for application screenshots. Pair the captures at 1440×1000 and 390×844 under `.artifacts/reference` and `.artifacts/application`. Review layout, hierarchy, and interaction states manually. Include before-and-after captures for visible changes in a pull request.
