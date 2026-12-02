# Verification record — 2 December 2026

## Palette comparison update

Source commit `49e962c14468e197bf57b2d0cfe24de0b6a98b3a` adds navy as the default, preserves green with a URL parameter and adds `/design-comparison/`. The production build produces 27 pages and all 18 Node checks pass, including key navy text contrast combinations. Manual Chrome review confirmed both desktop previews use matching content and imagery, mobile previews switch correctly, and full-version links are available. Preview iframes are inert and hidden from the accessibility tree; accessible full-version links provide exploration.

GitHub Actions run `46966225258` is still installing browser engines at the time of this record. Its 171 configured browser cases must not be described as passed until the run completes. The earlier 147-case result below applies to the previous implementation, not to this palette update. No Vercel deployment or real payment was performed in this update.

## Completed

Production build: passed (`npm run build`). Automated Node tests: 10 passed, 0 failed (`npm test`). JavaScript syntax checks and Prettier formatting: passed.

Chrome browser audit with axe-core 4.11.0, WCAG 2 A/AA, WCAG 2.1 AA and WCAG 2.2 AA tags: **40/40 cases passed, zero reported violations and zero horizontal overflow**. Coverage: all 22 pages at 1366px; home, services, contact, consultation, fees and payment at 320px, 375px and 768px. Images were also checked for observed load failures during the audit. The audit page and axe runtime are local development tools and are excluded from production output.

First pass exposed partial-opacity text during the former page fade, two low-contrast secondary text styles and a small navigation overflow at 320px. Removed the page fade, darkened affected text and corrected narrow navigation sizing, then repeated the complete matrix with no failures.

Manual Chrome review: desktop homepage and original logo; mobile homepage at 375px; mobile navigation opening and Escape dismissal; service search matching only Student visas and its no-match state; service-to-consultation preselection (original implementation retained); visible contact and WhatsApp links.

PayPal integration: the SDK loaded with the original site's public merchant client ID and GBP currency. The **PayPal** and **Debit or Credit Card** buttons both rendered in the browser for a £52 telephone consultation. No PayPal button was pressed, no order was created, no card details were entered, and no money was transferred. Input validation, order payload, completed and pending capture handling, and cancellation were verified with mocks.

Fonts are hosted locally with sans-serif and serif fallbacks. Body text, form inputs, labels and navigation were enlarged; touch targets, keyboard outlines, skip link, menu expanded state, current-page announcement, reduced-motion support, accessible labels and live statuses were checked.

## Limits

Automated axe results are not a complete accessibility certification. Real assistive-technology testing, Safari/WebKit, Firefox, iOS and Android physical devices have not been tested. CSS uses established flex/grid, media queries and standard controls; browser compatibility beyond Chrome is an implementation aim, not a measured result.

PayPal availability varies by merchant, domain, buyer, region and funding eligibility. A live/sandbox financial transaction was not performed. The original browser-based integration has no backend invoice reconciliation or fulfilment, and the practice must verify receipts in PayPal. The form prepares an email in the visitor's mail application; it does not provide server-side message delivery or automatic appointment confirmation.

Telephone and WhatsApp numbers were matched to the original published website; no call or message was sent. Client review of professional disclosures, current fees, privacy/complaints policies and domain settings remains necessary before replacing biaap.com.

## Original-font and courthouse update

Restored the original site's Playfair Display headings and Open Sans body text, verified against its published CSS. Fonts remain local assets with their licences. Repeated the full 40-case browser matrix after the font change: 40 passed, zero axe violations, zero horizontal overflow. Replaced the interim image with Utku Kaplan's Royal Courts of Justice photograph, then checked the final homepage at 320, 375, 768 and 1366 pixels: all four passed. Desktop and mobile crops were visually reviewed. The ten automated tests and production build also pass.

## UK technical review and three-engine compatibility — final result

This section supersedes the earlier statement that Firefox and WebKit had not been tested.

Final tested code commit: `9483e0a23b1a94794a09d0aa1289c34e2a8242bc`. GitHub Actions run `46960474347`, “Website accessibility and compatibility”, completed successfully on 2 December 2026. The actual run logs report **147 passed (1.8m)**. That is 49 cases each in Chromium, Firefox and WebKit: all 26 desktop routes, 18 narrow-viewport cases, and five functional/accessibility scenarios per engine. The 15 Node tests and production build also passed in that run. Browser fixtures use HTTPS and the configured CSP/HSTS. Font loading is explicitly checked rather than inferred from a fallback rendering. WebKit tests are engine tests, not a claim of testing every Safari version or physical Apple device.

The local Chrome browser audit additionally passed **44/44** WCAG/layout cases, including all four new policy/information pages. Manual checks confirmed the enquiry error summary is announced and focused and that video players remain absent before a visitor opts in. Formatting checks passed. The production dependency audit reports zero vulnerabilities; the production site has no runtime package dependencies. This is not a penetration test.

First CI run: Chromium and Firefox passed 98 cases. WebKit did not load the HTTP fixture's assets as intended under the production HTTPS-upgrade policy; all 49 WebKit cases failed. The fixture was corrected to HTTPS using an ephemeral loopback certificate, with production headers retained, and all three engines were rerun. No browser rule was skipped, no axe rule was disabled and production CSP/HSTS were not weakened to obtain the passing result.

Implemented improvements include keyboard focus for skip navigation, a linked and focused enquiry-error summary, protection against accidental GET submission of enquiry text, required-field guidance, first-party video posters, explicit per-video loading/unloading, an accessibility statement, cookie information, verified company disclosures and draft privacy/complaints notices. Regulatory badges and unverified solicitor-title assertions have not been published as verified facts.

Outstanding: disabled-user and screen-reader testing; verified captions/transcripts/audio descriptions for every historical video; physical-device and older-browser testing; final-domain response-header and PayPal merchant checks; live payment capture; actual business processing/retention/transfer arrangements; current professional authorisation; and client approval of the draft policies. The recorded technical test pass is not a certificate of full WCAG conformance or legal compliance.
