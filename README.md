# Amerivora — Innovation Without Borders | V7

A complete standalone, responsive HTML website for Amerivora at https://amerivora.in. This update preserves the existing brand, founders, eight service detail pages and nineteen project detail pages. Previous work remains attributed to Shubham rather than represented as Amerivora client work.

## V7 SMTP enquiry workflow
- Removed the Send via WhatsApp button from the form; separate WhatsApp contact links remain available.
- The static website POSTs to a separately hosted PHP endpoint via JSON fetch. Admin notification goes to info.amerivora@gmail.com and the visitor gets a separate confirmation from the authorized Gmail account.
- Submit spinner, visible loading/success/error state, duplicate-click prevention and an animated thank-you page. Success requires actual server acceptance of the admin notification. The thank-you page resolves relative to the current website path.
- GitHub Pages cannot execute PHP. Download the separate Amerivora V7 PHP SMTP Backend ZIP and read its README. No SMTP password is present in this static website.

## V6 contact page and inspection
- All contact methods (phone, email, WhatsApp), both location cards, and six form fields have local Font Awesome icons, responsive spacing, and accessible native controls.
- GSAP staggered entrance motion runs once as the contact sections enter the viewport. Reduced-motion preferences are honored.
- Right-click, F12, Ctrl/Cmd+Shift+I/J/C, Ctrl/Cmd+U and Mac developer shortcuts are no longer blocked by the site's JavaScript. To change the inspection deterrent later, use the blockInspection flag in assets/modern.js. The ordinary clipboard and image drag deterrents outside editable fields remain unchanged as previously requested. Public source code is never truly confidential.
- Original contact fields and consent are preserved; the relay has now been replaced by the V7 PHP API.

## V5 header and logo refinement
- Desktop: search and theme controls are grouped at the right, with Start a Project at the far right.
- Mobile: Start remains outside the dropdown; narrow screens use a compact icon-only link with an accessible label.
- The footer and header use a new transparent WebP logo. The navy/red brand artwork remains visible in light mode; the dark header and dark footer render a lighter high-contrast palette through CSS.
- All 36 HTML pages share the updated header and footer. The transparent version was created from the original brand asset; the original artwork remains bundled.

## What's included
- 36 HTML pages (including 404 and enquiry confirmation), assets, SEO metadata, sitemap.xml, robots.txt, llms.txt, CNAME and .nojekyll.
- Brand-consistent dark mode by default, persistent light mode setting, responsive service mega menu, site-wide search (Ctrl/Cmd+K), accessible FAQ accordion, portfolio filtering/search and quick preview dialog.
- Locally bundled Font Awesome Free 6.7.2 CSS and webfonts, GSAP 3.13.0, AOS 2.3.4, original jQuery and original local typography. No CDN or frontend build step is required.
- Reduced-motion-aware animations, dynamic scrollbar color and reading progress, icon-only floating WhatsApp at bottom left, icon-driven footer and direction links.
- Footer LinkedIn, Facebook and X buttons SHARE the website; WhatsApp opens the supplied business phone. Actual company social-profile URLs have not been supplied. Replace the share URLs in the common footer on each page when official profiles are available.
- Content copy/cut/paste and image dragging outside editable fields are deterred in JavaScript. Right-click and inspection shortcuts are enabled in V6. Enquiry/search fields retain normal paste and copy functionality. Public HTML cannot be made confidential; visitors can bypass these deterrents (e.g. disabled scripts, browser menus, downloaded files). Never put private credentials in frontend code.

## Local preview
Extract the ZIP, open the folder containing index.html, and run:
    python -m http.server 8000
Open http://localhost:8000/ in your browser. You can also open HTML files directly for layout review. The online form needs a web-served page and a separately configured PHP endpoint.

## Deploy on GitHub Pages
1. Extract the ZIP. Upload the **contents** (not an extra nested project folder) to your publishing branch/directory.
2. Keep assets/, index.html, CNAME, and .nojekyll at the published root. No npm installation/build is needed.
3. In repository Settings → Pages, select the intended branch/folder and configure amerivora.in as the custom domain. Verify the DNS settings with the hosting provider and enable HTTPS after domain verification. CNAME alone does not configure DNS.
4. Open https://amerivora.in and verify all pages and the enquiry form on the real domain.
5. If using cPanel/another static host instead, upload the same files to the document root and configure domain routing/HTTPS with your host.

## Configure online enquiry delivery (required before the form can send)
1. Deploy the matching PHP SMTP Backend ZIP to a PHP-enabled HTTPS host with its document root set to public/.
2. On that private backend, configure the new Gmail App Password as an environment variable or in the private config.local.php file, and allow the real website origin. Never add the password to GitHub.
3. In this website's assets/contact-config.js file, replace the empty endpoint with the actual HTTPS PHP handler URL. (The proposed https://api.amerivora.in/send-enquiry.php is an example, not deployed.)
4. Publish this frontend and test the enquiry using an email address you own. Verify that admin and visitor both receive their messages. Until you configure the endpoint, the form will show a configuration error rather than a fake success message.
5. Follow the separate backend README for deployment, rate-limit details, and security.

The direct GitHub Pages URL and the custom domain both work if their origins are authorized by the PHP host. The website must be served via HTTP(S), rather than opened as a file. A public PHP host, Gmail credentials, and successful SMTP delivery are not provided by this ZIP.

## Customize
- HTML pages: content and shared header/footer markup
- assets/style.css: original responsive layout and design
- assets/modern.css: new theme, footer, responsive and motion styles
- assets/theme.js: early theme selection
- assets/main.js: navigation, portfolio, service preselection and original interactions
- assets/contact-config.js: public backend URL configuration
- assets/contact.js: asynchronous form submission and honest status feedback
- assets/thank-you.js: confirmation page state and motion
- assets/modern.js: site search, theme toggle, FAQ, animation, content deterrents
- assets/vendor/: local libraries and accompanying license/README files

## Pre-launch checklist
Confirm phone, email, physical locations, leadership and portfolio rights. Verify DNS and HTTPS; test message delivery and mobile navigation on the live site. Submit sitemap.xml in Search Console. Confirm your privacy and terms reflect actual practices. Historical project performance screenshots are not current benchmarks. No search-index placement or email delivery guarantee is made.
