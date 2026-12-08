# Architecture & Data — what Laura did

Full account of the "Architecture & Data" part of *The Revolussion of Renzo Renzi*
(Information Modelling and Web Technologies, Prof. Vitali). Written so that
Claudia can use it for the final Documentation page and so that all three of us
can study it for the exam. It complements `ARCHITECTURE-NOTES.md` (working notes),
`HTML-IDS.md` (the id contract) and `documentation-architecture-and-data.html`
(the ready-to-paste fragment for `documentation.html`).

## 1. Role and scope

The project is a virtual exhibition on Renzo Renzi built with plain HTML, CSS and
JavaScript only (no framework, no build step), published on GitHub Pages. The work
is split by layer:

| Person | Layer |
| --- | --- |
| Claudia | HTML pages, texts, catalogue (`items.csv`, `text_grid.md`), videos, documentation |
| River | CSS themes |
| Laura | Data (JSON), JavaScript logic, the ids contract between HTML and JS, repository coordination |

The guiding rule is **three separated layers**: the HTML holds structure and fixed
words, the JSON holds every piece of content, the CSS holds the look. JavaScript is
the glue: it reads the JSON and fills elements that the HTML exposes through ids.
Changing a text means editing JSON, restyling means editing CSS, and neither
requires touching the other layers.

## 2. Deliverables

| File | What it is |
| --- | --- |
| `data/items.json` | 16 items and 3 rooms, all content and metadata |
| `data/narratives.json` | 3 narratives as ordered lists of item ids |
| `js/main.js` | Shared global object `Exhibition` used by every page |
| `js/item.js` | Script of `exhibition.html` (item pages) |
| `js/map.js` | Script of `map.html` (interactive map and itineraries) |
| `js/index.js` | Script of `index.html`; the room preview on the cover is Laura's |
| `css/room-preview.css` | Styles for the cover's room preview (legibility rules in every theme) |
| `css/skeleton.css` | Provisional layout used while the themes were being written |
| `docs/HTML-IDS.md` | The contract: which ids each page must contain |
| `docs/ARCHITECTURE-NOTES.md` | Working notes on architecture and data |
| `docs/documentation-architecture-and-data.html` | Fragment for the Documentation page |

Authorship caveat, for honesty in the final documentation: Claudia wrote the PDF
and image viewers in `js/item.js` and parts of the media display, most of the
labels and the room choice in `js/map.js`, the first lines of `js/index.js`
(narrative descriptions) and a few small additions to `js/main.js`; River added
three lines to `applyStoredTheme` in `js/main.js`. Everything else in these files,
the whole data model and the id contract are Laura's.

## 3. Design decisions and why

1. **Three layers, joined by ids.** Pages stay readable and editable by the
   person who owns them. The contract is written down in `HTML-IDS.md`; a missing
   required id makes the script fail visibly, optional elements are checked before use.
2. **Content in JSON, not in HTML.** The same item is shown in three narratives and
   three text voices; with JSON it is stored once and referenced by id, so nothing
   is duplicated and nothing can drift out of sync.
3. **Narratives are only ordered lists of ids.** A narrative never copies an item.
   An item can belong to several narratives. The route on the map is simply the
   narrative's order combined with each item's position.
4. **Map positions in percentages.** `mapPosition` and the room polygons are
   percentages of the planimetry (4032×3024 px), so they stay right at any screen
   size and the image can be replaced with a same-proportion one.
5. **URL as state.** `exhibition.html?narrative=<id>&item=<id>`,
   `map.html?narrative=<id|all>` and `map.html?narrative=all&room=<room id>`.
   Every state is a plain link: shareable, back-button friendly, usable without
   JavaScript events, and set with `history.replaceState` so clicks do not
   pollute the history.
6. **Vanilla JavaScript, one shared object.** `Exhibition` is an IIFE with private
   state (`_cache`, `THEMES`, `VOICES`) and a small public API. Each page script
   uses it instead of repeating `fetch` and lookup code. Data is fetched once and cached.
7. **Static hosting constraints.** `fetch` needs a server (it does not work from
   `file://`), so local testing uses a small local web server; on GitHub Pages
   it just works. Videos are normal files in the repository (Git LFS was
   considered and dropped because Pages does not serve LFS files).
