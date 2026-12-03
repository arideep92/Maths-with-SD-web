# Maths with SD — Production Readiness Audit

**Audit date:** 2026-12-03  
**Production URL:** <https://maths-with-sd.pages.dev/>  
**Scope:** Current workspace source, static export/deployment configuration, production-page smoke checks, response headers, dependency audit, asset inventory, accessibility/SEO review, and declared licensing.  
**Change boundary:** This audit added reports only. No application source, configuration, assets, deployment, or production data were changed.

## Executive summary

The site is a single-page Next.js App Router application exported as static files and served from Cloudflare Pages. The production page and its primary course, review, navigation, and theme interactions were exercised. The smoke checks found useful baseline controls: HTTPS redirect, several protective response headers, no measured horizontal overflow at seven mobile widths, and no broken internal section targets.

The site is **not fully production-ready for an unqualified sign-off**. Highest-priority follow-up is to triage the current npm advisories, including a high-severity PostCSS finding in the production dependency tree and high findings in the Wrangler/Miniflare tooling chain. These are audit findings, not proof that the static website is exploitable: PostCSS and the tooling are build-time components, and applicability depends on the way builds are run. Do not apply npm's suggested major-version changes blindly.

Other material follow-up:

1. The published WhatsApp links contain prefilled text but no business number, so they open WhatsApp's generic recipient-selection flow.
2. A collapsed mobile course category still exposes descendants to browser visibility/focus checks.
3. Review-carousel dot targets are substantially smaller than recommended touch-target sizes; the current tab semantics also lack the full tab-panel relationships.
4. The deployed page's organization-level `AggregateRating` is self-serving review markup and is not eligible for Google's review-snippet feature under Google's current guidance.
5. The production audit browser failed to render once in normal-motion mode but rendered with reduced motion. That browser could not create WebGL contexts, so this is a **reproduction/real-device validation item**, not evidence that all production users see an error.
6. Asset provenance and attribution are not adequately evidenced in the repository. This is an ownership/compliance verification gap, **not a finding of infringement**.

### Findings at a glance

| ID | Severity | Area | Finding |
| --- | --- | --- | --- |
| A-01 | High — triage | Dependencies | `npm audit` reports one high production-tree advisory (PostCSS). |
| A-02 | High — triage | Dependencies | Three high findings affect the Wrangler/Miniflare/`ws` deployment-tooling chain. |
| A-03 | Medium | Accessibility | Hidden mobile course accordion content remains exposed to visibility/focus checks while collapsed. |
| A-04 | Medium | Accessibility | Review-carousel dot targets are substantially smaller than recommended touch-target sizes; tab semantics lack complete panel relationships. |
| A-05 | Medium | Accessibility | Desktop course tabs need complete relationships and keyboard behavior. |
| A-06 | Medium | Enquiries | Production WhatsApp links have no configured recipient number. |
| A-07 | Medium | SEO | `EducationalOrganization` JSON-LD publishes a self-referential 5.0/126 `AggregateRating`. |
| A-08 | Medium | Security | The inspected HTTPS response lacks HSTS. |
| A-09 | Medium | Security | Static `/assets/*` paths are cached as immutable despite not being content-hashed. |
| A-10 | Medium — verify | Runtime | Normal-motion production smoke test failed in a browser with WebGL unavailable; reduced-motion test passed. |
| A-11 | Medium — owner verification | Licensing | Asset manifest's source/license assertions lack evidence sufficient to verify attribution and redistribution conditions. |
| A-12 | Medium — owner verification | Licensing | Portrait and review-text rights/accuracy need owner confirmation. |
| A-13 | Low | SEO | Production `/sitemap.xml` returns 404; `robots.txt` does not advertise a sitemap. |
| A-14 | Low | SEO | Open Graph/Twitter image and favicon are not declared/present in the checked production page. |
| A-15 | Low | Performance/maintenance | `public/assets` is about 7.7 MB; source references only four of its 42 files, which are still included in the static export. |
| A-16 | Low | Documentation | README feature and color descriptions do not fully match the current page. |
| A-17 | Low | UX | Clipboard-copy failure is silently swallowed in the admissions component. |
| A-18 | Low | Tooling | `next lint` passes but emits a deprecation warning. |
| A-19 | Low | Dependencies | Review whether the separate `@types/katex` package is still needed. |

