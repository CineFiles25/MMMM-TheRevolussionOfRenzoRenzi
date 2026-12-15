# Six exhibition themes: current layer structure

Updated 2026-12-15. This describes the current design, not retired design studies. Read [WORK-CSS-AND-VISUAL-DESIGN.md](WORK-CSS-AND-VISUAL-DESIGN.md) for a plain-language introduction. Sources and rights remain in [SOURCES.md](../assets/img/themes/SOURCES.md) and theme-specific source records.

## Responsibilities

- HTML contains the original text, links and controls. JavaScript controls themes, narratives, map targets, reading versions and collection behaviour.
- The six theme stylesheets define period fonts, colours, materials and environments.
- `theme-layout.css` loads afterward and adapts those designs to the current markup. Scoped theme rules override shared defaults where necessary.
- CSS backgrounds paint the first layer above the following layers. Size, position and repeat lists follow the same order.
- Decorative layers use `pointer-events: none`; live map targets, links and controls remain separate.
- Responsive rules, feature-query fallbacks, focus states and reduced-motion rules are intentional.

## Shared layout

The map page has a main display zone, wrapping collection and secondary sidebar. The item page has media, text, reading-version controls and navigation. Home keeps the introduction, museum map, items, narratives and visitor instructions. About keeps Documentation, Disclaimer and Team. Environmental framing does not replace these functions.

## Theme 1: Baroque theatre

Handmade paper, architectural stage imagery, warm ink and gold ornament frame the original map. Opera figures and masks are decorative. The Header uses theatrical materials. All pages retain their existing content and responsive layout.

## Theme 2: nineteenth-century melodrama

Paper, print typography and warm ivory colours connect the theatrical setting to readable text. Real photographed paper textures are distinct from authenticated historical documents. Theme choices retain their existing native controls and coded colour samples.

## Theme 3: cinematic fantasy and social reality

### Home

A large worn cinema poster sits behind rainy window glass. Dark edges, folds, water wear and quiet street reflections integrate it into the window. The authentic father and child remain part of the imagery. The current composition is `cinema-home-original-father-and-child-v17.svg`; the extra foreground-rain overlay is disabled because the window artwork already contains the rainy scene. The map, text and collection remain live elements above the environment.

### Map

The left side uses the worn shelter environment: peeling grey-green plaster, utilitarian timber, bed, garments, washstand and tracked wooden flooring. Everyday objects remain behind the collection rather than in a separate layout row. The optical viewfinder, original map, windowsill and sill camera are preserved. The right side retains the refined bourgeois salon, telephone, decorative wall and wooden panelling.

The continuous left wall uses `cinema-shelter-sharp-plaster-v3.png`. The lower room is `cinema-shelter-tracked-floor-room-v7.svg`. The optical film layer is separate from the clickable map. Reduced-motion styling retains a stable film image.

### About

Two different halves cover the full scrolling environment: worn plaster and utilitarian timber on the left, patterned villa wallpaper and finished walnut on the right. Their wall/floor datums align. The left About floor uses Poly Haven's CC0 Old Wood Floor texture rather than the generated footprint study. The active background is `cinema-about-two-worlds-wall-v3.svg`; subtle mortar and fitted-timber joins are part of that artwork.

Four archival photographs appear as slightly uneven posters in `cinema-about-historical-posters-v1.svg`. They are different historical scenes, not one documentary street. Small photographed-paper notices carry the original text. The footer has no opaque panel and uses bright ivory text so the floor remains visible. Photograph identities, dates, adaptations and rights are in `cinema-about-historical-posters-v1-sources.md`.

## Theme 4: Fellini and analogue projection

The map is the brightest surface in a dark cinema environment. Film frames, projection grain and modest movement sit below the live map. The collection and reading text stay readable. Header controls use the projection vocabulary. About retains its end-credit presentation. Reduced-motion rules stop nonessential movement.

## Theme 5: popular comedy and commercial television

Home is an urban shop-window and cinema-newsstand environment. Glazing and subtle city reflections are primary; magazines, authentic film graphics and display racks organise the content. The CRT, map, carousel, narratives and guide remain functional. Small period-design accents do not become the main architecture.

The map page retains the domestic television display on the left and neighbourhood cafe on the right, with walnut, tobacco brown, mustard and olive materials. The live map sits above the CRT imagery. About retains its television studio environment. The shared Header uses cinema signage and letter boards. Theme 5's choice colour is mustard, not the retired pink.

## Theme 6: future memory

The current palette is black, white, graphite, silver and transparent optical materials. Cyan/violet descriptions in older review entries refer to retired directions.

- Home is a continuous unfinished virtual environment: architectural mesh, point cloud, limited resolved scenery and a distant light. Thin optical surfaces hold information without bulky projection equipment.
- The map page is a memory archive. Planar and slightly varied storage media hold historical documents on the left; a more strongly curved observation surface holds quiet monochrome historical images on the right. The map and collection retain their original interactions.
- About uses suspended, curved anti-gravity architecture and one broad optical reading surface, rather than extensive storage-plate arrays.
- The shared Header has no photographic collage. Navigation and Change Theme use `future-header-vr-lens-v1.svg`, a continuous curved visor with subtle lens divisions and a shallow bridge. The links and select remain the original controls. Theme 6's choice colour is silver-grey.

## Maintenance

- Change only the intended page and theme selector scope.
- Edit complete background lists carefully; a shorthand may reset size, repeat and position.
- Do not age the entire page with body opacity or a global filter: that also weakens text and controls.
- Preserve source attribution and distinguish generated scenery from historical photographs.
- Do not delete archived visual studies or approved originals merely because a different export is active.
- Validation details are in [CSS-REVIEW.md](CSS-REVIEW.md).
