# Homepage section update

- Replaced the old `Section02` intro on the homepage with the supplied Who We Are layout: six review cards on the left, four metric cards on the right, and an About link.
- Added a portfolio showcase with Web, App, Software and Marketing tabs, functional subfilters, six initial cards per category, and project previews. The 24 reference thumbnails are cropped from supplied screenshots; full-resolution original artwork and URLs were not supplied. Existing mobile and CRM/ERP case studies are linked in expanded results. Web/Marketing See More links to the existing case-study index because additional source projects were not provided.
- Added six vertical technology category tabs, grouped technologies and responsive columns. Existing local technology icons are reused where available; other tiles use initials. On narrow phones the tabs wrap above the content to avoid a cramped grid.
- Preserved original header/footer, existing featured case studies, and all other page source.
- The reference's review scores, award descriptions and metrics are reproduced as provided, not independently validated; verify before publication. The previous homepage had different metrics.

## Run

Extract the ZIP, open the `theappfinity-react` folder in VS Code, then run `npm install` and `npm run dev` (or `npm.cmd install` and `npm.cmd run dev` in restricted Windows PowerShell). Use `npm run build` for production. `node_modules` is omitted intentionally to allow the correct dependencies to be installed on each platform.

## Checks

JSX parsing passed. A local Chromium preview using the included React libraries and a temporary TypeScript-transpiled preview (not the production Vite build) confirmed the new sections render, portfolio category switching, expanded Software list, project preview, and all technology tab switches. At 390px width the three new sections showed no horizontal overflow. Vite production build could not be verified because the original archive contained Windows-specific native dependencies and registry access was unavailable in the Linux environment.
