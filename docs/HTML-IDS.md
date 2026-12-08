# HTML ids used by the JavaScript

How the three parts are kept apart:

- **HTML** (written by hand): the structure of each page and its fixed words
  (headings, button labels, legends). No content from the exhibition.
- **JSON** (`data/items.json`, `data/narratives.json`): all the content
  (titles, metadata, the three texts, narratives, rooms, map positions).
- **JavaScript**: `js/main.js` (shared logic: data, themes, text versions) and one
  script per page (`js/item.js`, `js/map.js`, `js/index.js`). The page scripts do not write layout:
  they find the element with a given **id** and put the data into it.

So: **if you write a page's HTML, give these ids to these elements and the
page will fill itself.** An element can be any tag you like (the tag shown is
what the skeleton uses), as long as the id is the same. Ids in the "must exist"
column are required; the script stops or misbehaves without them.

The file `css/skeleton.css` is a temporary layout; the real look comes from the theme files
(`css/theme-1.css` … `theme-6.css`) and `css/theme-layout.css`.

## On every page that has them (shared)

| id | tag | what the script does |
| --- | --- | --- |
| `theme-select` | `<select>` | in the header, next to the title and links: a "Change theme" placeholder, then the 6 themes; choosing one applies it and returns the select to the placeholder |
| `theme-stylesheet` | `<link rel="stylesheet">` | its `href` is switched to the chosen theme's CSS file (`css/theme-N.css`) |
| `text-selector` | `<fieldset>` | the three text versions; contains three radio buttons (see below) |
| `prev-button`, `next-button`, `next-narrative-button` | `<button>` | previous / next item in the chosen narrative, below the text versions (disabled at the ends); on the last item `next-narrative-button` appears and opens the first item of the following narrative |
| `text-status` | `<p role="status" aria-live="polite">` | announces to screen readers which text version was chosen |

The three radio buttons inside `text-selector` are written in the HTML, all with
`name="text-voice"`, and the `value` decides the version:

| id | `value` | version shown to the visitor |
| --- | --- | --- |
| `voice-museum` | `museum` | Read less (default) |
| `voice-archival` | `archival` | Read more |
| `voice-renzo` | `renzo` | Told by Renzo |

## `exhibition.html` — one item

URL: `exhibition.html?narrative=<narrative id>&item=<item id>`

| id | tag | content put there |
| --- | --- | --- |
| `item-title` | `<h1>` | item title (also "Item not found." if the id is wrong) |
| `item-creator` | `<strong>` / `<span>` | creator (or "Unknown creator") |
| `item-type` | `<span>` | type (Photograph, Letter…) |
| `item-date` | `<span>` | date in brackets, e.g. `(1954)` |
| `item-context` | `<p>` | "Renzo Renzi: a life — stop 8 of 15" (the narrative and stop, without the room) |
| `item-next-room` | `<p>` | empty and `hidden`; on the **last item of a room** the script fills it with that room's `transition` text (the passage to the next room, from `rooms` in `items.json`) and unhides it. The room introductions are not shown on the item page: they appear on the cover, in the map's room list and in the cover preview |
| `narrative-select` | `<select aria-label="Change narrative">` | optional: one option per narrative, the current one selected; choosing one opens its first item. If the element is missing the script simply skips it |
| `film-strip-bar` | `<div>` | wrapper of the toggle; not used by the script (layout only) |
| `film-strip-toggle`, `film-strip-panel` | `<button>`, `<div>` | the button shows / hides the panel (closed by default) and keeps `aria-expanded` up to date; inside the panel only the strip of the narrative in the URL stays visible |
| `item-text` | `<div lang="en">` | the text of the chosen version, as paragraphs with `<em>` for italics |
| `item-rights` | `<p>` | rights statement (hidden when empty) |
| `item-media` | `<div>` | the images, local MP4 players, PDF viewer and video embeds of the item (filled by the script; gets the class `multi` when there are several) |
| `pdf-viewer-template` | `<template>` | HTML for each PDF viewer and its page and zoom buttons; the script copies it into `item-media` and loads PDF.js from cdnjs. If the viewer cannot load, it links to the PDF. |
| `prev-button`, `next-button`, `text-selector`, `text-status`, `theme-select` | | shared, see above |

Not used by the script (free for layout): `item-main`, `item-layout`, `item-info`.

## `index.html` — the opening page

| id | tag | content put there |
| --- | --- | --- |
| `preview-map` | `<svg>` | the plan image (`gallery_planimetry_no_punti_transparent.png`) with its `viewBox` set to the image size (4032×3024) |
| `preview-rooms` | `<g>` inside the svg | **filled by `js/index.js`**: one `<g class="room-preview">` per room (clipped copy of the plan, hit area, info card), from `rooms[].mapShape` and the items of each room |
| `room-info` | `<div role="status">` | optional: panel under the plan with the room's title and intro, used on touch screens. If it is not in the HTML the script creates it right after `preview-map` |

`index.html` loads `js/main.js` and `js/index.js`. The page script calls
`Exhibition.initPage()` to load the exhibition data, populate the theme
selector, and fill the elements marked `data-narrative-description` from
`data/narratives.json`. It then builds the interactive room preview on the plan
(`buildRoomPreview`): hovering or focusing a room lifts it and shows a card with its
title, intro and number of items; clicking or pressing Enter opens
`map.html?narrative=all&room=<room id>`. On touch screens the first tap previews
the room (card in `room-info`), the second opens the map. Colours and the
legibility of the cards in each theme are handled in `css/room-preview.css`.
`documentation.html` also loads `js/index.js`, which does nothing there because
`preview-map` is not on that page.

