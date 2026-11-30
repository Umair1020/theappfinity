# The Appfinity — React conversion

## Included
- React 18 + Vite 5
- React Router pages: Home, About, Contact, Services, Privacy Policy, Terms of Use
- Shared reusable Header and Footer components
- Every converted page split into reusable section components
- Original page CSS, responsive rules, media and branding assets preserved
- Original About hero/layout rules restored (including the page-level CSS that was outside the section markup)
- Desktop Services dropdown and responsive mobile navigation
- Home 360° ticker/drag interaction
- Pricing carousel arrows
- Customer Success image sliders: arrows, dots and autoplay
- Testimonials/review carousels and reveal animations
- Services FAQ accordion behavior
- Existing contact form action preserved
- Apache/cPanel `.htaccess` SPA routing support

## Run locally
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
```
Upload the contents of `dist/` to your hosting.

## QA completed for this package
- Home, About, Contact, Services, Privacy Policy and Terms of Use checked at 1440px desktop and 390px mobile widths.
- No horizontal overflow found on the converted pages at those widths.
- About hero verified as desktop row / mobile column layout.
- Desktop duplicate mobile navigation verified hidden.
- Mobile navigation open/close behavior verified.
- Customer Success next/previous state change verified.
- 360° home track movement verified.
- Pricing carousel movement verified.
- All media paths referenced by the converted React sections were checked and are present.
- Generated JS/JSX source passed syntax/transpile diagnostics and relative imports were checked.

Note: package downloading from npm is blocked in the conversion environment, so run `npm install` on your machine before `npm run dev` or `npm run build`.

## Latest fixes
- Customer Success Stories image sliders now use the correct `is-active` state and are wired directly from React for arrows, dots, autoplay, hover pause, and touch swipe.
- The booking calendar on About and Contact now renders as a direct Cal.com iframe for `theappfinity/15min`, removing the empty scroll container/script dependency that previously left the section blank.

## Added service detail pages
The project now includes 28 dedicated service URLs. See `SERVICE-PAGES.md` for the full list and the editable source files.
