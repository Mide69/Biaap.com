# BIAAP website

A 26-page redesign for Brightway Immigration and Asylum Practitioners. Original branding, founder photographs, verified contact details and six original video links are retained. The site builds to plain HTML, CSS and JavaScript with no production JavaScript dependencies.

## Develop and build

Use Node.js 22 or newer. Run `npm ci`, `npm run build`, and `npm test`. The output directory is `dist`. Serve that directory with a static web server. `src/header.html` and `src/footer.html` are shared templates; page bodies and metadata are under `src/pages`. Styles, interactions and checkout live in separate, formatted source files. Regenerate output after editing source. The old Python generator and duplicate generated source have been replaced by this build.

## Deploy to Vercel

Import `Mide69/Biaap.com` into the intended Vercel team. Root directory is the repository root. The checked-in `vercel.json` sets the build to `npm run build`, framework to Other, output to `dist`, trailing slashes, legacy URL redirects and basic security headers. No build secrets are required. Vercel's connected Git integration can deploy subsequent pushes. Existing biaap.com DNS is not modified by this repository.

## Payments

`/pay-online/` integrates BIAAP's existing public PayPal client ID and GBP currency. It retains the original website's browser-based PayPal Buttons create/capture flow. It accepts a payment purpose, agreed GBP amount and optional invoice reference, then loads PayPal only after the visitor continues. PayPal determines eligible funding methods; a card or Venmo option cannot be guaranteed for every buyer or region. Face-to-face cash payment remains described according to the practice's published policy. No card information is collected by BIAAP's page.

The public client ID is intentionally client-visible and is not a secret. No client secret is committed. This flow does not grant access, mark invoices paid in a database, or perform automatic fulfilment based on a browser message. The practice must reconcile receipts in its PayPal business account. If invoice automation is added later, use server-created orders, verified webhooks and server-side reconciliation.

Unit tests use mocked PayPal responses; no live payment has been created or captured during development. Before replacing the client domain, the merchant should verify the permitted website/domain settings and perform a supervised checkout using its own authorised account. No merchant settings have been changed.

## Enquiries

The consultation form validates the input and prepares an email in the visitor's own email application. It does not send a server-side email or confirm a booking. Telephone, email and WhatsApp provide direct alternatives. A selected appointment/email provider can be integrated later without redesigning the site.

## Verification

Run `npm run check` for the production build and automated tests covering page structure, links/assets, branding, contact details, local fonts, responsive/focus styles, payment input validation and mocked PayPal completion, pending and cancellation cases. Browser audit details and limitations are recorded in `tests/QA.md`.

For the local browser audit, run `npm run build` then `node scripts/prepare-browser-audit.mjs` and open `/qa/`. The audit runs axe-core against all 26 desktop pages plus six key routes at 320, 375 and 768 pixels. The audit page is not copied by the production build; rebuilding removes it. No test initiates payment.

## Verified sources and content

Reviewed 2 December 2026: https://www.biaap.com/ and its contact-biaap, pay-online, fees-biaap, testimonials, vlog and attorney/tokunbo-olagbaiye pages. Calls: +44 20 8309 8808. WhatsApp: +44 7908 628240. Email: info@biaap.com; alternative infobiaap@mail.com. Address: 115 Reidhaven Road, London SE18 1BX. Hours: Monday–Friday 09:30–17:30.

The original website's logo and favicon are downloaded assets. Founder photographs are retained locally and converted to WebP; the supplementary Royal Courts of Justice photograph is by Utku Kaplan on Unsplash (https://unsplash.com/photos/hjSMnilsL64). Fonts are locally served Open Sans and Playfair Display, matching the original BIAAP website from Google Fonts, under the SIL Open Font License; licence files are included alongside them.

Design references reviewed were Richmond Chambers (service organisation), Fragomen (editorial presentation), and DavidsonMorris (clear consultation access). This is an original design, not a reproduction of their templates, content or brand.

## Colour review

Navy, white and restrained gold is the default palette. Open `/design-comparison/` for side-by-side desktop and mobile previews. The original green treatment is preserved at `/?palette=green`; `/?palette=navy` explicitly selects the new treatment. Review links preserve the selected palette across internal pages, without cookies or browser storage. The original logo, Open Sans and Playfair Display fonts, courthouse photograph, content and layout remain shared. The comparison page and explicit palette variants are marked noindex. The recommendation for navy is an aesthetic judgement about a more formal legal presentation, not a measured conversion claim or a claim that the reference websites use identical colours.

Some original content uses obsolete immigration terminology. Historic rules, subjective success percentages and unsupported same-day promises are not presented as current claims. The fee schedule is labelled as the published 2025–2026 scale. The practice should confirm fees, VAT, regulatory disclosures, complaints terms and its full privacy policy before replacing its current domain. No regulatory number, accreditation, success rate or client outcome has been invented.

## UK accessibility, privacy and disclosure review

The implementation targets WCAG 2.2 AA, with a voluntary accessibility statement for this private service provider. UK public-sector accessibility regulations have not been asserted to apply. See `docs/UK-REVIEW.md` for the scope and matters requiring approval. Companies House identity is displayed. Privacy and complaints policies are explicitly drafts pending client approval. These drafts do not constitute an assurance of UK GDPR, Equality Act, PECR or professional-regulatory compliance.

Third-party YouTube images and players are blocked during ordinary browsing. Video players load only after an explicit, per-video choice and can be unloaded. Fonts and posters are local. No blanket cookie consent or mandatory marketing consent is imposed. PayPal loads only when a visitor requests checkout.

The compatibility suite (`npm run test:browsers`) covers Chromium, Firefox and WebKit, all 26 desktop routes, six key routes at three narrow widths, keyboard navigation, enquiry validation, search, preselection, video controls and text spacing. The GitHub Actions workflow builds, runs unit checks, installs those engines and executes the suite without repository secrets. Results must be checked in the actual workflow run; a configured test is not a passing test.

### Recorded compatibility result

GitHub Actions run 46960474347 passed all 147 browser cases (Chromium, Firefox and WebKit) and all 15 code checks for source commit 9483e0a23b1a94794a09d0aa1289c34e2a8242bc. The local Chrome audit passed all 44 cases. Results and remaining limitations are detailed in `tests/QA.md`; this is technical verification, not an independent accessibility certificate or legal approval of the draft policies.
