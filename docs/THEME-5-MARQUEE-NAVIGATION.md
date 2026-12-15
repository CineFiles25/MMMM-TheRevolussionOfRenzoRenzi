# Theme 5: cinema changeable-letter navigation

The header navigation and Change Theme control use one cinema programme-board vocabulary: dark horizontal letter grooves, slim aluminium edges and raised cream plastic-like lettering. Very small baseline rotations on two links suggest hand-set labels without changing their hit areas. The existing active-page underline remains. Hover and keyboard focus retain visible high-contrast feedback.

The mechanical knob, control-key backgrounds and indicator lamps were removed from the header. The information control stays available beside theme selection. The existing native select is preserved, including its browser fallback, accessible name, options and original event handlers. Where customizable select rendering is supported, theme colours appear as rectangular programme swatches rather than illuminated lamps.

Scope: `css/theme-5.css`, header material rules and theme-specific variables only. The shared stylesheet continues to own geometry and responsive layout. No HTML, JavaScript, content, backgrounds or body design changed. This header treatment applies consistently to Theme 5 Home, map, item and About pages. Other themes are unaffected.

Validation: desktop 1280px and mobile 390px Home checks passed for navigation, information popup, opening the theme menu, selecting another theme, restoring Theme 5 and opening the museum map with theme persistence. Map, item and About screenshots at both widths showed no page overflow or navigation/theme-control overlap. All three navigation labels retained cream lettering. No new image assets were needed.
