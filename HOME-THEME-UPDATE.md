# Unified TheAppfinity homepage design
- Based on the six-review-logo source ZIP; all previous content, routes, prices, image assets and functionality are retained.
- The original hero CTA blue (#0752E0), gradient, radius, hover and shadows define active/primary controls. Ghost CTA styling defines inactive controls.
- Pricing and portfolio share the same responsive panel width (1280px maximum), header layout, gutters and heading scale. Home section titles share clamp(32px, 4vw, 56px) / weight 800. Hero H1 and card titles keep their separate typographic roles.
- Seven hero service chips, including AI Integration & Automation, Digital Marketing and SEO. Explore Services now links to /services.
- Shared visual rules: src/styles/home-theme.css. Existing Geist typography remains in src/styles/unified-font.css.
- QA: all source modules transpiled in a temporary browser harness. Local asset files retained; live-server navigation is blocked in the test environment, so browser interaction tests used a MemoryRouter harness with the same components. Pricing/portfolio/technology filters, preview close, all 39 projects, 7 service chips, matched desktop styles and responsive section sizes verified. Standard Vite production build not verified (registry/network restricted).