## `exhibition.html` and `map.html` — the sliding strip

Written in the HTML, no script for the movement: `nav.film-strip` > `div.film-strip-track` > `a.film-strip-slide` > `img` + `span.film-strip-caption`, moved by CSS in `css/film-strip.css` (which explains `--shift` and `--duration`). Every slide is a link to the item; the picture is the image with the same name as the item (`assets/items/<item id>` or its picture file), also for films, soundtrack and interview. The pictures are only for the strip: on the item page the media are the ones listed in `items.json`. The repeated copies of the set are `aria-hidden` with `tabindex="-1"`.
- `exhibition.html`: one strip per narrative (`film-strip-<narrative id>`, `hidden`), one slide per item of that narrative, in the order of `narratives.json`, each with its number and title; the inline script unhides the one of the narrative in the URL and marks the current item `aria-current`. If the items of a narrative change, edit its strip by hand.
- `map.html`: one strip with all 16 items (no numbers), linking into the narrative "Renzo Renzi: a life".

## `map.html` — the museum map

URL: `map.html?narrative=<narrative id>`, `map.html?narrative=all`, or
`map.html?narrative=all&room=<room id>` (only the dots of that room; this is the link
used by the cover preview). `room` is ignored when a narrative is chosen.

| id | tag | content put there |
| --- | --- | --- |
| `map-svg` | `<svg>` | the plan (inline SVG with the planimetry image `gallery_planimetry_no_punti.png`); markers and route are drawn into the two groups below. Not looked up by the script, but needed as the container |
| `route` | `<g>` inside the svg | the dashed line joining the stops of the chosen narrative |
| `markers` | `<g>` inside the svg | one numbered link per item (dimmed if not on the route) |
| `itinerary-choice` | `<fieldset>` | one radio button per narrative + "Show all items" (created by the script; the `<legend>` is written in the HTML) |
| `map-status` | `<p role="status">` | "Itinerary: …, 7 stops." for screen readers |
| `route-info` | `<section>` | whole block of the chosen narrative (hidden for "all items") |
| `route-title` | `<h2>` | narrative title |
| `route-title-en` | `<p>` | English title (hidden if none) |
| `route-description` | `<div>` | narrative caption |
| `start-link` | `<a>` | only its `href` is set: first stop of the narrative |
| `route-stops` | `<ol>` | the stops as an ordered list of links, with the stop label ("walk it") |
| `room-choice` | `<fieldset>` | one radio button per room + "All rooms" (created by the script; the `<legend>` is written in the HTML); choosing a room shows only its dots and its block in `room-list` |
| `room-list` | `<div>` | every item grouped by room (created by the script) |
| `theme-select`, `theme-stylesheet` | | shared |

Not used by the script (free for layout): `map-page`, `map-stage`, `map-side`, `map-heading`.

## Classes the scripts add to elements they create

Style these in the CSS (all already styled in `css/skeleton.css`):

| class | on what |
| --- | --- |
| `item-asset` | an item `<img>` |
| `item-embed` | an item video `<iframe>` |
| `asset-missing` | the note shown when an item has no media yet |
| `multi` | `#item-media` when it holds more than one element |
| `route-line` | the dashed line on the map |
| `marker`, `dim` | a marker link on the map; `dim` = item not on the chosen route |
| `marker-hit`, `marker-dot`, `marker-num` | invisible click area, coloured dot, stop number |
| `room-section`, `room-swatch` | a room block in `room-list`; its colour square |
| `room-intro` | the short intro paragraph under a room heading (from `intro` in `items.json`) |
| `room-transition` | a paragraph after a room block, from `transition` in `items.json` (rooms 1 and 2 only) |

The route/marker colour is the CSS variable `--map-accent`: a theme can set it.

## Pages still to write (same rules)

The four pages (`index.html`, `exhibition.html`, `map.html`, `documentation.html`) exist.
`documentation.html` (which also holds About, Disclaimer and Team) is written by hand and
needs only `theme-select` and `theme-stylesheet`. If you add a page, use the shared ids
above where it needs them, and tell Laura which new ids you want filled from the JSON, so
they get added to this list.

## Checklist: ids that must be in the HTML

- `exhibition.html`: `item-title`, `item-creator`, `item-type`, `item-date`, `item-context`,
  `item-text`, `item-rights`, `item-media`, `item-next-room`, `text-selector`, `text-status`,
  `prev-button`, `next-button`, `next-narrative-button`, `film-strip-toggle`, `film-strip-panel`,
  `pdf-viewer-template`, `theme-select`, `theme-stylesheet`; optional: `narrative-select`.
- `map.html`: `route`, `markers`, `itinerary-choice`, `room-choice`, `room-list`, `map-status`,
  `route-info`, `route-title`, `route-title-en`, `route-description`, `route-stops`, `start-link`,
  `theme-select`, `theme-stylesheet`.
- `index.html`: `preview-map`, `preview-rooms`, `theme-select`, `theme-stylesheet`; optional: `room-info`.
