# UnitFlow | Light Green Theme

A buildless, offline-ready HTML/CSS/JavaScript project. No server, API key, framework, package manager or installation required.

## Run
1. Extract the ZIP.
2. Keep all folders and files together.
3. Open index.html in Chrome, Edge, Firefox or another recent browser.

## Project layout
- index.html — main conversion interface; no embedded CSS or JS.
- guide.html — a working second page demonstrating the common theme.
- page-template.html — starter copy for additional tools/pages.
- assets/css/theme.css — shared colour variables, header, footer, typography, panels, forms, buttons, and basic layout.
- assets/css/converter.css — converter-specific styles and responsive grids.
- assets/js/units.js — the 20 categories, 176 units, base conversion factors, and temperature offsets.
- assets/js/converter.js — the calculator, selection, swapping, rate table, copying and live-result logic.

## Add a new page
1. Copy page-template.html to a descriptive filename in the project root.
2. Update the title, heading, page description and content.
3. Keep the stylesheet link to assets/css/theme.css. Add a page-specific CSS file only if required.
4. Update navigation links on index.html, guide.html and the new page. Set class="nav-link current" and aria-current="page" only for the page that is currently open.
5. Use existing utility classes (shell, page, hero, panel, content-panel, content-grid, button primary/secondary, select and label) to maintain consistent appearance.

To change the theme site-wide, edit the CSS variables at the top of theme.css. Existing HTML pages share that file.

## Conversion notes
- The project preserves the original 176 units and 20 categories.
- Temperature is calculated using offsets, not just a linear multiplier.
- The example bigha value is not an official local measurement. Define the correct size for the locality. A biswa is assumed to be 1/20 of a bigha.
- All calculations take place in the browser.
