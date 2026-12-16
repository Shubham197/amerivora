# Amerivora — Innovation Without Borders

Built in HTML5, CSS3 and jQuery (local vendor script); no frontend build system is required for deployment.

## Website
- 35 standalone HTML files: Home, About, Services, eight service detail pages, Portfolio, 19 project detail pages, Contact, Privacy Policy, Terms & Conditions and a custom 404.
- Responsive CSS, accessible navigation, portfolio filtering/search, FAQs, and service-prefilled quote form.
- Supplied company logo and founder portraits. Portfolio projects and archived screenshots were retrieved from Shubham's original portfolio: https://shubham197.github.io/portfolio/projects.html. Previous professional work is explicitly attributed to Shubham; it is not represented as new Amerivora client work. Illustrated covers are kept from that source where it did not provide actual screenshots. Historic performance scores are not current measurements.
- Homepage illustration created with ImageGen (premium dark-navy, blue/red website-development laptop, mobile and cybersecurity shield).

## Run locally / deploy
All deployable files are in the dist/ directory. Open index.html directly in a browser, or serve that folder with any static web host or local HTTP server. Upload the CONTENTS of dist/ to your website document root (e.g. public_html of cPanel hosting). No PHP, Node.js or other runtime is needed.

The downloadable website ZIP contains the ready-to-upload contents of dist/ directly. Keep the assets/ folder and relative links intact. To edit the source, update each HTML page, assets/style.css and assets/main.js. In this source repository, data.py and build.py also regenerate the standalone HTML from shared templates (Python 3 standard library).

## Before production launch
1. Confirm the company name, email, phone, addresses, founder names/roles, and the right to display previous work. Update legal documents to reflect actual business practices and have them reviewed as appropriate.
2. The contact form prepares an email or WhatsApp message; visitors must send it themselves. This static website has no server-side mail handler, database, analytics or tracking. Configure a secure server-side form endpoint and spam protection if direct submissions are needed. Verify mailbox, WhatsApp and phone numbers before launch.
3. Canonical URLs, Open Graph URLs, structured data, sitemap.xml and robots.txt target https://www.amerivora.com. Configure the live domain/HTTPS and preferred-host redirect. If deploying elsewhere, update that origin consistently.
4. Verify the live website with Google Search Console and Bing Webmaster Tools, upload sitemap.xml, and request indexing. Ensure crawlers can access public content. OAI-SearchBot is allowed; GPTBot (model training) is disallowed independently by default. llms.txt is an optional machine-readable summary, not a ranking guarantee.
5. Run the live website through PageSpeed Insights, Rich Results Test, mobile testing, accessibility checks and search indexing diagnostics. No indexing or ranking in Google, ChatGPT or other search systems is guaranteed. The private preview is not intended to be indexed.

## Version 2 — premium redesign
The V2 package retains all 35 standalone HTML pages, source portfolio entries, schema and crawler files. It adds an original new ImageGen engineering hero, premium local webfonts with bundled font licenses, a services mega menu, interactive service finder, project preview dialog, scroll progress, back-to-top, short reduced-motion-aware reveal effects, and an expanded historical performance showcase. The contact form still prepares local messages, not server-side submissions; the optional copy action depends on clipboard availability. No external JavaScript or CDN is required.

## Version 3 — navigation and leadership
- Desktop Services mega menu: eight service details grouped into Repair & protect, Build & upgrade, and Performance & discovery with concise descriptions and a project CTA.
- Responsive mobile hamburger menu with a single-column Services accordion, keyboard support and accessible expanded state.
- Reference-inspired founder profiles on Home and About pages: portraits, roles, biographies, skills, email and verified source portfolio link. The unknown LinkedIn URL was replaced by the supplied professional portfolio URL.
- Desktop and 390px mobile previews were reviewed; mobile founder content is single-column without horizontal overflow.
