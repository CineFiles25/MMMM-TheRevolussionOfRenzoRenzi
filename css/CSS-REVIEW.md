# Six-theme CSS review

## Historical review: 2026-11-13

This section records the earlier cleanup, not the current release status.

Removed declarations that were demonstrably superseded by later rules with the same selector and property. Retained distinct responsive, hover, focus, animation and reduced-motion rules. Used two-space indentation, removed empty rules and preserved the order of effective declarations.

| File | Removed declarations |
| --- | ---: |
| theme-1.css | 31 |
| theme-2.css | 117 |
| theme-3.css | 55 |
| theme-4.css | 102 |
| theme-5.css | 108 |
| theme-6.css | 152 |

Total: 565 superseded declarations and 107 empty rules. A selector occurring under different conditions is not necessarily a duplicate. Background shorthands and individual background properties must be reviewed together.

Historical validation:

- All six stylesheets parsed, and directly referenced local images and fonts existed.
- 36 before/after Chrome comparisons: six themes, 500/1100/1850px, map and item pages. Layout, pseudo-elements, backgrounds, borders, typography, opacity and transforms agreed with animations frozen.
- 189 checks covered theme switching, persistence between pages, content and image loading, and background layers.
- Whitespace checks passed. Normal and reduced-motion animation modes were reviewed; map markers remained clickable. These results refer to local Chrome, not every browser.

Historical upload notes:

Only theme CSS, used runtime assets and source/licence information belonged in the upload. Unused design candidates remained local. The local manifest was `.git/river-css-upload-files.txt`; backups were recorded in the temporary file `renzi-css-audit-current.txt`.

At that review, existing map/exhibition HTML comments predated the cleanup and JavaScript had no local differences. Remote state was checked then; it must be checked again before a future push.

## 2026-11-14 release review

Scope: theme 1 handmade paper and matching legend ink; theme 3 readable sidebar ornaments and eight real photographic memories; theme 4 twelve-shot projection and regional grain; theme 6 three subdued VR entry scenes. Themes 2/5 unchanged.

- Removed 11 obsolete unconditional declarations already superseded by the same selector/property: theme 3 (1), theme 4 (10). Removed empty rules and corrected stale comments. Responsive and reduced-motion rules retained.
- Six CSS files parse without errors including nested rules. All 86 recursively reached CSS/font/image resources exist; reached SVG files parse.
- Local Chrome: 176 checks passed, 0 failed. Six themes at 500/1400px: map markers, cross-page theme persistence and decorative image loading. Cleanup equivalence for themes 3/4 at 500/1100/1850px on map/catalogue pages, with animations frozen. Computed styles match except normalized redundant background-size/position lists.
- Embedded photographic/VR originals included as editable source assets. Unused drafts and map-preview.html excluded. No JS/data/functional HTML changes included. Existing local HTML comments excluded.
- Upload manifest: local .git/river-css-upload-20261114.txt.


## 2026-11-15 / theme 3 release

Final behaviour: a 3.5%-larger cut-paper map remains interactive above eight real photographic archive prints. Two four-photo waves fade in from their corresponding sides, ease out and remain after two seconds. Native rounded cream-enamel framing preserves full inner contours and adds restrained pearl/scroll fittings. Original weathering, repairs, reading content and all other themes remain.

Cleanup:
- Removed 19 superseded unconditional declarations, including obsolete map/sidebar backgrounds and border-image properties.
- Preserved conditional/mobile/reduced-motion/support rules and final cascade order.
- Reformatted declarations and long background lists with one layer per line; expanded compact animation rules.
- Replaced chronological experiment notes with the actual final background/source structure.
- Excluded the unused animated cinema-map-memory.svg edit, obsolete gallery-frame draft, unused image candidates and map-preview.html.

Validation:
- All six CSS files parse, including nested rules and registered-property descriptors.
- All 98 recursively referenced runtime resources exist; referenced SVGs parse.
- Local Chrome: all computed styles agree before/after cleanup at 500/1100/1850px on the map and a real loaded catalogue page (six comparisons).
- All 16 map markers pass actual hit-position checks at all three widths.
- At each width, sampled 0/100/1000/1100/2000/4000ms: independent fractional opacity during entry, first wave solid at 1s, both solid at 2s and 4s; lateral positions settle to zero.
- Actual browsers tested: local Chrome. The unsupported-cross-fade fallback is provided and parsed, not separately browser-tested.
- No functional HTML, JS or data changes staged. Teammate da70003 remains integrated; its hidden content-page header is preserved.
- Exact local upload manifest: .git/river-css-upload-20261115.txt (24 files). Unused drafts stay local.

## CSS study notes

- Start with `theme-layout.css`: shared page layout, then `HEADER 1` through `HEADER 6` for the navigation controls. The six `theme-N.css` files define period-specific artwork, textures, frames and animations.
- `[data-theme="theme-N"]` limits a rule to the active theme. `:has(...)` identifies existing pages or containers without adding HTML classes.
- CSS variables keep related colours and materials in one place. The six destination colours are shared; each theme draws its own enamel, pigment, contact, film, TV or holographic indicator.
- `::before` and `::after` add decoration. `pointer-events: none` lets clicks pass through that decoration to the real links or map.
- `:hover`, `:focus-visible` and `:active` describe pointer, keyboard and press states. Active-page indicators reflect the current page; they do not implement navigation.
- `@media` adapts to viewport size and reduced-motion preferences. `@container` adapts to the header's own width, important when the map sidebar narrows it.
- `@supports (appearance: base-select)` enables custom option decorations in supporting browsers. Other browsers retain the native theme selector and complete option labels.
- Background image lists paint from top to bottom. Keep their size, position and repeat lists aligned; replacing the entire background can remove existing paper or ornament layers.
- JavaScript still performs navigation, content loading and theme switching. These CSS files change the presentation of those existing controls.

## 2026-12-03 / readability and exam review

- Translated 84 Chinese comment blocks across the six theme stylesheets into English. Translated the historical review above; existing English source notes remain intact.
- Added a reading map to `theme-layout.css` and numbered its header sections. Expanded compact variable declarations onto separate lines.
- Removed duplicate header selectors, superseded Theme 2 title declarations, a repeated pseudo-element inset and obsolete Theme 3 option decoration. Removed a repeated background note.
- Centralised the six destination colours. Theme 2 now matches pigment positions by theme value rather than option number, while retaining the same colours and source-image crops.
- Before/after comparison in local Chrome: six themes, four pages and 1280/360px (48 cases). All 967,680 compared standard computed properties matched, including element and pseudo-element styles. Animation was frozen for stable comparison. Internal custom-property bookkeeping was excluded.
- All six themes passed real pointer checks on desktop and mobile: menu opening, information disclosure and selection through the existing change handler. All 72 sampled colour indicators matched the six destination colours.
- No HTML or JavaScript edits. No commit or push was performed during this cleanup.

## 2026-12-03 / integration before push

Integrated teammate main through `feecdbe`, including room previews, accessible text, HTML fixes, the documentary serving fix and inline opening-hours labels in all four footers. Their HTML, JavaScript and room-card implementation remain intact. One CSS compatibility rule reserves the theme selector's width within the team's three-column map header.

Post-integration checks in local Chrome: 168 header layouts, 12 desktop/mobile theme-control cases and 12 room-preview cases passed. Room cards retain the team's plain dark text; mobile information panels open. This release adds only the two used palette PNGs, their generation notes, CSS and English documentation. Unused local experiments and the unrelated `cinema-map-memory.svg` edit remain excluded.
