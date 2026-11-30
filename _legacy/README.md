# digiimglobal website (v6.1, SEO edition)

Black and seven pastels, sized to fit desktop screens and built mobile-first. Plain HTML, CSS and JavaScript: nothing to install, all fonts bundled.

## Open it in VS Code

1. Unzip, then **File → Open Folder** and pick `digiimglobal-website`.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't have it.
3. Right-click `index.html` → **Open with Live Server**.

## Contact details (already set)

- WhatsApp: **+91 73680 71057**. Every WhatsApp button, lead form, the plan builder, "Show me my road", the free brand check, Mahi and the pop-up card all go to this number.
- Email: **digiimglobal@gmail.com**.

Change them in `js/config.js` if you ever need to.

Every WhatsApp button opens a chat with a message already typed, based on where the person is:
- **Any page**: the floating WhatsApp button, footer and "Text Manaswi" buttons say which page they came from (for example "I saw your CRM page and I'm interested…", or "My business is in real estate. Can you share brands you've worked with…").
- **Plan builder** ("add to plan" → Send): their brand, stage, start date, budget and every service they picked.
- **Show me my road, free brand check, the pop-up card**: their answers and details.
- **Mahi**: the question they asked Mahi.

The messages for the main pages are in `js/dg.js` → `PAGE_MSG`. For service, industry and blog pages, they're in `_tools/build.py` (search for `watext`).

## Pages

| Page | What it's for |
|---|---|
| `index.html` | Home: what we do, your business stage, how it works (7 steps), the work happening, common problems, 20 hires vs one partner, 12 weeks, industries, Manaswi, promises, three ways to start, FAQ |
| `services.html` | **What we do**: every service in 4 groups (Brand, Digital presence, Marketing & growth, Business systems), each explained in plain words, with the business stages it suits. Includes brand shoots, Google Business Profile, podcasts, CRM and ERP. Tap a stage to highlight what fits. |
| `road.html` | How it works: the 7 steps from idea to a business that runs on systems |
| `industries.html` | 22 industries we work with. Tapping an industry opens WhatsApp asking to see brands we've worked with in it. |
| `weeks.html` | The first 12 weeks, in four versions |
| `plan.html` | Build your plan: 6 setups (including Business Systems), 44 services, sends to WhatsApp or email |
| `my-road.html` | Show me my road: 7 questions → instant map → proposal request on WhatsApp |
| `midnight.html` | Free brand check (we act as your customer for a night) |
| `manaswi.html` | About Manaswi, with your photo, WhatsApp and email |
| `faq.html` | Questions and answers |
| `blog.html` | Blog: 24 guides, plus industry playbooks |

## SEO pages (new in v6)

Every page has its own link (URL), its own title and description, social share tags, a share image, and structured data (schema) Google can read. The header and footer are now plain HTML, so Google sees every link even without running JavaScript.

| Pages | Count | Example link |
|---|---|---|
| Agency landing page | 1 | `digital-marketing-agency-mumbai.html` |
| Service landing pages | 16 | `crm-development.html`, `google-business-profile.html`, `seo-services.html` |
| Industry landing pages | 22 | `digital-marketing-for-real-estate.html` |
| Blog posts | 24 | `blog-what-is-a-crm-and-does-my-business-need-one.html` |
| Blog home | 1 | `blog.html` |
| Most asked questions (37 answers) | 1 | `digital-marketing-questions.html` |
| Page not found | 1 | `404.html` |

Also added: `sitemap.xml` (75 links), `robots.txt`, `assets/img/og-image.png` (the picture shown when a link is shared).

### Editing SEO pages

The words live in `_tools/`:

| What | File |
|---|---|
| Service pages | `_tools/content_services.py` |
| Industry pages | `_tools/content_industries.py` |
| Blog posts | `_tools/content_blog1.py`, `_tools/content_blog2.py` |
| Questions page | `_tools/content_questions.py` |
| Domain, header, footer, page titles of the main pages | `_tools/build.py` |

After editing, open a terminal in this folder and run `python3 _tools/build.py`. It rebuilds the pages, the sitemap and the header/footer on every page. It's safe to run as often as you like.

**Your domain.** Everything assumes `https://digiimglobal.com`. If your domain is different, change `DOMAIN` at the top of `_tools/build.py`, run it again, and done.

### After you go live (this is what makes you rank)

The website is built to rank, but Google also looks at things outside the website. Do these in the first week:

1. **Google Search Console.** Go to search.google.com/search-console, add your domain, verify it, then open *Sitemaps* and submit `sitemap.xml`. Use *URL inspection* to request indexing for the home page and the main service pages.
2. **Google Business Profile.** Create or claim your profile at business.google.com. Category: *Marketing agency* (add *Internet marketing service*, *Website designer*, *Software company* as extra categories). Add your services, the website link, WhatsApp number, photos, and post weekly. Ask every happy client for a review and reply to all of them.
3. **Same details everywhere.** Use exactly the same name, phone and city on Instagram, LinkedIn, JustDial, IndiaMART, Clutch, GoodFirms and other directories, each linking back to the site.
4. **Keep publishing.** One new blog post or industry page a month, linked to a service page, keeps the site growing.
5. **Links from others.** Podcast appearances, client websites (a "website by digiimglobal" credit), guest articles and local press all build the trust Google uses to rank.

## Where to edit words

| What | File |
|---|---|
| Services, their explanations and business stages | `js/data.js` → `DG_SERVICES`, `DG_STAGES` |
| Industries list | `js/data.js` → `DG_INDUSTRIES` |
| The 7 steps | `js/data.js` → `DG_STOPS` |
| Plan builder menu and setups | `js/data.js` → `DG_MENU`, `DG_SETUPS` |
| Problem cards on the home page | `js/data.js` → `DG_PAINS` |
| Navigation, footer, Mahi's answers | `js/dg.js` |
| Your photo | `assets/img/manaswi.jpg` (portrait) and `assets/img/manaswi-face.jpg` (round avatar) |

## Going live

Drag the `digiimglobal-website` folder onto **app.netlify.com/drop** (the `404.html` page works automatically there), then connect digiimglobal.com in Netlify's domain settings. Vercel, Cloudflare Pages and Hostinger also work.

Add your real Instagram and LinkedIn links in `js/config.js` before publishing.

Everything respects "reduce motion" settings. `docs/` holds the earlier content document for reference; the concept-brand section in it has been replaced on the site by Industries.
