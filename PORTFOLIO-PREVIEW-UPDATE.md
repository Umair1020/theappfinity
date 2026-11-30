# Portfolio preview update

- Latest final source project retained; only portfolio component, scoped CSS, local gallery metadata and two reference-image excerpts added/updated.
- Desktop hover moves naturally tall artwork to the bottom and resets on mouse leave. Short thumbnails use an animated pan/zoom fallback. Reduced-motion users do not receive the hover animation.
- All project cards open a fullscreen dark-overlay dialog with a scrollable image area, close button, Escape/outside-click dismissal and body scroll lock. Case-study cards retain their internal detail link inside the preview.
- The first web project uses the two available excerpts from the supplied screenshots, not an original continuous full-page asset. Other reference thumbnails remain unchanged; the available case-study screenshots are included in their preview galleries. To obtain full-length scrolling on every website card, replace the thumbnail with its original tall screenshot (natural-height overflow is measured automatically).
- Isolated Chromium React component test passed: hover travel and reset, modal scrolling and Escape, all four tabs, expanded case-study preview and 390px modal width. Full Vite production build was not verified in this environment.