The full issue register, including evidence and recommendations, is in [MATHS-WITH-SD-ISSUE-REGISTER.csv](./MATHS-WITH-SD-ISSUE-REGISTER.csv). The per-file rights and provenance inventory is in [MATHS-WITH-SD-ASSET-LICENSE-AUDIT.md](./MATHS-WITH-SD-ASSET-LICENSE-AUDIT.md).

## Project and deployment

- **Architecture:** Next.js App Router, React, TypeScript, Three.js / React Three Fiber, KaTeX, and GSAP.
- **Rendering/deployment:** `output: "export"` in `next.config.ts`; Wrangler Pages configuration uses `./out` as the build output directory. `package.json`'s deploy script builds then deploys `out`.
- **Routes:** A single-page experience with in-page sections; no server routes or API endpoints were identified in the reviewed source.
- **Environment:** `.env.example` describes optional public contact values. `NEXT_PUBLIC_*` values are included in browser output by design; they must never contain secrets. The checked production build has an empty WhatsApp recipient.
- **Repository provenance:** The supplied workspace is not a Git repository, so commit history, tracked-file status, change authorship, and origin metadata could not be audited.
- **Cloudflare account configuration:** Dashboard build command, Node version, custom-domain configuration, and account-level rules were not available for inspection. The deployed Pages URL responds, and the checked Wrangler output directory matches the static export setup.

## Checks performed and results

### Build, code quality, and dependency checks

| Check | Result | Notes |
| --- | --- | --- |
| `npm run lint` | Pass | Emits a deprecation warning for `next lint`; plan migration to the supported ESLint CLI before a Next.js upgrade. |
| `npm run typecheck` | Pass | `tsc --noEmit`. |
| Production build | Pass | A production build had passed in this workspace before this audit; static export was generated. Reported first-load JavaScript was about 246 kB. |
| Automated project tests | Not available | No project test/spec files or test runner were identified. |
| `npm audit` | 6 findings | 1 low, 1 moderate, 4 high, 0 critical. Full details are summarized below. |
| `npm audit --omit=dev` | 3 findings | 1 low, 1 moderate, 1 high. This classifies dependencies, not public reachability in the static site. |

The currently installed direct versions include Next.js 15.5.29 and KaTeX 0.16.47. The audit reports:

