# CSS Themes and Visual Design

**Contributor:** River (Qinghao Chen)
**Project:** The Revolussion of Renzo Renzi
**Account updated:** 15 December 2026

This is the full account of my CSS and visual-design contribution. It is written in English so that Claudia can use it when assembling the final project documentation and all members can study it for the exam. It complements Laura's [Architecture & Data account](WORK-ARCHITECTURE-AND-DATA.md). It describes the implemented website, distinguishes it from rejected previews, and explains the technical decisions behind the appearance.

## 1. My role and the limits of my contribution

My responsibility was the presentation layer: the six visual themes, their environmental art direction, typography, colours, materials, decorative assets and adaptation to the team's pages. I also worked on the shared CSS that connects these themes to the current HTML layout and controls. The goal was to make the same exhibition feel different in each historical or imagined period while preserving its information and navigation.

The division of responsibility matters. Claudia worked on HTML, research, texts, catalogue material and parts of the media presentation. Laura worked on the JSON model, shared JavaScript, route and item logic, the HTML ID contract and repository coordination. The cover-page room preview and its interaction are not my original implementation. I styled the existing structures rather than claiming their underlying functionality as my work. The architecture account gives the more detailed attribution, including Claudia's JavaScript contributions and a small earlier theme hook attributed to me in `applyStoredTheme`.

The environmental redesign and final cleanup documented here did not rewrite the HTML, JSON or JavaScript. At the final cleanup check, these files still matched the remote main branch. I preserved the original title, section order, text, item links, map coordinates, narrative order, reading voices and theme-switching behaviour. This work was carried out with AI assistance for CSS drafting, asset research, environmental image generation and checks; I directed the visual choices, reviewed the results and requested revisions. Generated environments are reconstructions, not historical evidence.

## 2. What I delivered

| File or directory | My work there |
| --- | --- |
| `css/theme-1.css` | Baroque theatre, opera and carnival presentation |
| `css/theme-2.css` | Nineteenth-century melodrama and printed-paper presentation |
| `css/theme-3.css` | White-telephone cinema and Neorealist social contrast |
| `css/theme-4.css` | Fellini, cinema and analogue projection presentation |
| `css/theme-5.css` | Italian popular comedy, television and commercial culture |
| `css/theme-6.css` | Future memory, reconstructed space and optical materials |
| `css/theme-layout.css` | Shared page adaptation, Header and control styling across themes |
| `assets/img/themes/` | Theme artwork, photographic materials and SVG compositions |
| `assets/img/themes/SOURCES.md` and specific source files | Provenance, rights notes and distinctions between authentic and generated material |
| `docs/BACKGROUND-LAYERS.md` | Current visual structure and layer responsibilities |
| `docs/CSS-REVIEW.md` | Cleanup and verification records |

I did not introduce a framework or build system. The implementation uses the existing static HTML/CSS/JavaScript website. Locally hosted fonts are loaded through `@font-face`, and the page's original theme mechanism selects the appropriate stylesheet. Some effects are contained in SVG image assets so that a complicated material does not require extra HTML elements or interaction code.

## 3. The common design problem

The central problem was to give six themes different identities without building six different applications. Every theme still needs to support the same tasks: understand the exhibition, explore the map, select a narrative or room, open an item, choose a reading voice, move between items and change theme. The environmental artwork therefore has to support the information rather than compete with it.

I treated a page as a spatial composition with several layers. A large background establishes the setting. Secondary material layers suggest paper, glass, walls, furniture or projection surfaces. The actual content and controls remain real HTML and SVG elements above that decoration. Readability determines how much detail, contrast and motion can appear behind a title, paragraph or map marker.

The same principle applies to long pages. A complete room photograph cannot simply be stretched down the entire Home page without distorting its perspective. Where the design required continuity, I used suitable material backgrounds, separate architectural layers or a deliberately composed scrolling environment. I also checked where the artwork would remain visible: a detailed object behind an opaque text area contributes little, even if the source image is attractive on its own.

## 4. The six themes

### Theme 1: Baroque theatre, opera and carnival

For Theme 1 I developed a theatrical presentation using architectural stage imagery, warm paper, gold ornament and references to opera and masks. The visual language is ceremonial and decorative. The map becomes part of a stage-like composition rather than a neutral diagram on a blank page. Opera figures and ornamental details remain secondary to the actual exhibition content.

