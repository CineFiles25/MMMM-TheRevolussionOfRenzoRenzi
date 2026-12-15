# Six-theme CSS review

## Current cleanup — 2026-12-15

Read [WORK-CSS-AND-VISUAL-DESIGN.md](WORK-CSS-AND-VISUAL-DESIGN.md) for a plain-language explanation of the current CSS. Read [BACKGROUND-LAYERS.md](BACKGROUND-LAYERS.md) for the current design.

Scope: six theme stylesheets and the shared layout stylesheet. Existing approved artwork, content, DOM, JavaScript and data are preserved. Publication is handled separately from the cleanup.

- Removed 104 redundant or unused declarations and 20 empty or superseded ordinary rule blocks. Counts are against the working-tree CSS immediately before this cleanup, not against the team's Git baseline. This includes the abandoned `--archive-glass` variable.
- Removed the unreferenced `home-comedy-bubble-stream` keyframes. Its old cartoon effect is no longer active.
- Removed the retired Theme 6 control-shell rules already replaced by the approved VR lens artwork, the old Theme 3 opaque-footer border and an overridden footer text shadow.
- Preserved cascade order, inline-style overrides, responsive differences, hover/focus states, feature-query fallbacks and reduced-motion behaviour. A repeated selector with a different context is not treated as a duplicate.
- Expanded short one-line rule bodies into conventional indented declarations. Fixed corrupted Theme 6 comments. Kept necessary advanced selectors and optical effects rather than disguising them as basic CSS.
- Replaced obsolete layer descriptions with the current page environments. Historical-photo attribution and reconstruction distinctions remain in source records. No approved visual assets were deleted.

Validation in local Chrome:

- 48 paired cases: six themes, Home/map/item/About, 1440px and 390px. Original and cleaned CSS were applied in the same loaded document, with animations and transitions frozen for deterministic comparison.
- 18,558,720 standard computed-property comparisons across real elements and their before/after pseudo-elements: zero differences. Custom properties were not counted; removal of an unused variable is intentional.
- 96 successful checks using pointer input and state assertions: map links, narrative disclosure, help disclosure, map-to-item navigation, reading voice, item-strip disclosure, narrative-return URLs and cross-page theme persistence. Theme menus were also opened and dismissed in these cases.
- All 140 CSS-reached local resources exist; reached SVG files parse without errors.
- Team-owned HTML, JavaScript and catalogue data remain identical to `origin/main`. These checks cover local Chrome, not every browser engine.

| File | Removed declarations | Removed ordinary rule blocks |
| --- | ---: | ---: |
| theme-1.css | 0 | 0 |
| theme-2.css | 24 | 4 |
| theme-3.css | 30 | 7 |
| theme-4.css | 8 | 3 |
| theme-5.css | 9 | 2 |
| theme-6.css | 28 | 3 |
| theme-layout.css | 5 | 1 |