8. **Preferences in `localStorage`.** Theme (`exhibition:theme`) and text voice
   (`exhibition:textVoice`) are remembered across pages; access is wrapped in
   `try/catch` so the site still works if storage is blocked.
9. **Links, not click handlers, for navigation.** Map markers, stops and
   previous/next are real `<a>` elements. This gives keyboard access, right-click
   "open in new tab" and screen-reader semantics for free. Previous/next do not
   wrap around: the first and last item of a narrative end the route.
10. **Safe text.** Content is plain text with a tiny markup (see §5). It is escaped
    first and only then converted, so JSON can never inject HTML.

## 4. Data work

- **From CSV to JSON.** `data/items.csv` (Claudia's cataloguing) is the source.
  `items.json` is generated from it and keeps every CSV column under each item's
  `metadata`, so no cataloguing information is lost. The item `id` equals the CSV
  identifier and the asset file naming.
- **Items (16).** Each has `id`, `title`, `creator`, `images` (local files),
  `externalLinks` (YouTube embeds, Bologna Fotografata, Archivio Luce),
  `imageAlt` (alt text for images), `texts`, `mapPosition {area, x, y}` and
  `metadata`.
- **Texts (3 × 16 = 48).** Imported from Claudia's `text_grid.md`, one per voice:
  `museum` ("Read less", default), `archival` ("Read more"), `renzo` ("Told by
  Renzo", an imagined first-person voice, not his real words). Each text records
  length, competence, audience and language.
- **Rooms (3).** `room-1` the man/soldier (4 items), `room-2` the filmmaker
  (5 items), `room-3` the friend: Renzi & Fellini (7 items). Fields: `id`, `order`,
  `title`, `theme`, `intro`, `transition` (the passage to the next room; `null` for
  the last), `color`, `mapShape` (polygon in percentages on the plan).
- **Narratives (3).** `renzo-renzi-a-life` (16 items, chronological),
  `from-subject-to-film` (7), `guide-to-walking-bologna` (5, with an English title
  and `stopLabels`: walk it, film it, read it, watch a film in it, remember it).
  They replaced the earlier "Renzi: Many Lives" idea, which the team dropped.
- **Positions.** Each item's dot on the plan was read from Claudia's annotated
  sketch and stored as percentages.

## 5. JavaScript, file by file

### `js/main.js` — shared layer
- `initPage()` loads and caches both JSON files once; every page calls it first.
- Lookups: narratives, rooms, items; `getAdjacentItem` gives previous/next inside a
  narrative (no wraparound).
- Themes: six themes (`css/theme-1..6.css`) selected through a `<select>`;
  `setTheme` swaps the stylesheet href and the `data-theme` attribute and stores
  the choice; `applyStoredTheme` restores it on every page (default theme-3).
- Voices: `VOICES` is the single place where voice ids and labels live;
  `wireTextSelector` builds an accessible radio group and remembers the choice.
- Text helpers: `escapeHtml`, `formatText`, `formatInline`, `emphasis`,
  `plainTitle`. Markup: blank line = new paragraph, line break = `<br>`,
  `*x*` = `<em>`, `*x*{it}` / `{fr}` / `{egl}` = `<em lang="…">` (the language
  tag is what lets screen readers pronounce Italian, French and Bolognese words).
- URL helpers: `getQueryParam`, `buildItemUrl`.

### `js/item.js` — item page
Fills title, creator, date, metadata, media, text and the "stop N of M" line from
the item in the URL. Switches text when the voice changes (an `aria-live` status
announces it). Shows local images, videos, embeds and external links; on the last
item of a room it shows the passage text leading to the next room. Provides the
narrative selector, the film-strip toggle and the previous/next links. (PDF and
image viewers inside this file were written by Claudia.)

### `js/map.js` — interactive map
Draws the planimetry in an inline SVG so it scales to any box. Markers are links
with an `aria-label`. When a narrative is chosen, its stops are joined by a
numbered route, other items are dimmed, and a side panel offers the same itinerary
as an ordered list plus every item grouped by room, as a non-visual alternative to
the map. The number of stops is announced to screen readers when the itinerary
changes. Room filtering (`?room=`) shows only the dots of one room; the filter is
one line in `drawMarkers` and applies only when no narrative is selected.

### `js/index.js` + `css/room-preview.css` — cover preview
At Claudia's request the cover shows the real museum plan; hovering or focusing a
room lifts it (SVG `clipPath` over a cloned plan image, translate and drop shadow)
and shows a card with its title and intro; clicking opens the map filtered by that
room. On touch devices a two-tap logic (first tap previews, second opens, using
`matchMedia("(hover: none)")`) and an `#room-info` panel replace hover. A
legibility block in `room-preview.css` guarantees readable cards in all six themes.

## 6. Accessibility measures

Real links and buttons everywhere; `aria-live` regions (`#map-status`,
`#text-status`, `#room-info`); `lang` attributes on foreign words; `aria-label` on
markers; `aria-expanded` / `aria-current` on toggles and current stops; alt text
for each image from `item.imageAlt`; fieldset/legend names on selector groups;
a full text alternative to the map; `prefers-reduced-motion` respected; visible
`:focus-visible` styles; no information conveyed by colour alone.

## 7. Testing method

Automated browser tests (Playwright) against a locally served copy: every one of the
16 items in all three voices and all six themes; map markers, routes and room
filter; the cover preview on desktop and mobile viewports, with hover and
two-tap touch behaviour; checks for JavaScript console errors and failed requests.
Visual checks were made with screenshots in each theme. GitHub Pages was
checked after each push (one build showed a transient HTTP 500 and passed on retry).

## 8. Collaboration and workflow

### Dividing the work horizontally, not vertically

Prof. Vitali's advice is to divide the work *horizontally, not vertically*: each
person owns a layer of the whole site (content and HTML, look, data and logic)
rather than a set of pages. That is exactly what we did. Claudia owns the HTML
and the texts, River the CSS themes, Laura the data and the JavaScript. Nobody
"owns" the map page or the item page as such: each page is the sum of the three
layers, and every one of us works on every page through her own layer. This is
only possible because the layers are kept separate (§1, §3) and joined by an
explicit contract, the ids in `HTML-IDS.md`: Claudia wrote the HTML against it,
River styled against its class and id names, and the scripts filled the rest.

### How the decisions were made

- **Starting point.** By common agreement we chose to build on *The Revolussion
  of Renzo Renzi*, the project we had already prepared together for the
  Information Science and Cultural Heritage course, and to turn it into a working
  website for this exam.
- **Shared decisions.** We decided together the historical periods, the aesthetics
  (which became the six themes and the three rooms), and how to split the work so
  that the split made sense. These choices were never made by one person alone.
- **Working together in person.** For weeks we met physically, with only
  occasional check-ins by message. A shared Notion workspace served as our guide
  (narratives table, item list, metadata, decisions).
- **Field visit.** We went together to the Cinema Modernissimo in Bologna to take
  photographs, to look at the hall where we would imaginarily set the exhibition,
  and to obtain a scale map of it. That map is the origin of the planimetry on
  which the three rooms and the item positions are drawn (§4), so the virtual
  museum is anchored to a real space.

### Tools and practice

Work went through GitHub Desktop (Commit → Pull origin → Push), with WhatsApp for
quick messages and Notion for the shared plan. Because the data layer is a single
set of JSON files and each person edits different files, merge conflicts stayed
rare. Videos moved from Git LFS to normal repository files so that GitHub Pages
could serve them.

## 9. Known limits and open points

- `HTML-IDS.md` predates some later ids (`preview-rooms`, `room-info`,
  `narrative-select`, `strip-toggle`) and the `?room=` parameter; it needs a final update.
- `exhibition.html` still lacks `<select id="narrative-select" aria-label="Change narrative">`
  and `lang="it"` on film-strip captions (Claudia's file).
- `css/skeleton.css` is provisional; `css/index.css` is not linked by any page.
- Texts imported from `text_grid.md` are a review draft; Italian/Bolognese phrases
  need to be marked consistently.
- Open choice: global page scroll versus the "no scroll" idea from the brief.
- The historical route zigzags between rooms because rooms are thematic while the
  timeline is chronological: a property of the design, not a bug.
- Image visibility in some theme CSS (e.g. the Italian neorealism theme) emerged in
  Claudia's accessibility check; it belongs to the CSS layer (River).

## 10. Use of AI assistance (Laura to confirm or edit before publishing)

The JavaScript, data conversion and tests in this part were developed with the help
of an AI assistant (Claude) in a conversation directed and reviewed by Laura, who
made the design decisions, tested the site, committed and published the work, and
studied the code in order to explain it at the exam. This section must match the
team's final LLM-use declaration.
