# React portfolio

The portfolio now runs on **React 19 + Vite**, with React Router client-side navigation, GSAP motion, and SVG icons. The existing designs, copy, project data, image assets, resume, responsive layouts, and theme are retained.

## Run locally

This folder is a self-contained React application. Run commands from `react-portfolio/`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to create `dist`, and `npm run preview` to inspect the production build. Opening `index.html` directly as a file no longer runs the application.

## Structure

- `src/pages/`: Home, Work, About, Career, Contact, Design Lab, case studies, and the immersive 404.
- `src/components/Navigation.jsx`: persistent desktop/mobile navigation, separate More button, pointer dragging, and command search.
- `src/components/Projects.jsx`: shared project cards, filters, and previews.
- `src/components/SkillsMarquee.jsx`: continuous, draggable, hover-paused skills strip.
- `src/components/Learning.jsx`: certification filters and education.
- `src/components/UI.jsx`: links, SVG icons, mascot, footer, and calls to action.
- `src/hooks/useDraggableTabs.js`: mouse/touch dragging across the full navigation pill, pointer capture, cancellation, and click suppression.
- `src/hooks/usePageEffects.js`: route metadata, scroll restoration, entrances, and reveal cleanup.
- `src/data/site.js`: project, skill, certificate, and education content. Add project hero images to each study’s `screens` list.
- `css/`: retained portfolio design styles; `src/react.css` adapts the React mount point and SVG sizing.
- `assets/`: existing artwork and logos, copied to the build unchanged.

Internal links use React Router, so navigating does not reload the document or remount the shared navigation. Resume downloads, email links, external profiles, and full-resolution award images remain normal browser links. The slideshow supports arrows, keyboard navigation, touch scrolling, five-second auto advance with seamless looping, and hover/focus pause. Reduced-motion preferences and hidden tabs pause ambient animation.

## GitHub Pages

The repository-root workflow is at `../.github/workflows/deploy.yml` and builds this folder. In the repository’s **Settings → Pages → Source**, choose **GitHub Actions**, then push the project. The workflow builds and deploys **`dist`**. Do not deploy the unbuilt source folder as the website.

The build emits `.html` entry aliases so existing `work.html`, `about.html`, `case-study.html?id=...` and other URLs keep working on refresh. The two older redirect URLs are preserved. Relative assets support project hosting such as `/Smruti_Ranjan/`; `404.html` handles unknown links.

## Browser checks

```sh
npx playwright install chromium webkit
npm test
npm run build
npm run test:deploy
```

Tests cover desktop Chromium, mobile Chromium, and mobile WebKit: page rendering, overflow, assets, client-side navigation, project filters, slideshow controls, More/drag navigation (including laptop responsive views and real Chromium touch input), theme, search, skills, creative filters, and reduced motion. WebKit automation does not replace a physical iPhone check.

## Navigation colors

Edit `src/styles/navigation.css`. The `--nav-glass-bg` variable in `:root` sets the dark-theme background for both the top navbar and bottom pills. The same variable in `[data-theme="light"]` sets their light-theme background. The last RGBA number controls opacity (0 is transparent, 1 is opaque). `--nav-glass-filter` controls frosting, and `--nav-selected-bg` controls the active More button. All navigation surfaces use one shared CSS rule.

## Performance

Legacy static pages, duplicate assets and unused design styles have been removed. GSAP is loaded once as a separate animation chunk after React can render; reduced-motion users do not need that chunk. Internal pages remain in the main application bundle so navigation stays immediate.
