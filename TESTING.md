# Verification and outstanding release gate

## Completed in the ChatGPT environment
- Inspected the supplied ZIP and complete technical specification. Repaired CSS pasted into `App.tsx`; retained original dependency versions and lockfile.
- TypeScript transpile-only syntax checks of every source TS/TSX file using the locally available TypeScript compiler.
- Offline Chromium DOM smoke test using the actual transpiled components and CSS with an available React 18.2 runtime (not the locked React 19 runtime). Four recipient hashes mapped to correct envelope, greeting and proposal acceptance names. Navigated all scenes via reduced-motion mode; exercised scrapbook modal and Escape, timeline expansion, acceptance and replay. No page errors in tested flows. Tested 320px and 390px mobile and 1440px desktop envelope layouts for horizontal overflow. Animated intro/envelope/paper progression also exercised with motion enabled. These are smoke checks, not full accessibility or browser compatibility certification.
- Decoded the four standalone final QR images from the earlier card package and confirmed exact URL matches.

## Not completed / blockers
- Network access to npm registry unavailable; the exact lockfile dependency install, production TypeScript type-check, ESLint and Vite production build were not run. The included workflow performs these checks; do not consider production ready until it succeeds.
- Live domain inaccessible from the verification environment. No GitHub push, Pages settings change or DNS change made. Real phone QR scans against deployed domain remain mandatory.
- Final approved photographs, original letters, captions, reminders, licensed audio, transcripts and any bespoke proposal copy are pending. No sound playback with actual media has been tested. Audio crossfade and wax sound effects are not implemented in this skeleton; can be added once audio is supplied. No external font installed; system Georgia used. No production Lighthouse measurements, screen-reader audit, iOS Safari or physical Android testing performed. All components are bundled initially; later scene lazy-loading/performance budgets are to be measured at content integration.

## Before printing / publishing final content
Run npm ci, npm run lint, npm run build; fix any errors. Confirm domain and HTTPS. Test four QR cards on phones, including direct opening, reload, invalid URL, repeated seal clicks, skip/back/replay, longer real letter, broken media fallback, keyboard and reduced motion. Confirm privacy consent and review real media rights. Approve each recipient's content and remove preview marker only after review.
