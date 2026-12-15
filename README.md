# Promake Studio website

Static site for Promake Studio: "We are weird and mad so you can look good."

Rebuilt in December 2026 after the studio's references (Deco Code, Zeitler, Playmaker, De Jong, Panko): dark and minimal, huge tight type, numbered sections, and one 3D sculpture made from Promake's own shapes that rearranges itself as you scroll.

## Files

- `index.html`: every page's markup. Pages switch with the URL hash: `#work`, `#work/humann`, `#studio`, `#playground`, `#lab`, `#blog`, `#contact`.
- `css/site.css`: all styles, dark and light themes.
- `js/data.js`: the content. Edit `STORIES`, `CLIENTS`, `OURS`, `POSTS`, `SERVICES`, `STEPS`, `BELIEFS` and `MARKS` here.
- `js/app.js`: rendering, routing, story template, scroll effects, contact form (opens the visitor's mail app).
- `js/scene.js`: the 3D sculpture (Three.js). Each section picks a formation with `data-scene` (`totem`, `drift`, `ring`, `line`, `grid`, `story`); story pages recolour it with the client's palette.
- `js/playground.js`, `js/lab.js`: the poster Playground and the Brand Lab.
- `assets/vendor/`: Three.js r160, bundled so the site needs no script CDN.

Open `index.html` through any static server to preview (ES modules don't load from `file://`), e.g. `python3 -m http.server`. GitHub Pages serves the `main` branch.
