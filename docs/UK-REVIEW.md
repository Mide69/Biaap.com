# UK website review — 2 December 2026

Status: technical improvements implemented; client legal/policy approval remains outstanding. This is not legal certification or an assertion of full compliance.

## Scope and implementation

Private UK immigration/legal-services website. Equality Act 2010 reasonable-adjustment duties are relevant; WCAG 2.2 AA is used as the technical target. The Public Sector Bodies Accessibility Regulations are not assumed to apply to this private company. The accessibility statement explains support contacts, testing and known third-party/video limitations.

UK GDPR / Data Protection Act 2018 and PECR: ordinary browsing now uses local fonts, photographs and video posters; no analytics or advertising storage is configured. YouTube loads only after an explicit per-video choice, with an unload control. PayPal loads on an explicit checkout request. Privacy and cookies information is adjacent to relevant forms and in the footer. The enquiry form prepares an email locally and does not post personal information to the website or expose it through a GET request. A no-JavaScript contact alternative is provided. No special-category processing consent is bundled into an enquiry checkbox.

Company disclosure: Companies House confirms Brightway Immigration and Asylum Practitioners Limited, company 07083914, registered office 115 Reidhaven Road, London, England, SE18 1BX. These details and the England-and-Wales registration are displayed throughout. Company registration is distinguished from professional regulation.

Professional transparency: the regulator, current authorisation, permitted work and applicable complaints route are not yet verified. A third-party directory describes IAA regulation, while the existing website describes the founder as a solicitor. Neither justifies inventing an SRA authorisation or badge. The unverified solicitor-title assertion in the migrated biography has been changed to immigration-adviser wording pending confirmation. The client must resolve the current status before domain launch. SRA Transparency Rules apply only if the actual business/individual arrangements bring it within their scope; IAA requirements must be assessed if applicable. Published fees alone do not complete the SRA requirements for scope, VAT, disbursements, personnel, stages and timescales.

Headers: content security policy restricts script, frame, font and connection origins, blocks objects and restricts framing/base URLs; HTTPS, MIME, referrer and permissions protections are configured. Confirm the actual deployed response headers and PayPal eligibility on the final domain. No Vercel deployment has been claimed where permissions prevent one.

## Draft policies requested by the owner

`/privacy/` and `/complaints/` are full working drafts labelled as awaiting client approval. They contain explicit approval points instead of invented retention periods, response promises, a regulator number or a data-protection officer. `/cookies/` describes the actual implementation. `/legal/` publishes verified company identity and engagement/payment limitations.

Before final policy adoption, the client must confirm controller identity and responsibilities; purposes and lawful bases; special-category and criminal-offence conditions; recipients and processors; international transfers and safeguards; technical and case-file retention schedules; complaints handler, timescales and escalation; current regulator, registration and scope; fees, VAT, work inclusions/exclusions and timescales; distance-service cancellation/refund arrangements; and any ICO registration obligations. Client file handling, email/WhatsApp systems and business operations are outside this frontend-only review.

No claim is made that a policy draft alone makes the business legally compliant. No misleading professional-regulator badge, number, success rate, approval or independent accessibility certification is added.

## Evidence sources

- https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps
- https://www.gov.uk/government/publications/equality-act-2010-code-of-practice-for-services-public-functions-and-associations-2026/equality-act-2010-draft-code-of-practice-for-services-public-functions-and-associations-2026
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/
- https://find-and-update.company-information.service.gov.uk/company/07083914
- https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material
- https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/
- https://www.gov.uk/find-an-immigration-adviser/search-for-an-adviser
- https://www.gov.uk/find-an-immigration-adviser/complain-about-an-adviser

Guidance is current to the review date and may change. ICO privacy guidance notes review following the Data (Use and Access) Act; operational legal assessment remains necessary.

## Browser-test transport

The loopback compatibility server uses a one-day ephemeral TLS certificate generated in the CI runner's temporary directory. Playwright accepts that local self-signed certificate only for the test fixture. Production certificates are not bypassed and production CSP/HSTS are not relaxed. This avoids WebKit upgrading HTTP asset URLs while the initial page is served from an HTTP-only fixture, and allows the same deployment headers to be tested across all engines.

## Completed verification

The final HTTPS compatibility run succeeded: GitHub Actions run 46960474347, code commit 9483e0a23b1a94794a09d0aa1289c34e2a8242bc, 147/147 browser checks across Chromium, Firefox and WebKit and 15/15 Node checks. The local WCAG/layout matrix passed 44/44 cases. See `tests/QA.md` for coverage, the corrected HTTP-only fixture issue and remaining manual/legal limitations. The policies remain drafts because a software test cannot establish the practice's actual data handling or professional authorisation.