The technical work combines local fonts, layered backgrounds, frame imagery, pseudo-elements and controlled shadows. I used photographic or historical visual material where appropriate, with source records, rather than expecting CSS alone to construct convincing theatrical architecture. I retained clear text areas and the existing responsive structure so that decoration did not determine the size or order of the content.

### Theme 2: nineteenth-century melodrama

Theme 2 moves from theatrical architecture toward printed culture: playbills, programmes, actors, costumes, stage drawings and paper. Warm ivory and brown tones, decorative display lettering and readable Bodoni text connect the page to nineteenth-century theatre and print. Photographed paper gives the surfaces texture without making the body text itself distressed.

I developed the typography, paper materials, page framing and theme-specific Header presentation. The display lettering is used where it communicates a poster or programme, while longer passages keep a more readable face. The coloured elements associated with the theme selector and Header were also kept consistent with the site's theme-colour system.

### Theme 3: Telefoni Bianchi and Italian Neorealism

The main idea of Theme 3 is a contrast between the controlled bourgeois fantasy of white-telephone cinema and the everyday social reality associated with Neorealism. I kept an olive-grey family, faded ivory text, old paper, worn wood and restrained cinematic light across the pages, but gave each page a distinct environment.

On Home, a large cinema poster is the dominant visual element. Its material treatment includes folds, shallow wrinkles, water wear, torn fibres and damaged edges. I refined the environment into a rainy window setting and preserved the original film imagery, including the man in a hat and the child. The accepted direction puts the poster behind glass: faint street reflections, rain and darkened edges help it belong to the window. I later removed the additional foreground-rain overlay because its bright, repeated streaks looked artificial; the rainy street and glass reflections already present in the environment remain. I subdued the lower sill and water highlights with a background gradient, locally recovered the father and child, and softened the glass-contact masks while layering faint street and human reflections over the lower poster. These changes preserve the worn print instead of replacing its people with raw photographic cut-outs. The telephone remains deliberately subdued; the unsuccessful isolated replacement was discarded. The text, live map and item strip are not baked into that image. This distinction keeps them readable and functional.

On the map page, I preserved the existing map, optical viewfinder, projecting windowsill and small camera. I changed the left environment toward a modest collective shelter, using peeling plaster, worn timber, a bed, garments, a basin and a poor wooden floor. These objects form a background living space behind the collection instead of a separate row of props. The right side retains the refined bourgeois salon, telephone, decorative walls and finished wooden furniture. The contrast is intentional; making both sides equally distressed would remove the theme's argument.

On About, the final direction uses two materially different wall halves. The left has deteriorated plaster, utilitarian wooden panelling and a worn wooden floor. The About floor was subsequently replaced with a CC0 real-material texture from Poly Haven to avoid visibly generated dirt and footprints; its source is recorded with the About assets. The right has patterned villa wallpaper, finished walnut panelling and parquet. I aligned the architectural transitions and made the environment cover the complete scrolling page. Small mortar and timber-joint details soften the boundary without turning it into an opaque strip. The footer has no large green background panel, allowing the flooring to remain visible, and uses bright ivory text for contrast.

Four authentic archival photographs are presented as slightly uneven paper prints around the existing About text. They provide rain, labour, military presence and formal social life. They must be described accurately: the Milan rain photograph depicts visitors, not verified workers; the military restaurant photograph is from occupied Paris and identifies German soldiers, not confirmed officers; the Berlin banquet is upper-society social life, not a verified ordinary middle-class household. The images belong to different places and years. Their juxtaposition is a design argument, not a claim that they document one continuous Italian street. Small paper notices carry the original Documentation, Disclaimer and Team content without one large board hiding the photographs. Exact identities and sources are in [the About source record](../assets/img/themes/cinema-about-historical-posters-v1-sources.md).

### Theme 4: Fellini and analogue projection

Theme 4 uses a dark cinema environment in which the projected map is the main illuminated surface. I developed projection framing, film grain, a sequence of real film imagery and subtle optical movement. The surrounding Header, collection and reading surfaces belong to the same analogue cinema vocabulary. About uses an end-credit style of presentation.

