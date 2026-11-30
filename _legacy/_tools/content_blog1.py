# -*- coding: utf-8 -*-
"""Blog posts, part 1 (general guides). Body uses light markdown:
## heading, ### subheading, - bullets, 1. numbered, > quote, | tables |, [text](link), **bold**.
Each post: slug, cat, title, desc, h1, lead, mins, body, faqs, services (slugs), inds (slugs)
"""

POSTS1 = [
dict(slug="how-much-does-digital-marketing-cost-in-india", cat="Guides",
 title="How Much Does Digital Marketing Cost in India? (2026 Guide)",
 desc="What digital marketing really costs in India, what drives the price, retainers vs projects, ad spend vs agency fees, and how to budget for your stage.",
 h1="how much does digital marketing cost in india?",
 lead="The honest answer is 'it depends', so here is exactly what it depends on, how agencies price, and how to budget for the stage your business is at.",
 mins=8,
 body="""
## The short answer

Digital marketing in India has no fixed price because it isn't one service. A logo, a website, a month of reels, a Google Ads campaign and a CRM are different jobs with different costs. What you should pay depends on **what you need now**, **how much content and management it takes**, and **how much you spend on ads**.

The useful question isn't "what does digital marketing cost?" but "what does the next step for my business cost, and what will it return?"

## The three kinds of cost

- **One-time projects**: brand strategy, logo and identity, packaging, a website, a CRM or ERP setup. Priced by scope, paid once.
- **Monthly retainers**: social media management, SEO, ads management, Google Business Profile management, content. Priced by volume and effort.
- **Ad spend**: money you pay Meta or Google directly for ads. This is separate from the agency fee and should be paid from your own ad account.

> A good agency separates these clearly. If you can't tell how much of your money goes to ads and how much to the agency, ask.

## What changes the price most

1. **Number of services.** Social media alone costs less than social plus ads plus SEO plus WhatsApp automation.
2. **Content volume.** Twelve reels a month with a monthly shoot costs more than eight static posts.
3. **Production quality.** Planned brand shoots, models and locations cost more than phone content.
4. **Ad spend managed.** Larger budgets need more creative and more optimisation.
5. **Custom software.** A custom CRM or ERP costs more than configuring an existing tool, but can save subscription fees later.
6. **Speed.** Rushed launches need more people at once.

## How to budget by business stage

| Stage | Spend first on | Can wait |
|---|---|---|
| Just starting | Brand strategy, identity, website, Google Business Profile | Heavy ads, ERP |
| Launching | Content bank, launch plan, first ads, WhatsApp replies | Podcasts, custom software |
| Growing | Monthly content, ads, SEO, CRM | Large rebrands |
| Scaling | ERP, dashboards, employee portal, PR, podcasts | Nothing, but in order |

## Agency fee vs freelancers vs in-house

Freelancers are often cheaper per task but you manage them, and they rarely talk to each other. An in-house team gives control but costs salaries, tools and management time. A full-service agency costs more than one freelancer but less than a full team, and owns the outcome. See [how to choose a digital marketing agency](blog-how-to-choose-a-digital-marketing-agency.html) for the questions to ask.

## Red flags in a quote

- A guaranteed #1 Google ranking. Nobody controls Google's rankings.
- Ad accounts created in the agency's name instead of yours.
- No clear list of deliverables per month.
- A percentage of ad spend with no cap, and no reporting on results.

## How digiimglobal prices

We send a written plan on WhatsApp with three options: just the next step, the recommended plan, and the whole road. Every login is in your name and you pay ad platforms directly. [See all services](services.html) or [build your plan](plan.html).
""",
 faqs=[("How much should a small business spend on digital marketing in India?","Start with what's missing in order: brand basics and a website, then Google Business Profile, then content and a test ad budget. Spend more only where you can measure results."),
  ("Is ad spend included in an agency fee?","Usually not. Ad spend is paid to Meta or Google from your own account; the agency fee covers strategy, creative and management."),
  ("Is digital marketing cheaper than traditional marketing?","It's usually easier to start small and measure results, which makes it more efficient for most small and mid-size businesses.")],
 services=["digital-marketing-agency-mumbai","performance-marketing","social-media-marketing","seo-services"], inds=["d2c-ecommerce","real-estate"]),

dict(slug="what-is-a-crm-and-does-my-business-need-one", cat="Systems",
 title="What Is a CRM? Does Your Business Need One? (Simple Guide for India)",
 desc="CRM explained simply: what a CRM does, signs you need one, ready-made vs custom CRM, connecting WhatsApp and ads, and how to get your team to use it.",
 h1="what is a crm, and does my business need one?",
 lead="If leads live in WhatsApp chats, Excel sheets and someone's memory, you're losing sales you already paid for. Here's what a CRM fixes and how to choose one.",
 mins=7,
 body="""
## What is a CRM?

A **CRM (customer relationship management) system** is one place where every lead and customer is stored, with where they came from, every conversation, the current status and the next follow-up. It tells your team who to contact today and shows you which marketing actually brings sales.

## What a CRM does, in practice

- Captures leads automatically from your website, WhatsApp, Meta and Google lead ads
- Assigns each lead to the right salesperson
- Reminds people to follow up, so nobody is forgotten
- Tracks each deal through stages, such as new, contacted, visit, quote, won or lost
- Reports leads by source, conversion rates and team performance

## Signs your business needs a CRM

1. You run ads and don't know which ones bring sales, only leads.
2. More than one person replies to enquiries.
3. Leads are tracked in WhatsApp, notebooks or Excel.
4. Customers say "nobody called me back".
5. You can't answer "how many leads did we get last month and how many converted?" in under a minute.

If two or more are true, a CRM will likely pay for itself quickly, because it helps you sell more from leads you already get.

## Ready-made CRM or custom CRM?

| | Ready-made (Zoho, HubSpot and similar) | Custom CRM |
|---|---|---|
| Speed | Weeks | Weeks to months |
| Cost model | Monthly per-user subscription | Build cost, lower running cost |
| Best for | Standard sales processes | Unusual processes, deep integrations |
| Flexibility | Limited to settings and apps | Built exactly around you |

Most small businesses should start with a well-configured ready-made CRM. Custom makes sense when your process is unusual or per-user fees become large.

## Connect it to WhatsApp

In India, most sales conversations happen on WhatsApp. A CRM that isn't connected to WhatsApp will be ignored. With the [WhatsApp Business API](blog-whatsapp-business-api-guide-india.html), every chat can be saved to the lead, and replies and reminders can be automated.

## CRM vs ERP

A CRM manages customers and sales. An ERP manages operations: stock, purchase, orders, billing and accounts. Growing businesses often need both, connected. Read our [ERP guide](blog-erp-for-small-business-india-guide.html).

## Getting your team to actually use it

- Keep only the fields you really need.
- Make WhatsApp and calls log automatically wherever possible.
- Review the pipeline in a weekly meeting, from the CRM, not from memory.
- Train with your real leads, not demo data.
""",
 faqs=[("What is a CRM in simple words?","Software that keeps every lead and customer in one place with their history and next follow-up, so nobody is forgotten."),
  ("Which CRM is best for small businesses in India?","The best one is the one your team uses. Zoho, HubSpot and similar tools work well when configured around your process; custom CRMs suit unusual processes."),
  ("Can a CRM work with WhatsApp?","Yes, through the WhatsApp Business API or integrations, so chats are saved and assigned automatically.")],
 services=["crm-development","whatsapp-marketing-automation","erp-development","business-dashboards"], inds=["real-estate","education-coaching","automobile-dealerships"]),

dict(slug="how-to-rank-on-google-maps-google-business-profile", cat="Google & SEO",
 title="How to Rank on Google Maps: Google Business Profile Guide (2026)",
 desc="How to rank higher on Google Maps with Google Business Profile (Google My Business): relevance, distance, prominence, categories, photos, reviews and posts.",
 h1="how to rank on google maps with your google business profile.",
 lead="When someone searches 'near me', Google shows three businesses on the map. Here's how Google decides, and the checklist to give your business the best chance.",
 mins=8,
 body="""
## What is Google Business Profile?

**Google Business Profile** (formerly Google My Business) is your free listing on Google Search and Maps. It shows your name, category, address or service area, hours, phone, website, photos, reviews, products and services.

## How Google ranks local results

Google says local results are based mainly on three factors:

- **Relevance**: how well your profile matches what someone is searching for.
- **Distance**: how far your business is from the location used in the search.
- **Prominence**: how well known your business is, based on information from across the web, including reviews, links and articles.

Google also states that you can't pay to get a better local ranking. You can only make your profile more complete, accurate and active.

## The ranking checklist

1. **Claim and verify** your profile. Unverified profiles rarely perform.
2. **Choose the right primary category.** This is one of the strongest relevance signals. Add accurate secondary categories.
3. **Use your real business name.** Don't stuff keywords into it; it can get your profile suspended.
4. **Complete every field**: hours, special hours, phone, website, service areas, attributes, description.
5. **Add services and products** with clear names and descriptions that match how customers search.
6. **Upload real photos** regularly: exterior, interior, team, products and work.
7. **Get genuine reviews** consistently. Ask happy customers with a direct review link.
8. **Reply to every review**, positive and negative, politely and quickly.
9. **Post updates** weekly: offers, events, new products.
10. **Keep details consistent** across your website and directories (name, address, phone).
11. **Support it with your website**: a page per service and location helps relevance.

## What not to do

- Don't buy fake reviews or offer incentives for reviews. It breaks Google's policies.
- Don't create profiles for addresses where you don't serve customers.
- Don't change your name to include keywords.

## How long does it take?

Fixing categories and verification can show results within weeks. Prominence, meaning reviews, links and mentions, builds over months. Distance you can't change, which is why multiple real locations need separate profiles.

## Need help?

We set up, optimise and manage [Google Business Profiles](google-business-profile.html) for clinics, cafés, stores and service businesses. See the full [local SEO checklist](blog-local-seo-checklist.html) too.
""",
 faqs=[("Is Google My Business the same as Google Business Profile?","Yes. Google renamed Google My Business to Google Business Profile."),
  ("How do I get my business on top of Google Maps?","Verify your profile, pick the right category, complete every detail, add photos, earn and reply to genuine reviews, post regularly, and support it with a good website."),
  ("Do reviews affect Google Maps ranking?","Reviews contribute to prominence and also influence whether people click and call."),
  ("Can I pay Google to rank on Maps?","No. You can run ads that appear in sponsored positions, but organic local ranking can't be bought.")],
 services=["google-business-profile","seo-services","website-development"], inds=["restaurants-cafes","healthcare-clinics","retail-stores","fitness-wellness"]),

dict(slug="erp-for-small-business-india-guide", cat="Systems",
 title="ERP for Small Business in India: A Plain-English Guide",
 desc="What ERP is, when a small or medium business needs one, modules to start with, Tally integration, custom vs ready-made ERP, and how implementation works.",
 h1="erp for small business: a plain-english guide.",
 lead="If stock, orders and billing never match and month-end takes days, you've outgrown spreadsheets. Here's how ERP helps, without a huge corporate project.",
 mins=7,
 body="""
## What is ERP?

**ERP (enterprise resource planning)** is software that runs your operations in one place: inventory, purchase, sales orders, production, billing, GST invoicing and reports. Everyone works from the same live numbers.

## Signs you need an ERP

- Stock in the system doesn't match stock on the shelf.
- Orders come from your website, marketplaces, WhatsApp and distributors, and are combined by hand.
- Purchase decisions are made by guesswork.
- GST invoicing and reconciliation take days.
- Only one person knows how everything works.

## Modules to start with

Don't buy everything at once. Most small businesses start with:

1. **Inventory**: stock by SKU, batch and location, with low-stock alerts.
2. **Sales orders and billing**: quotes, orders, dispatch, invoices and e-invoices.
3. **Purchase**: purchase orders, vendors, goods received.

Then add production, accounts integration, HR or service modules as needed.

## What about Tally?

Many Indian businesses keep accounting in Tally. That's fine. An ERP can handle operations and send entries to Tally, so your accountant keeps working the way they do today.

## Ready-made vs custom ERP

Ready-made ERPs are proven and faster to start, but you adapt to them. A lean custom ERP is built around your exact process and connects to your store and [CRM](blog-what-is-a-crm-and-does-my-business-need-one.html), but takes longer to build. We recommend based on how unusual your process is and how many users you have.

## How implementation works

1. **Discover**: map how work actually happens today.
2. **Design**: decide modules, workflows and reports.
3. **Build or configure**: set up or develop.
4. **Migrate**: opening stock, items, customers, vendors.
5. **Train and support**: real training on real data, with hand-holding for the first month.

## The biggest risk

The biggest risk isn't technology, it's adoption. Keep the first version simple, involve the people who'll use it, and add features only once the basics are used daily.

[See our ERP service](erp-development.html) or [our dashboards and SOPs](business-dashboards.html).
""",
 faqs=[("What is ERP in simple words?","Software that keeps stock, orders, purchase and billing in one place so everyone works from the same numbers."),
  ("Is ERP expensive for small businesses?","It doesn't have to be. Start with the modules that remove the most manual work and add more as you grow."),
  ("Can ERP work with Tally?","Yes, operations can run in the ERP while accounting entries sync to Tally.")],
 services=["erp-development","crm-development","business-dashboards","employee-portal-hrms"], inds=["b2b-manufacturing","retail-stores","d2c-ecommerce"]),

dict(slug="branding-vs-marketing-difference", cat="Brand",
 title="Branding vs Marketing: What's the Difference and Which Comes First?",
 desc="The difference between branding and marketing, explained simply, with examples, and why branding should come before you spend on ads.",
 h1="branding vs marketing: what's the difference?",
 lead="Marketing gets people's attention. Branding decides what they remember and whether they trust you. You need both, but in the right order.",
 mins=5,
 body="""
## The simple difference

- **Branding** is who you are: your positioning, name, look, voice and the promise you make.
- **Marketing** is how you tell people: ads, content, SEO, events, influencers, offers.

Branding is the reason someone picks you. Marketing is how they find out you exist.

## An example

Two cafés run the same Instagram ad offer. One has a clear identity, a recognisable look and a reason to visit beyond coffee. The other looks like every café. The first gets remembered and revisited; the second competes only on the discount. Same marketing, different branding, very different results.

## Which comes first?

Branding, at least the basics. Without it, marketing has nothing consistent to say, and every new campaign starts from zero. You don't need a huge rebrand to start, but you do need:

1. A clear one-sentence positioning.
2. A consistent identity: logo, colours, fonts.
3. A tone of voice.
4. Real photos of your product, space and people.

## Where branding shows up in marketing

- Ads that are recognisable even before the logo appears
- Packaging that people photograph
- A website that explains why you, not just what
- Content that sounds like one person, not five freelancers

## The cost of skipping branding

Higher ad costs because creative doesn't stand out, more price competition, and a redesign later that resets recognition. Start with [brand strategy](brand-strategy.html) and [identity](logo-design-branding.html), then market with confidence.
""",
 faqs=[("Is branding part of marketing?","They overlap, but branding defines who you are, while marketing promotes it. Branding is the foundation marketing builds on."),
  ("Can I do marketing without branding?","You can, but it usually costs more and builds less, because people don't remember or trust a brand that looks generic.")],
 services=["brand-strategy","logo-design-branding","social-media-marketing"], inds=["d2c-ecommerce","founders-personal-brands"]),

dict(slug="how-much-does-a-website-cost-in-india", cat="Website",
 title="How Much Does a Website Cost in India? What You're Paying For",
 desc="Website cost in India explained: what affects price, brochure site vs e-commerce, templates vs custom, ongoing costs like hosting and maintenance, and questions to ask.",
 h1="how much does a website cost in india?",
 lead="Website quotes in India can differ tenfold for what sounds like the same thing. Here's what you're actually paying for, and how to compare quotes fairly.",
 mins=7,
 body="""
## Why quotes vary so much

"A website" can mean a one-page template or a custom online store connected to your inventory and CRM. Quotes vary because scope varies. Compare what's included, not just the number.

## What affects website cost

1. **Type**: a business or brochure site, a portfolio, an online store or a custom web app.
2. **Number of pages** and how much unique content each needs.
3. **Design**: template-based vs custom design in your brand.
4. **Copywriting**: whether someone writes the words, or you supply them.
5. **Features**: booking, calculators, member areas, multilingual, filters.
6. **Integrations**: WhatsApp, CRM, payment gateway, ERP, shipping.
7. **SEO setup**: proper titles, schema, speed, sitemap and Search Console.
8. **Platform**: WordPress, Shopify, Webflow or hand-coded.

## Ongoing costs to plan for

- **Domain** renewal every year.
- **Hosting**, or a platform subscription such as Shopify.
- **Apps and plugins** with monthly fees.
- **Maintenance**: updates, backups, security and small changes.
- **Content and SEO**, if you want it to keep growing.

## Template or custom?

Templates are faster and cheaper, and fine for a first site. Custom design makes sense when your brand needs to stand out, your content is unusual, or conversion really matters, which it usually does once you're spending on ads.

## Questions to ask before you pay

- Will the domain, hosting and all accounts be in my name?
- Who writes the content?
- Is basic SEO included, and is Search Console set up?
- Is it built mobile-first, and how fast will it load?
- How do enquiries reach me: email, WhatsApp, CRM?
- What happens after launch if something breaks?

## Our approach

We quote a fixed price for the build, write the copy, set up SEO and tracking, and connect enquiries to WhatsApp and your CRM. [See website development](website-development.html).
""",
 faqs=[("How long does it take to build a website?","Most business sites take 3 to 5 weeks including content. Larger stores and custom features take longer."),
  ("Do I need to pay every year for a website?","Yes, for the domain and hosting or platform subscription at minimum, plus maintenance if you want updates and support."),
  ("Is Shopify better than WordPress?","Shopify is usually easier for selling products. WordPress or custom builds suit content-heavy service businesses and complex needs.")],
 services=["website-development","seo-services","crm-development"], inds=["professional-services","b2b-manufacturing"]),

dict(slug="seo-for-small-business-india-beginners-guide", cat="Google & SEO",
 title="SEO for Small Business in India: A Beginner's Guide (2026)",
 desc="SEO for small businesses explained: how Google ranks pages, keyword research, service pages, local SEO, content, technical basics and how long SEO takes.",
 h1="seo for small business: a beginner's guide.",
 lead="SEO is how customers find you on Google without you paying for every click. Here's how it works and what a small business should do first.",
 mins=9,
 body="""
## What is SEO?

**SEO (search engine optimisation)** means improving your website and online presence so you appear higher in Google's free results for searches your customers make.

## The three parts of SEO

- **Technical SEO**: can Google crawl, understand and load your site quickly on mobile?
- **On-page SEO**: does each page clearly answer what people search for?
- **Off-page SEO**: do other websites, reviews and mentions show you're trusted?

## Step 1: find what customers search

List your services and the words customers use. Think about:

- The service plus your city: "CRM company in Mumbai".
- Problems: "how to get more patients".
- Questions: "how much does a website cost".
- Comparisons: "Meta ads vs Google ads".

Google's autocomplete, the "People also ask" box and Search Console show real queries.

## Step 2: one page per service

The most common mistake is one "Services" page listing everything. Google ranks pages, not websites. Give each important service its own page with:

- A clear title and H1 with the service and location
- A plain explanation of what it is and who it's for
- What's included, the process and what affects price
- FAQs that answer real questions
- Links to related services and articles

## Step 3: local SEO

If you serve a city, set up your [Google Business Profile](blog-how-to-rank-on-google-maps-google-business-profile.html), keep your name, address and phone consistent everywhere, and earn reviews. Use our [local SEO checklist](blog-local-seo-checklist.html).

## Step 4: content that answers questions

Write articles that answer what customers ask before they buy, and link each one to the matching service page. Quality and usefulness matter more than word count.

## Step 5: technical basics

- Mobile-friendly, fast pages
- Unique title and meta description per page
- Clean URLs and internal links
- An XML sitemap submitted in Google Search Console
- Structured data (schema) where relevant

## Step 6: build authority

Reviews, local directories, industry associations, PR, podcasts and partner websites all help Google see that real people trust you.

## How long does SEO take?

Usually 3 to 6 months to see meaningful movement, longer in competitive markets. Be wary of anyone guaranteeing a #1 ranking.

## Do it yourself or hire help?

You can do the basics yourself with this guide. If you want it done properly and consistently, see our [SEO services](seo-services.html).
""",
 faqs=[("Can I do SEO myself?","Yes, the basics: service pages, Google Business Profile, reviews, and helpful content. Technical SEO and competitive keywords benefit from expert help."),
  ("What is the difference between SEO and Google Ads?","SEO earns free rankings over time; Google Ads pays for immediate visibility that stops when spending stops."),
  ("Does social media help SEO?","Not directly as a ranking factor, but it builds brand searches, content distribution and links, which help indirectly.")],
 services=["seo-services","google-business-profile","website-development"], inds=["professional-services","b2b-manufacturing","healthcare-clinics"]),

dict(slug="meta-ads-vs-google-ads-which-is-better", cat="Ads",
 title="Meta Ads vs Google Ads: Which Is Better for Your Business?",
 desc="Meta (Facebook and Instagram) ads vs Google ads compared: intent vs discovery, costs, what works for which business, and how to use both together.",
 h1="meta ads vs google ads: which is better?",
 lead="They do different jobs. Google catches people already looking. Meta finds people who didn't know they needed you yet. Here's how to choose.",
 mins=6,
 body="""
## The core difference

- **Google Ads** shows ads to people who are searching. It **captures demand** that already exists.
- **Meta Ads** (Instagram and Facebook) shows ads in feeds, stories and reels based on interests and behaviour. It **creates demand**.

## When Google Ads is the better start

- People already search for what you sell ("dentist in Andheri", "industrial valve supplier").
- You sell urgent or high-intent services.
- You're B2B with specific product searches.

## When Meta Ads is the better start

- Your product is visual or new, and people don't search for it yet.
- You sell to consumers by interest, age or lifestyle.
- You want to build an audience and retarget them.

## Comparison

| | Google Ads | Meta Ads |
|---|---|---|
| Intent | High, people are searching | Lower, people are browsing |
| Best for | Services, B2B, urgent needs | D2C, lifestyle, launches |
| Creative | Text and landing page matter most | Video and visuals matter most |
| Scale | Limited by search volume | Large audiences |

## Use both together

Many businesses get the best results by running Google for high-intent searches and Meta for awareness and retargeting. A visitor from Google who didn't enquire can see a Meta ad later.

## What matters more than the platform

1. **Tracking**: Pixel, Conversions API and GA4 set up correctly.
2. **Landing page**: one page, one offer, fast on mobile.
3. **Follow-up**: replying in minutes on WhatsApp.
4. **Creative testing**: new ads every week.

Read [what is performance marketing](blog-what-is-performance-marketing.html) or see our [ads management](performance-marketing.html).
""",
 faqs=[("Are Meta ads cheaper than Google ads?","Cost per click is often lower on Meta, but intent is also lower. Compare cost per sale, not cost per click."),
  ("Should a small business run both?","Start with the one that fits your customer's behaviour, prove it works, then add the other.")],
 services=["performance-marketing","website-development","whatsapp-marketing-automation"], inds=["d2c-ecommerce","real-estate","education-coaching"]),

dict(slug="whatsapp-business-api-guide-india", cat="Systems",
 title="WhatsApp Business API in India: Pricing, Setup & Uses (2026)",
 desc="WhatsApp Business API explained for Indian businesses: app vs API, per-message pricing categories, the free 24-hour service window, templates, chatbots and CRM integration.",
 h1="whatsapp business api in india: the practical guide.",
 lead="If WhatsApp is where your customers talk to you, the API is how you reply instantly, automate follow-ups and keep every chat in your CRM.",
 mins=8,
 body="""
## App vs API

- **WhatsApp Business app**: free, one phone (with limited linked devices), manual replies, simple catalogue. Good for very small teams.
- **WhatsApp Business Platform (API)**: for teams and automation. Multiple agents, chatbots, approved template messages, broadcasts to opted-in customers, and integrations with your CRM, website and ads.

## How pricing works

Meta moved to per-message pricing from July 1, 2025. In India, reported rates per delivered template message are approximately:

| Message type | Typical use | Approx. rate (India) |
|---|---|---|
| Marketing | Offers, launches, re-engagement | ₹0.86 |
| Utility | Order updates, reminders, confirmations | ₹0.13 |
| Authentication | One-time passwords | ₹0.13 |
| Service | Replies within 24 hours of the customer's message | Free |

Rates and rules change, and solution providers may add their own platform fee, so confirm current pricing with your provider before you plan budgets.

> The 24-hour customer service window is your best friend. Replies to a customer who messaged you are free inside it, so design flows that encourage customers to message first, such as click-to-WhatsApp ads.

## What you can build

1. **Instant greeting and FAQ replies** at any hour.
2. **A lead qualifier**: three taps to sort hot, warm and cold leads.
3. **Catalogues and payment links** in chat.
4. **Order and appointment updates** with utility templates.
5. **Broadcasts** to opted-in customers for offers.
6. **Handover to a human** when needed.
7. **CRM sync** so every chat is saved against the lead.

## Setup steps

1. Verify your business in Meta Business Manager.
2. Choose a provider or connect directly via the Cloud API.
3. Register a phone number (it can't be active on the regular app at the same time).
4. Create and get templates approved.
5. Build flows and connect your [CRM](blog-what-is-a-crm-and-does-my-business-need-one.html).

## Rules to respect

- Message only people who've opted in.
- Use templates for outbound messages outside the 24-hour window.
- Keep marketing relevant. Too many blocks and reports can restrict your number.

[See our WhatsApp automation service](whatsapp-marketing-automation.html).
""",
 faqs=[("Is WhatsApp Business API free in India?","Service replies within the 24-hour customer window are free. Marketing, utility and authentication template messages are charged per message, plus any provider fees."),
  ("Can I use my existing number for the API?","Yes, but it must be removed from the regular WhatsApp app first; it can't run on both at once."),
  ("Do I need a CRM with WhatsApp API?","Not strictly, but connecting them means every conversation is saved and assigned, which is where most of the value is.")],
 services=["whatsapp-marketing-automation","crm-development","performance-marketing"], inds=["d2c-ecommerce","cloud-kitchens-tiffin","automobile-dealerships"]),

dict(slug="how-to-choose-a-digital-marketing-agency", cat="Guides",
 title="How to Choose a Digital Marketing Agency: 12 Questions to Ask",
 desc="How to choose the right digital marketing agency in India: questions to ask, red flags, ownership of accounts, reporting, and agency vs freelancer vs in-house.",
 h1="how to choose a digital marketing agency.",
 lead="The right agency feels like part of your team. The wrong one sends pretty reports while sales stay flat. These questions tell them apart.",
 mins=6,
 body="""
## Before you start looking

Write down what you need help with, your goal for the next six months, and roughly what you can invest. Agencies can only quote well if you're clear.

## 12 questions to ask

1. **What would you do first for my business, and why?** Good agencies talk about your stage, not a standard package.
2. **Who will actually work on my account?**
3. **Will all accounts be in my name?** Domain, ad accounts, Google Business Profile, analytics, social pages.
4. **How do you report, and how often?** Ask to see a sample report.
5. **Which numbers will you be accountable for?** Leads, cost per lead, sales, not just likes.
6. **What happens to enquiries after the ad?** Do they connect WhatsApp and a CRM?
7. **How do you test creative?**
8. **Have you worked in my industry?** Ask for relevant examples.
9. **What's included each month, exactly?**
10. **How do approvals and communication work?**
11. **What's the notice period?**
12. **What will you need from me?**

## Red flags

- Guaranteed #1 Google rankings
- Ad accounts in the agency's name
- Vague deliverables like "social media management"
- Reports full of reach and impressions, but no leads or sales
- No questions about your business

## Agency, freelancer or in-house?

| | Freelancer | Agency | In-house |
|---|---|---|---|
| Cost | Lowest per task | Medium | Highest (salaries + tools) |
| Range of skills | One or two | Many | Depends on hires |
| Management needed | High | Low | High |
| Best for | Single tasks | Multi-channel growth | Large, steady volume |

## The one-partner advantage

When your brand, website, ads, WhatsApp and CRM are built by one team, nothing falls between vendors. That's why we built [digiimglobal](digital-marketing-agency-mumbai.html) as one partner for the whole road. Want to see what we'd do first? [Show me my road](my-road.html).
""",
 faqs=[("How do I know if an agency is good?","Look for clear thinking about your business, relevant work, transparent reporting tied to sales, and accounts kept in your name."),
  ("Should I sign a long contract with an agency?","Prefer a clear scope with a reasonable notice period. Results take time, but you should never feel trapped.")],
 services=["digital-marketing-agency-mumbai","performance-marketing","seo-services"], inds=["d2c-ecommerce","professional-services"]),

dict(slug="brand-shoot-checklist", cat="Brand",
 title="Brand Shoot Checklist: How to Plan a Photoshoot for Your Business",
 desc="A practical brand shoot checklist: shot list, moodboard, locations, props, people, video and reels, and how to get a month of content from one shoot day.",
 h1="the brand shoot checklist.",
 lead="One well-planned shoot day can fill your website, ads and Instagram for a month. Here's how to plan it so nothing is missed.",
 mins=6,
 body="""
## Why plan a brand shoot?

Stock photos make every business look the same. Real photos of your product, space, team and founder build trust and make your ads and website look premium and consistent.

## Start with where the photos will be used

List every place you need visuals in the next month:

- Website hero and service pages
- Product listings and marketplace images
- Ads: square, vertical and landscape
- Instagram posts, stories and reels
- LinkedIn and founder profile
- Packaging, brochures and PR

## The checklist

1. **Moodboard**: colours, light, angles and the feel you want.
2. **Shot list**: every shot, grouped by location and setup.
3. **Products**: cleaned, labelled and ready, with extras.
4. **People**: founder, team, models, wardrobe and grooming.
5. **Locations**: your space, plus one or two outside options.
6. **Props and styling** that match the brand.
7. **Video**: reels hooks, behind-the-scenes and process.
8. **Formats**: shoot vertical and horizontal for each key shot.
9. **Schedule**: golden-hour exteriors, tight changeovers.
10. **Releases**: permission from people and locations.
11. **Delivery**: file sizes and folders by use.

## Get more out of one day

- Shoot reels hooks in batches.
- Capture talking-head clips with the founder.
- Shoot with empty space for text overlays.

## After the shoot

Organise images by use, keep raw files, and plan the next shoot in two or three months so content stays fresh. [See our brand shoots](brand-shoot-photography.html).
""",
 faqs=[("How long is a brand shoot?","Most are one planned day of 6 to 8 hours, depending on locations and shot list."),
  ("How many photos should a brand shoot produce?","Enough for your next month of content, often 30 or more edited photos and 10 or more short videos.")],
 services=["brand-shoot-photography","social-media-marketing","logo-design-branding"], inds=["fashion-apparel","jewellery","restaurants-cafes"]),

dict(slug="should-your-brand-start-a-podcast", cat="Content",
 title="Should Your Brand Start a Podcast? Guest vs Own Show",
 desc="Whether a podcast is right for your brand, guesting vs launching your own show, costs and time, and how to turn every episode into reels and blog content.",
 h1="should your brand start a podcast?",
 lead="Podcasts build trust because people hear you think. But a podcast is a commitment. Here's how to decide, and the smarter way to start.",
 mins=5,
 body="""
## Why podcasts work

Listeners spend long stretches with a voice they choose. That builds familiarity and trust faster than short ads, especially for founders, consultants, B2B and education brands.

## Option 1: be a guest first

Appearing on established shows borrows an existing audience. It requires preparation, not production. It's the best way to test your topics and get comfortable.

## Option 2: launch your own show

Your own show gives you control of the topic, guests and audience, and creates a library of content. It also needs consistency: a regular schedule for at least a few months.

## Decide with these questions

1. Do you have expertise customers want to hear?
2. Can you commit time to record regularly?
3. Will you repurpose episodes into clips, posts and blogs?
4. Is your audience the kind that listens or watches long-form?

If you answered yes to most, a podcast can work. If not, start by guesting.

## Turn each episode into a month of content

- 5 to 10 short clips for reels and LinkedIn
- Quote graphics
- A blog summary that targets a search query
- An email or WhatsApp update

## Video or audio?

Video podcasts on YouTube give you clips and searchability. Audio-only is cheaper and simpler. Most brands now record video.

[See our podcast services](podcast-production.html).
""",
 faqs=[("How often should a brand podcast publish?","Consistency matters most. Weekly or fortnightly is common; pick a schedule you can keep."),
  ("Do podcasts help with sales?","Indirectly, by building trust and authority, and directly when clips and episodes are used in sales conversations.")],
 services=["podcast-production","social-media-marketing","influencer-marketing-pr"], inds=["founders-personal-brands","saas-tech-startups","professional-services"]),
]
