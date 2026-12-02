# Verification record — 2 December 2026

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