The moving imagery is decoration below the live map, not a replacement for it. Its brightness and motion have to remain subordinate to map readability. Grain is restrained and differs by surface: the projection can carry more texture than a paragraph. Reduced-motion styling retains a stable composition instead of requiring visitors to watch continuous movement.

### Theme 5: Italian popular comedy, television and consumer culture

Theme 5 underwent several revisions. Early pink cartoons and the later fully domestic Home studies are not the current Home design. The implemented Home direction is an urban commercial storefront and cinema-newsstand environment. Glass and restrained street reflections establish the primary setting; authentic comedy-related printed media, magazines and display racks organise the cultural references. Small postmodern accents remain secondary.

I worked on the continuity of the long Home page, the CRT introduction, museum-map display, collection presentation, narrative displays and visitor-guide treatment. I refined the window merchandise away from perfect symmetry and sterile showroom arrangement. Objects and printed materials are layered, partially obscured and slightly misaligned, while the central reading area stays clear. The image treatment varies across the glass rather than giving every displayed object the same sharpness.

The map page retains a domestic television display on the left and a neighbourhood cafe on the right. Walnut, tobacco brown, mustard, olive, chrome and period print graphics provide the connecting material palette. The main map remains live above the television image. A quiet decorative programme of authentic comedy stills appears within the CRT screen, with restrained scanlines, grain and glass effects. This is a timed image sequence, not a new video player or JavaScript feature. Its source and animation details are in [THEME-5-MAP-CRT-PROGRAMME.md](THEME-5-MAP-CRT-PROGRAMME.md).

For About I developed a reconstructed 1980s Italian broadcast-studio environment, with geometric scenic panels, restrained lighting and peripheral CRT monitors using authentic film imagery. The text uses the visual language of programme announcements and credits, with electronic typography limited mainly to headings and labels. It is not presented as a photograph of an actual RAI or Drive In set.

The shared Header uses cinema signage and changeable letter-board language rather than mechanical wooden controls. I retained the original title, image collections and navigation positions. The theme's representative menu colour was changed from the retired pink to mustard. Detailed design and provenance records are linked from the Theme 5 documents already in `docs`.

### Theme 6: virtual reality and future memory

Theme 6 imagines a future in which historical memory can be reconstructed and entered as a space. The accepted identity is predominantly black, white, graphite and silver, with transparent optical materials. Earlier blue/violet or more equipment-heavy studies are not the final art direction.

Home represents a virtual world still under reconstruction. Architectural mesh follows recognisable spatial geometry; point clouds help describe forms and their gradual dissolution rather than acting only as random glowing particles. Limited resolved scenery and a distant light contrast with the surrounding unfinished space. I revised the composition and image handling repeatedly to improve sharpness, scale and continuity through scrolling. The current information surfaces are thin and restrained. Earlier bulky projection tables, equipment and plastic-sheet studies were rejected and should not be listed as implemented features. The reconstruction is environmental imagery, not a live 3D scan, WebGL world or working VR application.

The map page moves into a more ordered future memory archive. On the left, transparent media contain historical images and documents at different apparent depths; they should read as memory storage rather than empty glass partitions. On the right, a more strongly curved observation surface creates a focused space for viewing monochrome historical images. Curvature establishes a functional hierarchy: the repository is mainly planar and layered, while observation is more immersive. I refined the image treatment to sit within the curved surface rather than appearing as a rectangular photograph floating above it. The original map, sidebar functions and collection remain separate interactive elements.

About uses suspended structural volumes and continuous curved architectural surfaces. Its anti-gravity character comes from the architecture rather than from decorative gadgets. A broad optical reading surface carries the original content with a clear typographic hierarchy. It does not repeat Home's reconstruction scene or the map page's extensive storage arrays.

The shared Header deliberately removes the visible photographic collage through CSS while retaining the underlying DOM and assets. Each page's environment continues behind an optical membrane. The title is monochromatic and the existing controls use dark transparent glass. The final Home/Exhibition/About navigation and Change Theme share a curved VR-visor outline with very subtle lens divisions and a shallow bridge. This contour is an SVG visual asset; it does not add a headset, hardware access or new interaction logic. Theme 6's representative colour in the shared selector is silver-grey (`#b8bdc2`) rather than the earlier cyan.

