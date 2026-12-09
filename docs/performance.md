# Performance and accessibility

## Image budget

The hero and map use the same original landscape on desktop. At 680 CSS pixels or below, the portrait hero uses a separate crop that preserves the lookout and the trail. The avatar uses a single six-frame sprite sheet. Project illustrations use CSS, and the résumé PDF downloads on request.

| Asset | Dimensions | Size |
| --- | ---: | ---: |
| Desktop landscape | 2172 × 724 | 318,642 B |
| Mobile hero crop | 860 × 587 | 115,742 B |
| Explorer sprite | 180 × 40 | 1,726 B |

The responsive crop reduces the hero image transfer by 63.7%. Matching media queries in the entry HTML preload the selected hero image at high priority. The phone layout keeps the chapter links and reuses the mobile crop for its small animated travel strip. The two locally hosted WOFF2 fonts total 44,304 B and use `font-display: swap`.

## Production build

The Vite build emits a single JavaScript bundle and one stylesheet. This build snapshot excludes external assets and server response headers. Compressed columns represent gzip level 9 and Brotli compression applied locally.

| Output | Raw | Gzip | Brotli |
| --- | ---: | ---: | ---: |
| Entry HTML | 797 B | 418 B | 285 B |
| Stylesheet | 28,230 B | 7,308 B | 6,480 B |
| JavaScript | 258,195 B | 80,304 B | 69,168 B |

Both the root build and an alternate `/portfolio/` build succeeded. The alternate stylesheet points to art and font URLs under its configured path.

## Scroll and interaction

- Native scrolling keeps the résumé in document flow. A passive listener batches scroll and resize measurements in `requestAnimationFrame`.
- Horizontal scenery and avatar movement use CSS transforms. The sprite animation pauses after 150 ms without a scroll event.
- Section entrances use a one-shot intersection observer and short opacity and translation animations. Content starts visible, including when the observer is unavailable.
- The reduced-motion mode freezes scenery and the sprite, skips entrance transitions, and navigates immediately to chapter links. Theme, sound, and collectibles remain independently usable.
- Chapters use named regions, heading focus after chapter navigation, and an in-page skip link. Form labels and controls use native elements.
- Trail stats store aggregate counts in the current browser. Form input values stay out of those counters.

## Measurement scope

Asset sizes come from the delivered files. The animation and accessibility notes come from inspecting the React hooks, DOM markup, and CSS. Separate local browser verification was limited by the shell environment. System Chromium refused its sandbox helper and isolated Playwright Firefox timed out after reporting a read-only namespace UID map. Frame rates and Core Web Vitals need a browser trace on the intended device and network.
