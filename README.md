# Bishwas Shrestha · Portfolio

Next.js App Router, React, strict TypeScript, Tailwind, MDX. No database or cloud account is required. Use Node 24 and npm. Copy .env.example to .env.local if you need optional features. Never commit secrets.

- Run `npm ci` then `npm run dev`. Open http://localhost:3000.
- Run `npm run typecheck`, `npm run lint`, `npm run build` and `npm start` for a production preview. On Windows, check.ps1 runs the first three checks.
- Edit content/profile.ts for your work history, skills, projects and contact details. Sources include the indexed copy of https://bishwas-shrestha.com.np, the owner brief and public repositories at https://github.com/BishwasGit. The first three records are featured on the homepage. Verify dates and projects, replace TODO_REPLACE values and add links only after verifying them.
- app/ contains server-rendered routes, metadata, feeds and the contact action. components/Stage.tsx progressively enhances the native track. components/laptop.ts builds the Three.js laptop and code texture. public/workspace.webp is a static render for first paint and low-power devices. app/landscape.css and the native scroll offset control the illustrated scenery. The /projects/explore gallery loads Three.js on demand, with standard links for browsers without WebGL and an opt-in for reduced motion.
- Test desktop at 1366×768, mobile at 390×844, both themes, keyboard, no JS and reduced motion. Native scrolling and anchors survive slow or missing scripts. The email link works independently of the form.

## Writing

Copy an MDX file in content/blog. Set a unique lowercase hyphenated slug, title, short description, quoted ISO dates, tags (lowercase URL slugs), cover URL (/og/your-slug generates a card), integer readingTime in minutes and draft boolean. Use unique plain text level-two headings for the contents list. Only use trusted repository content. Include contextual Markdown links to related posts. Check /blog, tags, pagination (six per page) and the post. Replace sample writing before changing draft to false. Drafts are excluded from feeds and sitemap, and hidden with SHOW_DRAFTS=false or VERCEL_ENV=production. Keep private material out of Git. Redeploy after editing files. ISR alone cannot pick up new repository commits.

## Contact and optional services

Set RESEND_API_KEY and CONTACT_FROM (verified sender), optionally CONTACT_TO (defaults to profile email). Test a real delivery after setup. Without credentials the form opens a draft in the local email application. No email is sent automatically. Honeypot and Zod checks run on the server. The in-memory limit is three attempts per forwarded IP per ten minutes per warm process. Before public traffic use trusted proxy headers and a shared limiter or platform firewall across instances. Neon would be optional for saved submissions, accounts or an editorial backend.

Set GOOGLE_SITE_VERIFICATION to the verification token. Set NEXT_PUBLIC_GA_ID to your G- measurement ID. Enable ads only after approval with NEXT_PUBLIC_ENABLE_ADS=true, NEXT_PUBLIC_ADSENSE_ID=ca-pub-… and numeric NEXT_PUBLIC_AD_ARTICLE, NEXT_PUBLIC_AD_SIDEBAR and NEXT_PUBLIC_AD_FOOTER slot IDs. Replace public/ads.txt with your exact authorised seller line. Rebuild after changing public variables. Verify requests in a fresh browser before and after opting in and after rejecting. The basic consent UI gates optional scripts. Review consent platform and regional requirements before enabling advertising. It is not a certified CMP.

## Vercel and launch

1. Push the approved branch to your Git host and import it as a Next.js project. Set SITE_URL to the final HTTPS origin without a trailing slash, SHOW_DRAFTS=false and production-only credentials. Keep optional integrations off in previews.
2. Preview, check /robots.txt, /sitemap.xml, /rss.xml, /atom.xml, generated cards, canonicals and 404s. Test with and without JS. Set the custom domain when ready and redirect old URLs as needed.
3. Verify the domain in Search Console. Submit the sitemap, inspect representative URLs, monitor indexing and field Core Web Vitals. Review internal links with every new article. Aim for a sustainable publishing cadence and update dated examples.

## AdSense readiness

- Verify About, Contact, Privacy, Terms and Disclaimer against actual practices and jurisdiction. Complete real project case studies.
- Publish a useful library of original articles with authorship and relevant links. Remove sample content and thin pages. No score or article count guarantees approval.
- Confirm rights to media and code, usable navigation, working contact delivery and accessible mobile layout. Review current publisher policies and consent requirements. Avoid accidental clicks, misleading placements and artificial traffic.
- Recheck ad space, layout shift, performance and privacy choices on the deployed domain after enabling integrations.

## Local verification

With the server running, use `node scripts/smoke.mjs` and `node scripts/portfolio.mjs` (Edge by default, or set BROWSER_CHANNEL and TEST_ORIGIN). This checks navigation, mobile width, reduced motion, JavaScript-disabled content, the command dialog and a subset of WCAG rules via axe. Automated tests cannot establish full accessibility compliance.

Original baseline mobile Lighthouse results (before landscape, laptop and gallery changes) for / in performance, accessibility, best practices and SEO order:

| Build | Scores | LCP | CLS |
| --- | --- | --- | --- |
| M1 | 97 / 95 / 96 / 80 | 0.8 s | 0 |
| M2 | 99 / 100 / 96 / 100 | 0.8 s | 0 |
| M3 | 90 / 100 / 96 / 100 | 3.0 s | 0 |
| M4 | 97 / 100 / 100 / 100 | 2.2 s | 0 |
| M5 | 96 / 100 / 100 / 100 | 2.2 s | 0 |

These are single lab runs, without live analytics or ads. The first two used the scaffold homepage. Measure real INP after launch.

The landscape and gallery update scored 99 / 100 / 100 / 100 in a local mobile homepage run with 2.1 s LCP, 0 CLS and 50 ms total blocking time. See [ARTWORK.md](ARTWORK.md) for the original illustration prompts and asset paths.
