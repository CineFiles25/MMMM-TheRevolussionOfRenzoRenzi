# Theme 5: unified cinema signage header

The Home, Exhibition/map and About headers share a 1970s–1980s cinema signage system. The exact existing site-title text remains live in the DOM, styled as uppercase condensed moulded ivory lettering with a restrained red edge. It replaces the script face and olive rectangle. Charcoal backing protects the title over pale publicity images in the existing stacked mobile layout.

The existing Home collection of five publicity images is preserved in `commedia-cinema-publicity-header.svg`. The existing three film stills used by the other pages are preserved in `commedia-cinema-stills-header.svg`. Both assets reuse the original embedded image bytes, with flat printed-paper supports, slim aluminium divisions and subtle glass reflections. They contain no shop-perspective or urban-reflection scene. The root artwork and individual images retain their aspect ratios; narrower headers crop the strip rather than stretching faces. There is one SVG root in each file for Live Server compatibility.

Navigation and the native theme select retain their original labels, links, option values, accessible names, handlers and hit areas. The shared stylesheet continues to own header layout, grid, dimensions and alignment. The theme adds letter-board tracks, modest plastic-letter relief and aluminium-edge shadows. Active underlines, focus outlines and the information popup remain available. No wooden controls, mechanical knobs or antique brass were added. The Home body storefront and all page bodies are unchanged.

Only `css/theme-5.css` and two new self-contained SVG assets were used. No HTML or JavaScript edits. The previous CSS is preserved in the local design archive.

Validation: desktop 1280px and mobile 390px Home checks passed for information popup, native theme picker, theme switching and persistence, museum navigation, no horizontal overflow and retained section counts. Map, item and About checks at both widths showed no overlap between navigation and theme controls. Source-image bytes were reused rather than regenerated. The final mobile title backing is a contrast-only rule.