## 5. How the CSS is organised

The team uses the theme identifier on the root element, for example `html[data-theme="theme-3"]`. I scope theme-specific rules through that identifier. To distinguish pages without changing HTML, I use existing content markers: `#preview-map` for Home, `#map-page` for the map, `#item-main` for a single item, and `#documentation` for About.

```css
html[data-theme="theme-3"] body:has(> main #documentation) > footer {
  background: none;
  color: #fff8df;
}
```

This simplified example means: only in Theme 3, on a page whose main contains the documentation section, style the footer. `:has()` avoids adding classes to the team's markup. `:is()` groups alternatives when they share declarations. These selectors are necessary to isolate changes, not additional application logic. Some final declarations require `!important` because existing inline styles or more specific shared rules otherwise override them; removing every occurrence would change the design.

Grid and Flexbox organise the main zones and controls. Widths, maximum widths, padding, margins and gaps create readable spacing. `clamp()` and `calc()` keep some sizes proportional within limits. Custom properties centralise recurring colours, dimensions and control materials. A stylesheet's position alone does not determine the result: specificity, importance, conditions and shorthand resets also matter.

For environmental layers, `position: relative` establishes a reference area, and absolutely positioned pseudo-elements place decorations without creating extra content rows. `z-index` controls their order; `isolation` confines stacking where necessary. Decorative layers have `pointer-events: none`, so a glass highlight or poster edge does not intercept a map click. Opacity, gradients, shadows and masks provide material effects. These effects are local: a global filter or body opacity would also weaken the text and controls.

## 6. Images, SVG and authenticity

I used three distinct kinds of visual material: authentic historical photographs and film stills; real photographed paper or other surface textures; and generated or constructed environmental artwork. Their roles are different. A generated wall, empty CRT housing or imagined future archive can establish atmosphere, but it is not evidence of a historical place. An archival photograph retains its own date, subject and rights, even when placed inside a new composition.

SVG allows a composition to embed images, clip them to a window or screen, reuse textures and place gradients without changing the HTML. Some decorative image sequences and material effects are also contained in SVG. I checked XML validity and local references. During implementation I corrected a Live Server problem involving nested SVG markup and its injected reload script; replacing nested viewports with ordinary groups and clipping preserved the composition while allowing the background to load correctly.

Resolution and rendered size were treated as separate facts. I did not assume that requesting a large generated image produced a true 4K source. Small archival previews were not simply stretched across a desktop screen. For Theme 3 About, the photographic prints were kept at or below their source width in the approved desktop composition, while surrounding materials fill the remaining area. `cover`, `contain`, proportional crops and complete background lists are chosen according to whether cropping or full-image visibility is required.

Historical images are not automatically public domain. The source index, local font licences and individual records preserve the relevant attribution and usage information. In particular, access through a public archive catalogue does not itself establish an open licence. The final documentation should retain these distinctions and should not present generated magazine covers or invented historical documents as authentic. Asset-specific facts should be taken from their source record, since the broad source index also contains records from earlier iterations.

## 7. Responsive design, readability and accessibility

I adapted the designs for narrow and wide screens with media queries rather than separate HTML pages. Depending on the environment, columns stack, reading surfaces narrow, type sizes change and decorative objects become less prominent. The original item-strip captions must remain visible and able to wrap. A decorative composition must not create horizontal page overflow or hide the controls.

The same principle governs colour and typography. Display faces communicate the period, but paragraphs need sufficient contrast, comfortable line height and usable width. Reflections, grain and shadows remain weaker behind important text. For example, the Theme 3 footer was changed from a large dark-green panel to smaller high-contrast lettering so that it remained readable without hiding the floor.

I preserved the existing semantic links, labels, inputs, select and disclosure controls. Focus-visible styling supports keyboard use. The theme selector remains a real select; supported browsers can display the styled picker and colour samples, while the existing native behaviour is retained as a fallback. Media queries for reduced motion stop nonessential animation. These measures support accessibility, but they are not a claim of a complete external accessibility audit or universal browser certification.

## 8. Collaboration and preservation of functionality

