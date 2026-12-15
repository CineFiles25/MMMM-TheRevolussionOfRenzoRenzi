# Theme 5 About: 1980s Italian broadcast studio

Only the About body is redesigned. The shared cinema header, Home, map and item pages retain their existing styles. CSS uses `html[data-theme="theme-5"]:root body:has(> main #documentation)` to isolate the environment. The original HTML sections, text, links, navigation and JavaScript are unchanged.

The environment is an interpretive reconstructed variety studio, not an archival RAI or Drive In set photograph. Painted blue/cyan scenic flats, warm tungsten lamps, restrained mustard/red accents and a scuffed studio floor establish the space. The photography remains behind the reading layer. Two small peripheral monitors show existing authentic stills (`commedia-fantozzi-colleagues.png` and `commedia-troisi-customs-1984.jpg`) composited into generated blank monitor housings. These are static decorative backgrounds, not new controls, and receive no pointer events. Existing still provenance remains in SOURCES.md.

Announcement and credit headings use the locally hosted Space Mono face, with restrained rules and colour accents inspired by early television text graphics. Paragraphs use solid warm-white 18px Arial, 1.8 line height, without text shadows or transparent lettering. The reading area has no generic content cards or giant television container. On narrow screens the two monitor accents move below their associated text to avoid overlap. The original link text, three sections and three team links are retained.

## Assets

- `commedia-about-studio-v1.webp`: generated studio backdrop.
- `commedia-about-studio-floor.svg`: proportional crop of the same scene's floor.
- `commedia-about-monitor-v1.webp`: generated blank equipment housing.
- `commedia-about-monitor-left.svg` and `commedia-about-monitor-right.svg`: self-contained SVG composites of the housing and authentic stills. Exactly one SVG root in each file for Live Server compatibility.

PNG masters and the previous CSS are preserved in the local design archive. No unrelated assets were removed.

## Validation

At 1280px, 768px and 390px: no horizontal overflow; all three original sections and team links retained; in-page anchor and information popup work; paragraphs resolve to 18px Arial with solid warm-white ink and no shadow; headings resolve to Studio Mono. Desktop and mobile screenshots were inspected, including the floor/footer region. The reading column was moved below the pale scenic crossbar so title contrast is supported by the blue set itself.

Protected-page comparison against the saved pre-change CSS: 16 Home/map/item/other-theme cases, 2,712,960 computed properties, zero differences. The final contrast adjustment changes only the About main padding. No HTML or JavaScript files are modified.

## Exact built-in imagegen prompts

Studio:

> Use case: historical-scene. Asset: photographic environmental backdrop for a vertically scrolling website About page about Italian popular comedy. Believable working early-to-mid-1980s Italian television variety studio, evoking early commercial TV and RAI production spaces without copying a particular programme set. Frontally viewed scenic wall with modest depth, asymmetrical human-built geometric scenic flats in broadcast blue, muted cyan, warm white, mustard and sparse muted commercial red. Overhead tungsten studio fresnels and lighting grid visible along upper edge, a few cables and stands only at extreme side margins, lightly scuffed dark blue-grey studio floor with soft warm reflected light at bottom. Most important: central 60 percent of width is a quiet broad continuous dark broadcast-blue scenic surface for live website text, evenly readable but real painted material, no central prop or display. Architecture and lighting more complex at outer edges, attractive used broadcast workspace not sterile symmetrical control room. No television-shaped content container, no people, no furniture in central text area, no neon, RGB lighting, cyberpunk, museum framing, modern screens, computer consoles or readable text/logos. Do NOT draw monitors; actual film stills will be composited into small peripheral broadcast monitors separately. Vertical 2:3 composition with useful architecture from top to bottom; full-bleed, realistic materials, slight dust/scuffs, warm working lights against cool scenic panels, restrained atmosphere, period television entertainment. Interpretive reconstructed set, not an archival photograph.

Blank monitor:

> Photorealistic cutout of one small professional 1980s CRT television broadcast preview monitor, anonymous unbranded charcoal grey painted metal casing, gently curved dark blue blank glass screen taking most of left front face, narrow vertical right control strip with a few small mechanical buttons, fine speaker perforations, subtle wear and ventilation slots. Straight-on front view, no perspective angle, no stand, isolated on genuinely transparent background. Screen is blank, evenly dark, no text, logo, programme or image; actual historical film still will be composited later. Restrained warm studio light on upper edge, muted cyan glass reflection, no glow, no futuristic design. Compact period broadcast equipment, realistic material quality. Landscape 3:2 bounding frame, entire object visible.