- **Production dependency tree:** KaTeX low (`GHSA-238p-pmpm-9mq7`), Next.js moderate through PostCSS, and PostCSS high (including `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, and `GHSA-r28c-9q8g-f849`).
- **Full dependency tree:** in addition to the above, Wrangler, Miniflare, and `ws` have high-severity findings. The reported `ws` advisory is `GHSA-37g9-w4hg-h9qr`.
- KaTeX input currently comes from application-owned formulas, `trust` is not enabled, and no user-supplied formula flow was identified. This narrows the apparent input exposure but does not remove the need to update.
- PostCSS and the Wrangler/Miniflare chain appear to be build/deployment tooling for this static site. Review the exact locked dependency paths and build isolation before treating them as a production runtime exposure.
- npm's suggested fix options include major-version changes/downgrades. Validate a supported patched version and run build/typecheck/smoke tests; do not blindly accept those suggestions.

### Production browser smoke checks

The production URL was checked in an integrated browser:

- At 320, 360, 375, 390, 393, 412, and 430 CSS-pixel viewport widths, no horizontal overflow was measured in the tested reduced-motion run.
- Desktop rendering was inspected; mobile navigation opened and closed with Escape; course filtering/selection and syllabus expansion worked; review navigation worked; and theme persistence worked.
- All checked in-page anchor targets existed. Open-in-new-tab links inspected in source include `noopener noreferrer`.
- A normal-motion browser run showed a client-side application-error screen; a run with reduced motion emulated loaded. This audit browser could not create WebGL contexts. The failure should be reproduced on supported physical devices/browsers and with a working GPU before it is treated as a general production defect.
- The Google Maps iframe uses a lazy-loaded map. No real enquiry was sent and no personal data was submitted.
- No local Next.js development server was listening on `localhost:3000` at the time of this audit; production-vs-local visual parity was therefore not assessed in this pass.

### Performance and runtime behavior

- `public/assets` contains 42 files, totaling about 7.7 MB. The generated `out` directory was about 12 MB. The four source references under `public/assets` are the teacher portrait and three posters; unused files are still copied to the static export. Static inclusion alone does **not** mean those files are downloaded on every page visit.
- The posters are small (roughly 5–19 KB each); the larger unused items include video encodes and compass texture maps. Consider removing or archiving unreferenced media after verifying rights and future use.
- The hero intentionally keeps its WebGL render loop active while the browser tab is visible, except when reduced motion is requested. This matches the explicit always-active design request but is a battery/thermal tradeoff, especially on mobile. It pauses for hidden tabs and reduced-motion preference. The story canvas is gated by viewport visibility.
- No Lighthouse CLI run, CrUX data, field Core Web Vitals, network-throttled run, or physical-device GPU/FPS measurement was available. No CWV score or FPS claim is made.

### Accessibility

**Observed issue — mobile course accordion:** `CoursesScene.tsx` visually collapses category content with grid rows and `overflow-hidden`, but leaves all descendants mounted. In the browser check, a child enquiry link in a collapsed category remained reported as visible/focusable with a non-zero box. Add correct hidden/inert behavior or conditionally remove the closed panel from the accessibility tree while preserving the intended animation.

**Observed issue — review controls:** The review dots are buttons with `role="tab"` and 8px height (the active one is 24×8 px). This is below the WCAG 2.2 AA 24×24 CSS-pixel target-size requirement unless a defined exception applies; the adjacent spacing does not meet the spacing exception. The `tablist` should also have a coherent pattern: selected tab, corresponding tabpanel, `aria-controls`, and keyboard behavior. If these controls are a carousel rather than tabs, use carousel/button semantics instead.

**Desktop course tabs:** The course tab implementation was observed without complete `aria-controls`/roving-tabindex semantics. Review the tablist's accessible tree and keyboard arrow-key behavior; either complete the ARIA tabs pattern or use simpler button/list semantics.

**Not tested:** Physical Android/iOS, VoiceOver, TalkBack, NVDA/JAWS, switch access, zoom/reflow, contrast sampling, and automated axe/WCAG scanning. Browser smoke tests are not a substitute for assistive-technology testing.

### SEO and structured data

- The page emits a descriptive title, description, canonical URL, Open Graph title/description, Twitter summary card, and `robots` metadata.
- The production page's canonical/social URL is the Pages hostname. Confirm this is the intended public canonical before adopting a custom domain.
- No OG/Twitter image or favicon link was found in the checked page/source.
- Production `/sitemap.xml` returned 404; `robots.txt` allows all crawlers but has no sitemap directive. A sitemap is recommended if the site will be indexed as a public business site.
- JSON-LD contains an `EducationalOrganization` with a 5.0 rating and 126 reviews. Google's [review-snippet documentation](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#self-serving) states that reviews about an `Organization` are supported only when the page captures reviews about **other** organizations, and it documents the self-serving-review restriction. Remove the `AggregateRating` for this organization if the business is rating itself; retain only verified facts and validate any revised structured data.
- Google review cards and counts are hardcoded. Their present accuracy, review recency, and permission to republish full review text were not independently verified.

### Security and privacy

The inspected production response included a Content Security Policy, `Permissions-Policy`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: DENY`; HTTP redirects to HTTPS. The CSP also sets `frame-ancestors 'none'` and permits the Google Maps iframe. The production CSP allows inline scripts/styles. That weakens CSP's value as an XSS mitigation, although inline code is common in static Next.js output; consider hash-based script allowances if practical and confirm with a deploy smoke test.

- **HSTS absent:** The inspected HTTPS response did not include `Strict-Transport-Security`. Configure this at Cloudflare only after confirming HTTPS coverage and intended subdomain policy.
- **Immutable cache on unhashed files:** `public/_headers` applies a one-year immutable cache to every `/assets/*` URL. Those filenames are not content-hashed; replacing a file in place can leave browsers/CDNs with stale content. Use versioned/content-hashed URLs or a revalidation policy for mutable public asset paths.
- `next.config.ts`'s development-only CSP includes `'unsafe-eval'`; this was not the production `public/_headers` policy.
- The source scan found no analytics, advertising, cookie-consent, or session-recording implementation. A Google Maps embed and external Google/WhatsApp links are present. This is not a legal privacy review; verify actual Cloudflare analytics/configuration and publish a privacy notice if personal data or analytics are introduced.
- No backend enquiry form or server-side PII storage was identified. The static WhatsApp link opens a third-party service with a prefilled message.

### Documentation and maintainability

- README describes the site as restrained 3D and refers to Discover/Understand sections; current page structure and visual behavior have moved on. It also describes color tokens that do not exactly match the current layout. Update the README when convenient.
- The README says to copy `.env.example`; confirm the production build/deployment environment sets the intended WhatsApp number and contact details.
- `@types/katex` is present although the installed KaTeX package ships TypeScript declarations. Confirm whether the extra package is still needed before removing it.
- The `next lint` script passes but is deprecated; migrate as part of a planned tooling upgrade rather than mixing it into a security patch without tests.

## Prioritized remediation roadmap

### Before the next production release

1. Triage the npm audit results by exact lockfile path and affected build/runtime boundary. Update to supported patched versions, starting with PostCSS/Next and the Wrangler/Miniflare chain; keep changes compatible with Next 15 unless a deliberate framework upgrade is planned. Re-run lint, typecheck, export build, and production smoke checks.
2. Confirm and set the intended `NEXT_PUBLIC_WHATSAPP_NUMBER` in the Cloudflare Pages production build. Verify the generated links open a chat with the correct business account; do not expose credentials in any `NEXT_PUBLIC_*` value.
3. Fix the collapsed course-panel accessibility behavior and choose/implement a correct semantic pattern for review controls. Recheck keyboard focus and accessible names.
4. Validate the normal-motion WebGL experience on real supported desktop and mobile browsers with GPU acceleration. If any supported case still errors, capture the browser/OS/GPU and console trace and fix the root cause or improve the fallback.

### Next maintenance cycle

5. Remove the self-serving organization `AggregateRating` or replace it with schema that accurately describes eligible third-party reviews; verify claims and review count with the owner.
6. Confirm the HSTS policy and correct cache policy for non-hashed assets.
7. Verify asset/font provenance and permissions; add direct source URLs, creator, exact license/version, required credit, modification notes, and license copies/attribution. Confirm portrait and review-text rights with the owner.
8. Add sitemap and social image/favicon if search/social previews are in scope.
9. Run a real screen-reader/keyboard/mobile audit, a Lighthouse lab run, and field metrics after publishing changes. Document baselines rather than claiming scores without measurements.

### Backlog

10. Remove/archive unused assets only after their rights and future use are resolved; update README and `next lint` script.
11. Add a focused automated test suite for navigation, course filtering/accordion semantics, and rendering fallback behavior.

## Limitations

- This is a point-in-time audit of the supplied workspace and public production URL, not a penetration test, legal opinion, or Cloudflare-account audit.
- No source/deployment changes were made, no enquiry was submitted, and no personal information was entered.
- No git history was available.
- Browser GPU limitations prevented a definitive ordinary-motion WebGL validation; no physical devices, screen readers, Lighthouse/CrUX, or field telemetry were tested.
- License declarations in the source manifest were treated as claims to verify, not proof that an asset is unlicensed or improperly used.
