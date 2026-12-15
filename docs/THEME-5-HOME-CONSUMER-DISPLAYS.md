> Superseded: the user clarified that merchandise should be visible inside the glass background itself. The separate section-break displays were removed and their assets preserved in the local design archive. See THEME-5-HOME-GLASS-KIOSK.md.

# Theme 5 Home: clear consumer merchandise inside the glazing

## Scope and placement

This is an addition to the accepted glass-storefront / cinema-press-kiosk design, not a replacement of it. Only Theme 5 Home CSS and three new visual assets changed. All existing content, DOM, JavaScript, navigation, map functionality and the Exhibition page remain unchanged.

Two clear, static product shelves occupy the existing second and third `main > hr` separators:

- Between Museum and Items: portable CRT television, cassette radio recorder, compact film camera, cassette cases and flip-style alarm clock.
- Between Items and Narratives: portable manual typewriter with case, chrome coffee machine, moka pot and hand mixer with bowl.

The products are sharply rendered objects on glass shelves, with natural contact shadows and small reflections. The existing city reflections remain soft behind them. Both images use `background-size: contain`, so goods are never stretched to fill a mismatched viewport. The appliance SVG only crops transparent image margins. Desktop and mobile shelf heights are explicit, keeping products separate from all live text and controls.

The existing shared separator rule has `opacity: .25`. The new Home merchandise rules explicitly set `opacity: 1`; this prevents solid products from accidentally inheriting a ghost-like treatment. Other separators and the shared stylesheet are untouched. Decorative shelves cannot intercept pointer input and introduce no new interaction or content section.

## Authenticity and period context

These are generated, anonymous period-goods reconstructions, not archival product photographs or claimed exact named models. No brand, historical advertising, magazine cover or price label was generated. The period direction is informed by the [Olivetti historical archive's Valentine record](https://artsandculture.google.com/asset/associazione-archivio-storico-olivetti-olivetti-valentine-portable-typewriter-designed-by-ettore-sottsass-jr-e-perry-a-king/RwHXJ5iLOLFQJQ?hl=en) and [Brionvega's design-history record](https://www.brionvega.com/us/stories/marco-zanuso-and-richard-sapper/), as context for portable writing machines, televisions and radios, rather than a claim that the generated objects reproduce these products precisely. Existing authentic film/media sources remain unchanged.

## Assets

- `assets/img/themes/commedia-consumer-media-v1.webp`: clear media/electronics shelf; original aspect ratio and alpha preserved.
- `assets/img/themes/commedia-consumer-appliances-v1.webp`: clear appliance/typewriter shelf; source for the native viewport crop.
- `assets/img/themes/commedia-consumer-appliances.svg`: self-contained single-root SVG crop of transparent margins, preserving actual product proportions.

Original PNGs and the preceding CSS are preserved in the local `2026-12-11-consumer-window` archive. The glass, press fixtures, authentic cinema stock and existing interactive components are not replaced.

## Exact image-generation prompts

### Media shelf

> Photorealistic sharply focused merchandise cutout for a 1970s-1980s Italian urban shop window, transparent background. One coherent LONG HORIZONTAL glass/acrylic display shelf with a few believable period consumer goods, entire arrangement visible: a small deep-red portable CRT television with rounded black screen and carry handle, a silver-and-black cassette radio recorder with mechanical keys, a compact black 35mm film camera, three plain cassette cases and a small cream mechanical flip-style alarm clock. Correct relative scale, separate clear silhouettes, slightly staggered depth, a low clear acrylic riser under the smaller camera. All objects stand physically on the same thin glass shelf with metal brackets, natural contact shadows and tiny reflections. Sharp realistic plastic, brushed aluminium and optical glass; soft shop-window daylight from upper left, restrained sage-grey reflections, small warm tobacco/mustard accents. No room, no street background, no people, no fake magazine covers, no words or readable lettering, no logos or invented brand marks, no price labels, no modern digital screens, no headphones, no computer, no cartoon or surreal deformation. Newly reconstructed anonymous period goods rather than a claimed historical product photograph. Landscape 3:2 transparent canvas, product row has overall width-to-height ratio about 3.8:1; keep transparent padding above and below, no cropped objects. The products must be visibly solid and clear, not foggy, not blurred, while their lighting fits a quiet sage-grey urban glass storefront.

### Appliance shelf

> Photorealistic sharply focused merchandise cutout for a 1970s-1980s Italian urban commercial shop window, transparent background. One long low glass display shelf holding three carefully spaced clusters of anonymous believable period consumer goods: a tomato-red portable manual typewriter with its plain red carrying case standing behind it, a small brushed-chrome domestic espresso coffee machine and octagonal aluminium stovetop moka pot, and a compact mustard/cream electric hand mixer resting beside its clear glass mixing bowl. Correct realistic relative scale, manufactured plastic, metal and glass, visible keys, mechanical dials and tactile switches, no modern digital displays. A small low clear acrylic riser under the moka pot gives retail display hierarchy. Thin glass shelf, understated metal supports, natural contact shadows and subtle product reflections. Soft daylight from upper left, cool sage-grey environmental reflection and restrained warm Italian consumer colours; sophisticated original reconstruction, no cartoon, no fantasy furniture. Entire merchandise arrangement fully visible, front view slightly from above, staged like a real Italian shop-window display rather than a family kitchen. No room or street background, no people, no food, no labels, no lettering, no logos, no invented brands, no prices, no fake advertisements or magazine covers. Landscape 3:2 transparent canvas, long product row width-to-height about 3.8:1 with padding above and below. Products should be crisp and readable as physical objects, not blurred or ghosted. Not claimed to depict a particular authentic named vintage product.


## Verification

- At 1280px, 768px and 390px, both shelves render with opacity 1 and `contain`; their boxes remain between adjacent content sections and no horizontal overflow occurs.
- Desktop/mobile: four original sections, three narratives, three room links and 32 carousel slides remain. Captions are not clipped. Information disclosure, theme selection/persistence and Explore navigation pass after page initialisation.
- Sixteen protected-page comparisons: 2,494,080 computed properties, zero changes. Non-Home Theme 5 rules are byte-identical to the preceding glass/kiosk baseline. No HTML or JavaScript edits.
- The new SVG has one root and valid XML; CSS asset paths exist. PNG masters and pre-change CSS are archived locally. No commit or push was performed.
