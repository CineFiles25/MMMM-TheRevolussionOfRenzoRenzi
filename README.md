# The Revolussion of Renzo Renzi

A virtual exhibition on **Renzo Renzi** (Bologna, 1919–1998), critic, writer, filmmaker and friend of Federico Fellini, set in an imaginary gallery at the Cinema Modernissimo in Bologna. Sixteen items (photographs, letters, books, films, a soundtrack, an interview) can be visited along three narratives, on an interactive map of the rooms, and with three versions of every text.

Project for the exam *Information Modelling and Web Technologies* (Prof. Fabio Vitali), MA in Digital Humanities and Digital Knowledge, University of Bologna.

**Live site:** https://cinefiles25.github.io/MMMM-TheRevolussionOfRenzoRenzi/

## What you can do on the site

- Follow one of the **three narratives**: *Renzo Renzi: a life* (all 16 items, chronological), *From subject to film* (7 items) and *Guide to walking in Bologna* (5 items).
- Open the **map** to see where each item sits in the three rooms, draw an itinerary on it, or browse by room.
- Read every item in three **text versions**: *Read less*, *Read more*, *Told by Renzo*.
- Choose among six **visual themes**; the choice is remembered.

## How it is built

Plain HTML, CSS and JavaScript: no framework, no build step. The three layers are kept apart and joined by element ids.

| Layer | Where | Content |
| --- | --- | --- |
| Structure | `index.html`, `exhibition.html`, `map.html`, `documentation.html` | HTML written by hand, fixed words only |
| Content | `data/items.json`, `data/narratives.json` | all items, texts, rooms, map positions and narratives (`data/items.csv` is the cataloguing source) |
| Logic | `js/main.js` (shared), `js/item.js`, `js/map.js`, `js/index.js` | read the JSON and fill the elements by id |
| Look | `css/theme-1.css` … `theme-6.css`, `css/theme-layout.css`, `css/film-strip.css`, `css/room-preview.css` | themes and layout |

State travels in the URL, so every view is a normal link, for example `exhibition.html?narrative=renzo-renzi-a-life&item=la_strada_film` or `map.html?narrative=all&room=room-3`.

More detail is in the `docs/` folder:

- `docs/documentation-architecture-and-data.html`: the architecture and data section for the Documentation page.
- `docs/WORK-ARCHITECTURE-AND-DATA.md`: full account of the data and JavaScript work, and of how the team worked.
- `docs/ARCHITECTURE-NOTES.md`: working notes on data, map and texts.
- `docs/HTML-IDS.md`: the contract between HTML and JavaScript (which ids each page needs).
- `docs/text_grid.md`: the plan of the three text versions per item.
- `docs/CSS-REVIEW.md`, `docs/BACKGROUND-LAYERS.md`: notes on the themes.

## Run it locally

The scripts load the JSON files with `fetch`, which browsers block when a page is opened directly from disk (`file://`). Start a small local server in the project folder instead:

```
python -m http.server 8000
```

then open http://localhost:8000/ in a browser. (On GitHub Pages no setup is needed.)

## Team

- **Claudia Romanello**: HTML, texts, catalogue, videos, documentation
- **Qinghao (River) Chen**: CSS and themes
- **Laura Bortoli**: data (JSON), JavaScript, ids contract, repository

## Rights

The texts, images and documents about Renzo Renzi are presented for study in a university project and are not official museum material. Rights remain with their owners, as credited on each item page.