I worked within the existing division between structure, data, behaviour and presentation. I did not replace the live floor plan with a flattened decorative image, move the map targets inside generated artwork, change the route order, remove item titles or invent new buttons. Background props, projector parts, television knobs and memory-storage effects are visual storytelling unless an original interactive control already exists there.

The current pages also contain inline layout styles supplied by the team. The shared CSS adapter and scoped overrides allow the themes to work with those structures. This is why the implementation cannot always use only a short class selector or remove all high-priority rules. A simpler-looking rule is not an improvement if it changes another page or defeats the team's wrapping collection layout.

The most recent repository check found the team's main branch already included locally. My uncommitted visual work did not overwrite their committed HTML, JavaScript or catalogue changes. No commit, push or publication is implied by this report. Source-code preservation and full behavioural equivalence are separate questions, so I also checked representative interactions rather than relying only on Git differences.

## 9. Cleanup and validation

On 15 December I reviewed the accumulated CSS rather than continuing to append overrides indefinitely. Against the working-tree styles immediately before that cleanup, I removed 104 redundant or unused declarations, 20 empty or superseded ordinary rule blocks, and the unreferenced `home-comedy-bubble-stream` keyframes. This included an unused archive variable, retired Theme 6 control-shell rules already replaced by the VR asset, and obsolete Theme 3 footer declarations. I expanded short one-line rule bodies into conventional indented declarations and corrected corrupted comments.

I did not treat every repeated selector as an error. Mobile, hover, keyboard focus, feature support and reduced-motion conditions can legitimately require different declarations. Background shorthands also reset several properties at once, so they cannot be removed by comparing isolated lines. Necessary compatibility and visual-effect rules were retained and explained in this account. Approved assets and source records were not deleted as part of this cleanup.

The final cleanup was checked in local Chrome across six themes, four page types and two widths, 1440px and 390px: 48 paired cases. The original and cleaned CSS were applied to the same loaded document, with animations and transitions frozen for deterministic comparison. There were 18,558,720 standard computed-property comparisons on elements and their before/after pseudo-elements, with no differences. Unused custom properties were not included in that count.

There were also 96 successful interaction and state checks covering map links, narrative disclosure, help disclosure, map-to-item navigation, reading voices, the item strip, return-to-narrative URLs and theme persistence. Theme menus were opened and dismissed during these checks. All 140 CSS-reached local resources existed, and reached SVGs parsed successfully. Important recent compositions were also inspected in rendered screenshots, including wide-screen and mobile views.

These are specific checks, not a promise that every possible browser, viewport, item and assistive technology was exhaustively tested. Freezing animation verifies static style equivalence during cleanup; it does not assess every moving frame. Detailed dated results are in [CSS-REVIEW.md](CSS-REVIEW.md).

## 10. What I learned and can explain at the exam

The main lesson is that environmental art direction and usable interface design must be developed together. A convincing background is not sufficient if it is hidden by the content, blurred by excessive scaling or visually disconnected from the controls. Material details also need hierarchy: the archive should not become a collection of identical glass cards, and a historical scene should not lose its subject under reflections or distressed texture.

Technically, I can explain the separation between HTML, CSS, JavaScript and JSON; theme and page scoping; the cascade and specificity; Grid and Flexbox; normal flow versus absolute positioning; background-layer order; pseudo-elements and stacking; typography and contrast; responsive queries; hover and keyboard focus; reduced motion; and image resolution versus CSS dimensions. For the more specialised effects, I can explain what SVG, clipping, masks and feature queries contribute and why they were kept separate from content and behaviour.

The final result is one exhibition with six coordinated presentations, not six separate applications. My contribution gives the historical and imagined environments their visual identities while keeping the team's original content and navigation as the functional centre of the website.

## 11. Pointers for the final documentation

- Use this account for the overall CSS and visual-design chapter.
- Use [BACKGROUND-LAYERS.md](BACKGROUND-LAYERS.md) for the current page-by-page environments.
- Use [CSS-REVIEW.md](CSS-REVIEW.md) for dated validation and cleanup evidence.
- Use individual Theme 5, Theme 6 and asset-source records for image credits and asset-specific technical facts. Older generated previews and rejected directions are process material, not current features.
- Keep the Architecture & Data account's authorship distinctions when combining the chapters; styling an existing control does not mean implementing its data or JavaScript logic.
