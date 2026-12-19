<h1 align="center">Bishwas Shrestha · Portfolio 2027</h1>

<p align="center">
  Full-stack development, selected projects and notes from Kathmandu to Auckland.
</p>

<p align="center">
  <a href="#run-locally">Run locally</a> ·
  <a href="#explore-the-site">Explore the site</a> ·
  <a href="#writing-and-content">Writing</a> ·
  <a href="#deploy-to-vercel">Deploy</a> ·
  <a href="https://github.com/BishwasGit">GitHub profile</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp">
  <img src="docs/images/home.webp" width="100%" alt="Portfolio homepage with a sunrise over the illustrated Himalayas">
</picture>

The homepage moves through seven sections against a layered Himalayan landscape. **Explore in 3D** opens a free-moving gallery of project cards. The same projects are available as a list, with individual pages and links to public source repositories.

<table>
  <tr>
    <td width="50%"><img src="docs/images/explorer.webp" width="100%" alt="Interactive project gallery with illustrated cards for MCP Orchestrator and Google Sheets MCP"></td>
    <td width="50%"><img src="docs/images/contact.webp" width="100%" alt="Dark theme contact panel with a frosted glass form, social links and mountain scenery"></td>
  </tr>
  <tr>
    <td align="center"><strong>Three.js project explorer</strong></td>
    <td align="center"><strong>Contact in dark mode</strong></td>
  </tr>
</table>

## Run locally

Use Node.js 24 and npm. The site runs without a database, API keys or a cloud account.

```sh
git clone https://github.com/BishwasGit/portfolio.2027.git
cd portfolio.2027
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To try optional services, copy [`.env.example`](.env.example) to `.env.local` and set only the values you need. Keep secrets out of Git.

## Explore the site

| Route | What to try |
| --- | --- |
| `/` | Use the wheel, drag or press ← and → to move between sections. Small screens and reduced-motion preferences use vertical scrolling. |
| `/projects/explore` | Drag or scroll in any direction. Select a card to open it. With the gallery focused, use the arrow keys and Enter. Home resets the view. |
| `/projects` | Browse the project list without WebGL. Open a project for its stack and available repository links. |
| `/blog` | Search posts, browse tags and read articles with a table of contents and reading progress. |
| `/contact` | Open a draft in your email app or send through Resend when configured. |

**Ctrl+K** or **⌘K** opens the command palette from any page. The header also contains the theme switch and a persistent link to the 3D gallery.

### How it works

- **Next.js 16, React 19 and TypeScript** render the page content and metadata. Tailwind CSS and CSS variables provide shared styles and themes.
- **Three.js** loads on demand in the project explorer and draws the cards onto canvas textures. The homepage works without WebGL.
- **Framer Motion** handles page transitions. The scroll position moves the peaks and foothills at different speeds. See [artwork and asset sources](ARTWORK.md).
- **MDX and Zod** keep posts in the repository and validate frontmatter. The build generates route metadata, structured data, sitemap entries and social cards.

## Writing and content

Edit [`content/profile.ts`](content/profile.ts) to update experience, education, social links and projects. The first three projects appear on the homepage. Repository names resolve under the GitHub profile in that file. Skill colors and icons live in [`components/Skills.tsx`](components/Skills.tsx).

Add a trusted `.mdx` file to [`content/blog/`](content/blog). Start with the following frontmatter and use unique, plain-text `##` headings for the table of contents.

```yaml
---
title: "Building a scroll-responsive landscape"
description: "How to move distant peaks and nearby foothills at different speeds."
slug: "scroll-responsive-landscape"
date: "2026-12-19"
updated: "2026-12-19"
tags: ["frontend", "threejs"]
cover: "/og/scroll-responsive-landscape"
readingTime: 4
draft: true
---
```

Use a unique lowercase slug, hyphenated tags and reading time in minutes. Preview at `/blog/scroll-responsive-landscape`. Replace the sample articles before publishing. Set `draft: false` and redeploy to publish a post. Drafts stay out of feeds and the sitemap. Production on Vercel and builds with `SHOW_DRAFTS=false` hide them from the blog.

## Verify changes

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

With the production preview running, open another terminal and run the browser tests.

```sh
node scripts/smoke.mjs
node scripts/portfolio.mjs
```

The tests use Playwright with Microsoft Edge by default. Set `BROWSER_CHANNEL` for another installed browser channel and `TEST_ORIGIN` for another preview URL. They cover keyboard and wheel navigation, the header link, gallery controls, contact fields, small screens, reduced motion, JavaScript-disabled content and automated accessibility checks.

## Deploy to Vercel

1. Connect `BishwasGit/portfolio.2027` to Vercel with the Next.js preset and repository root. Set the production branch to `main`. [vercel.json](vercel.json) explicitly enables deployments for pushes to `main`. The Git integration must be connected in Vercel.
2. Set `SITE_URL` to the public HTTPS origin without a trailing slash and `SHOW_DRAFTS=false` for production. Add any optional integrations below to the appropriate environment.
3. Check a preview, then connect the production domain. Verify canonical links, `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/atom.xml`, a post’s social card and the 404 page.

### Optional integrations

| Setting | Purpose |
| --- | --- |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Set a Resend key and verified sender to enable delivery. The recipient defaults to the profile email. |
| `GOOGLE_SITE_VERIFICATION` | Search Console verification token. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID. |
| `NEXT_PUBLIC_ENABLE_ADS`, `NEXT_PUBLIC_ADSENSE_ID` | Set the flag to `true` and add the approved publisher ID to enable ads. |
| `NEXT_PUBLIC_AD_ARTICLE`, `NEXT_PUBLIC_AD_SIDEBAR`, `NEXT_PUBLIC_AD_FOOTER` | Numeric ad slot IDs for blog posts. |

Rebuild after changing public variables. The contact action validates submissions, checks a honeypot and limits each forwarded IP to three attempts per ten minutes per warm process. Use trusted proxy headers and shared rate limiting for consistent enforcement across instances.

### Launch checklist

- [ ] Verify the profile, project details and contact delivery on the production domain.
- [ ] Publish original articles, link related posts, review external links and keep older examples current.
- [ ] Review the privacy policy, terms and disclaimer against actual data handling. Confirm the rights to all published assets.
- [ ] Before enabling ads, replace [`public/ads.txt`](public/ads.txt) with the authorized seller line. Review regional consent requirements. The built-in consent banner is not a certified consent management platform.
- [ ] Check analytics and ad requests before and after consent, including rejection. Recheck layout stability with live ad slots.
- [ ] Submit the sitemap in Search Console, inspect representative URLs and monitor real-world Core Web Vitals.
