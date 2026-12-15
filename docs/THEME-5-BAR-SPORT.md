# Theme 5: Bar Sport environment

## Direction and scope

Theme 5 interprets a late-1970s / 1980s Italian neighbourhood cafe through popular comedy and television. It is an environmental reconstruction, not an archival photograph of a particular bar. The CRT is period-inspired, not a replica of a named Mivar or Brionvega model.

The palette combines tobacco brown, mustard, olive, cream, petrol green and small vermilion indicators. Photographic walnut, patterned wallpaper, Formica, chrome, tiles and worn upholstery replace the pastel comic environment. The main CRT is the activated viewing portal. The sidebar is an adjacent cafe, composed independently of the left panel's scrolling.

Only Theme 5 presentation changes. The team's markup, JavaScript, content, map coordinates, collection order and navigation are unchanged. Retired Theme 5-only rules were removed from the shared adapter rather than left underneath another override layer. Other themes retain their computed styling.

## Code and assets

Read `css/theme-5.css` in its six numbered sections: shared variables, masthead, television/map, collection cabinet, cafe sidebar, and reading pages. `css/theme-layout.css` still owns the common grid, responsive stacking and collection wrapping.

- `commedia-bar-room-v1.webp`: generated material/room reconstruction, including the actual cafe furniture. Furniture is not assembled from CSS shapes.
- `commedia-bar-wall.svg`: samples the room's upper wallpaper and lower walnut into a separate viewing-room wall.
- `commedia-bar-crt-v1.webp` and `commedia-bar-crt-shell.svg`: generated transparent appliance shell, proportionally fitted with `contain`; the latter supplies a quiet glass field and scan lines. The image is never stretched to fill the map row.
- `commedia-bar-header.svg`: previously credited, authentic Fantozzi, Borotalco and Non ci resta che piangere frames over a dark material field.
- `commedia-bar-shelf.svg`: walnut display-cabinet material for wrapping thumbnails and the existing SHOW ITEMS strip.
- `commedia-bar-wall-papers.svg`: two authentic film posters, a 1980 TV Sorrisi e Canzoni album cover and a historical Campari advertisement. These are small environmental references, not new catalogue items.

The map image, route and markers remain one SVG coordinate system. Internal SVG padding reserves the CRT speaker/control bank; no HTML wrapper is introduced. Decorative artwork has `pointer-events: none`. The real header links are station keys; the existing native theme select is the functioning channel selector. The knobs painted into the TV artwork are decorative.

The map retains its room colours. Marker colours and route contrast are adjusted independently of the room background. Reading panels use solid dark text on a quiet cream laminate surface. No gradient text, comic dialogue, drifting icons or laughter animation remains in this theme. Reduced motion suppresses the short screen-settling entrance.

Source PNGs and the previous stylesheet are preserved in the local design archive. The website consumes compressed WebP materials; SVG compositions embed their photographs to avoid external-reference failures in CSS image loading.

## References and provenance

