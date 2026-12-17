# V7 verification summary

- Contact form: WhatsApp submit button removed; standalone WhatsApp contact links retained.
- Chromium tests: unconfigured endpoint fails safely, unsuccessful server responses retain user input and allow retry, simulated successful API response redirects to the local thank-you page, and simulated partial email success shows accurate messaging. Direct thank-you page visit does not claim a successful submission.
- Responsive contact page tested at 320, 390, 1024 and 1440px, with both dark and light appearance; no horizontal overflow or browser errors detected.
- PHP syntax checks and smoke tests passed for validation, HTML escaping, rate limiting, admin-first email routing, confirmation email and partial-failure behavior. PHPMailer configuration checked locally.
- No real Gmail SMTP connection or email delivery was attempted. The PHP endpoint has not been deployed. Configure a PHP server and a fresh Gmail app password, then verify live delivery before production use.
- GitHub Pages package contains static files only. PHP backend is packaged separately.

## Historical V6 and earlier checks

The old FormSubmit test results below are historical only; V7 replaces FormSubmit with the separate PHP SMTP backend.



## V6 contact page and inspection
- Chromium checked the contact page at 1440, 1024, 820, 768, 530, 390 and 320px in dark and light themes; no horizontal overflow. Phone, email, WhatsApp and all six form icons loaded.
- Right-click and common Inspect keyboard events were not canceled on Home, Contact, Services and Portfolio; the existing ordinary clipboard rule outside editable fields and form paste access still work.
- GSAP contact reveal completed and no browser errors were recorded.
- Native FormSubmit POST tested using interception with correct form values, privacy consent and confirmation URL; no real email was sent.
- Visually reviewed desktop dark/light contact layout and mobile form.

## Earlier V5 checks

## V5 header / logo checks
- All 36 HTML pages checked in Chromium at 1440px and 390px with zero horizontal overflow, one header CTA outside the navigation, and no resource or page errors.
- Homepage tested at 1440, 1320, 1024, 981, 980, 768, 530, 390, 375, 374 and 320px. Button position, menu open/close, theme switch and transparent logo load passed.
- Visually reviewed desktop dark and light, mobile dark and dropdown, 320px compact controls, and transparent footer logo.
- V4 form delivery remains subject to the same FormSubmit activation requirement.

## Earlier V4 checks

Local checks used the bundled files with Chromium 131 and Playwright. External network submissions were intercepted; no live enquiry or email was sent.

- 36 HTML files parsed successfully; no duplicate HTML IDs; all referenced relative href/src targets exist; every JSON-LD block parsed.
- All 36 pages checked for horizontal overflow at 1440px and 390px. Home, Contact, Portfolio and WordPress Bug Fixing also checked at 320px and 1024px. No horizontal overflow was detected.
- Dark first-visit default, light-mode switching and persistence after reload: passed.
- Website search, filtering and Escape-to-close: passed.
- Mobile menu and Services accordion: passed.
- Exclusive FAQ: passed.
- Portfolio filter (19 entries, narrowed to Fancy Print) and preview dialog: passed.
- Local Font Awesome Free and Brands font faces loaded: passed.
- GSAP 3.13.0, AOS scroll animation and dynamic scrollbar hue: passed.
- Native contact form transmitted the expected POST fields to the configured FormSubmit endpoint in an intercepted test; confirmation page rendered locally. The external service redirect and actual delivery remain to be confirmed on the deployed site after mailbox activation.
- Desktop dark and light home, desktop footer, mobile home/menu/form visually reviewed.
- No browser JavaScript/page errors were detected during the tested interactions.

Production checks still required: real DNS/HTTPS, actual Gmail delivery and activation, provider spam-prevention behavior, real devices and browsers, and privacy/portfolio-rights review.