- [Museo Nazionale Scienza e Tecnologia: Mivar catalogue](https://collezioni-online.museoscienza.org/search?author=Mivar).
- [Italian cultural-heritage catalogue: Brionvega television, ca. 1978–1985](https://catalogo.beniculturali.it/detail/Lombardia/ScientificOrTechnologicalHeritage/0302039712).
- [Bar Sport's social/material context](https://www.gamberorosso.it/notizie/rubriche/storie/bar-sport-italia-stati-uniti).
- [Fantozzi original poster file record](https://en.wikipedia.org/wiki/File:Fantozzi_(film)_Locandina.jpg).
- [Amici miei poster file record](https://en.wikipedia.org/wiki/File:Amicimiei.jpg).
- [TV Sorrisi e Canzoni 1980 album scan](https://www.moviecard.com/misc_t-z/tv1980P.html). This is an album cover, not a magazine issue cover.
- [Campari historical archive: 1970, Franz Marangolo](https://www.campari.com/our-history/).

Historical image rights remain with their owners; these small contextual reproductions are not labelled as openly licensed. Existing film-still credits remain in `assets/img/themes/SOURCES.md`.

## Generation record

Tool: built-in imagegen, two new assets. No historical face, poster or film still was AI-generated or altered. WebP conversion preserves the generated images' original dimensions and composition. The prompts were:

### Room prompt

> Create a photorealistic architectural environment asset for a historical museum website, not a website mockup. A late-1970s to early-1980s Italian neighbourhood Bar Sport café interior, frontal almost orthographic elevation, tall portrait 2:3 composition. No people, no readable invented slogans, no television, no modern items. Upper 60 percent: softly lit faded ochre and muted petrol-green small geometric patterned wallpaper, walnut trim, a few unobtrusive empty patches for real archival posters to be composited later. Lower 25 percent: convincing polished worn walnut veneer and avocado Formica wainscot, thin chrome edging, small cream and burnt-orange ceramic tiles. Bottom 15 percent: part of a terrazzo floor and in the lower right a small round café table with chrome legs, two demitasse espresso cups and a glass sugar dispenser, an unobtrusive worn cognac vinyl café chair behind it. Objects only in lower right, centre/left largely clear architectural surface. Authentic material texture, sunlight turned warm by old amber lamps, dusty but welcoming, lived-in Italian social space. Subdued warm amber, olive, tobacco brown, cream, petrol blue and restrained vermilion, no pink, no cartoon icons. Fine photographic realism and physically plausible perspective/contact shadows. Designed as a low-contrast background with readable text placed above the upper wall; avoid large high-contrast shapes. Full bleed room material, no border or frame around the image. This is a clearly contemporary historical reconstruction, not an authentic archival photograph.

### Television prompt

> Photorealistic isolated vintage Italian CRT television front bezel, landscape wide 2:1 asset. Exact straight-on frontal view with no perspective. Late 1970s early 1980s Italian design inspired by Mivar and Brionvega but no logo or lettering. A single substantial warm walnut veneer and tobacco-brown ABS television housing; cream narrow inner bezel, rounded rectangular curved smoked optical glass opening occupying most of the front (left 88 percent); slim right-hand vertical speaker grille and two small physical cream tuning knobs and six tiny station buttons in the remaining right 12 percent. Very restrained chrome edging and small red power lamp. Visible worn plastic, walnut grain, fine speaker perforations, subtle scratches, modest realistic specular highlights. This is a material asset, not a website or graphic mockup. Make the entire screen opening genuinely transparent as well as the exterior surround, so an interactive map can show through. No image, content, map or reflection covering the screen opening. Frame should be roughly 4 percent thick at top bottom and left; right control bank 12 percent wide. Entire TV shown within canvas, no feet or furniture, no shadow background; true transparent background. Elegant warm popular Italian domestic/café appliance, emphatically not a neon gaming screen, not cartoon, not gold picture frame.


## Previous Home study: the Italian family living room

The previous Home study represented private domestic life in the same early-1980s material world. Exhibition remains the public Bar Sport. All new rules are in section 7 of theme-5.css and require both Theme 5 and `body:has(#preview-map)`. No HTML, JavaScript, Exhibition, item or About code was changed.

`commedia-family-room-v1.webp` is a generated room reconstruction composed with the existing CRT shell and a real magazine cover. The TV rests on a walnut cabinet; patterned sofa, curtains, lamp, family-picture frames, coffee table and rug belong to the photographed-style scene. Family snapshots in the generated environment are illustrative, not identified archival people. The title and introduction remain live HTML text, positioned inside the CRT glass on desktop. On narrow screens the title remains in the TV while the longer introduction moves to a readable cream surface below the room. No text is burned into the room image. Lower content stays accessible in restrained warm-cream reading surfaces; the existing item strip and controls keep their functionality.

`commedia-family-wall.svg` samples only the empty plaster above the television, so the surrounding background does not duplicate furniture or television sets. The room image is fitted proportionally, never stretched. Editable assembly and previous CSS are preserved in the local design archive.

`commedia-home-sorrisi-1980.jpg` is the actual TV Sorrisi e Canzoni no. 15 cover, television programmes 13–19 April 1980, featuring Umberto Tozzi. Source: https://tuttosutozzi.com/2013/09/29/tv-sorrisi-e-canzoni-nr-15-anno-1980/ ; image: https://i0.wp.com/tuttosutozzi.com/wp-content/uploads/2013/09/sorrisi1.jpg?w=600&ssl=1 . The scan's watermark is retained. Rights remain with the publisher, photographers and scan owners. This replaces the album on the Home coffee table only; the café's album asset and composition remain unchanged. The magazine is composited natively, not supplied to imagegen.

Validation: 16 paired protected-page cases (Theme 5's non-Home pages and the other five Home themes, desktop/mobile); 2,494,080 computed properties compared, zero differences. Home at 1280/390px: no horizontal overflow, title inside the television glass, three room links and all collection links retained; actual information disclosure, native theme switch away/back and Explore-to-Exhibition navigation pass. The original theme persists on navigation. Verified in local Chrome.

Built-in imagegen prompt for the new room:

> Photorealistic historical reconstruction asset, landscape 3:2, a believable modest middle-class Italian family living room circa 1982, a private domestic interior, NOT a bar, no cafe, no people, no readable invented lettering or modern electronics. Front-facing room elevation with gentle real perspective. Warm cream lightly textured wallpaper and mustard patterned textiles, tobacco walnut veneer furniture, olive and muted rust accents, amber incandescent table-lamp illumination. At the exact horizontal centre a wide low walnut television cabinet, its flat top at approximately 54 percent of image height, wide enough to hold a large television that will be composited by the website later; leave the central wall area above this cabinet completely empty, no TV, no mirror, no artwork there. Left margin: partly visible mustard/cream patterned sofa and pleated curtains, cushions and convincing woven fabric wear. Right margin: warm shaded table lamp on a sideboard, a few small family photograph frames with indistinct non-identifiable family snapshots. Lower foreground: a small walnut coffee table with a couple of closed blank period-sized TV magazines with no invented cover text, ceramic coffee cups, a woven rug; modest domestic details and parquet floor. Objects remain toward lateral margins and lower foreground; centre is calm for readable exhibition text and a separately composited CRT. Realistic material texture, period domestic proportions, physically coherent contact shadows and warm lighting. Quiet lived-in family atmosphere, elegant but popular, not grand luxury or abandoned decay. Full bleed photographic composition, no UI, no cartoon, no artificial decorative borders. This is a contemporary interpretive reconstruction, not an authentic archival photograph.


## Exhibition left-room trial

The left map panel now reuses the family living room, while the right-hand cafe, header, Home and reading pages retain their existing designs. `commedia-family-map-room-v1.webp` is a separate, proportionally cropped native composition of the existing generated room and CRT; no new generation was required. The CRT is enlarged slightly and remains supported by the cabinet. The map and room share a 1300:730 canvas; SVG padding is calculated from the photographed glass bounds. The row centres both layers on mobile without stretching the room or moving markers independently. The wrapping collection cabinet is retained beneath the scene.

Desktop/mobile pointer checks: all 16 map targets, narrative open/close, information disclosure, native theme switch away/back, map-to-item navigation and theme persistence pass; no horizontal overflow. The artwork and live map have matching viewport dimensions on both tested widths. This trial changes only theme-5.css map-panel rules and the new decorative image; HTML/JS remain unchanged.


The current Home uses a vertically scrolling storefront and cinema-newsstand composition. See [THEME-5-HOME-GLASS-KIOSK.md](THEME-5-HOME-GLASS-KIOSK.md). The map retains its domestic television setting on the left and cafe on the right.
