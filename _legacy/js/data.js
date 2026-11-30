/* =========================================================
   One source of truth for every page. Edit words here.
   DG_STOPS     the 7-stop founder road
   DG_STAGES    the 4 business stages (plain language)
   DG_SERVICES  everything we do, grouped, with stage + explanation
   DG_INDUSTRIES the industries we work with
   DG_MENU / DG_SETUPS  the plan builder
   DG_PAINS     the pain cards on the home page
   ========================================================= */
window.DG_STOPS = [
  { id: 0, k: "name", t: "name it", c: "var(--c0)", hex: "#D7C7FF", q: "Is this name ours, legally and online?", time: "1–2 weeks",
    p: "Before the logo, the name has to be yours. We check your name (or find one), register the domain and social handles in your name, and get the trademark filed through our partner.",
    get: ["Name check: trademark, domain, handles, how it sounds", "Domain and social handles registered to you", "Trademark filed by a registered attorney partner", "Company basics: GST, bank, payment gateway"],
    ready: "the name is filed and every login is yours." },
  { id: 1, k: "know", t: "know it", c: "var(--c1)", hex: "#BDE0FF", q: "Who are we for, and why us?", time: "2 weeks",
    p: "A brand is a decision about who you're for. We study your customers and competitors, then write the one sentence everything is built on, plus how your brand talks.",
    get: ["Customer research and competitor study", "Your positioning and brand idea", "Tone of voice for social, WhatsApp, packaging", "Your 10-second answer to “what do you do?”"],
    ready: "anyone on your team can explain the brand in one sentence." },
  { id: 2, k: "look", t: "look it", c: "var(--c2)", hex: "#FFC4DE", q: "Do we look like the price we charge?", time: "2–3 weeks",
    p: "Customers judge your price from how you look. We design your logo and full identity, packaging and print, and do a brand shoot so you have real photos and videos of your product, people and space.",
    get: ["Logo, colours, fonts and brand guidelines", "Packaging, brochures, signage", "Brand shoot: product, team and founder photos + video", "Ready-to-use Canva templates"],
    ready: "a stranger recognises your post with the logo covered." },
  { id: 3, k: "build", t: "build it", c: "var(--c3)", hex: "#BFF3D3", q: "When someone's interested at 2 a.m., what happens?", time: "3–4 weeks",
    p: "We build your digital home and connect it: website, Google Business Profile so you show up on Maps, WhatsApp that replies instantly, and a CRM so every enquiry is tracked and followed up.",
    get: ["Website or online store that sells", "Google Business Profile set up and optimised", "WhatsApp automation with instant replies", "CRM: every lead tracked, tagged and followed up"],
    ready: "a 2 a.m. enquiry gets a reply in seconds and lands in your CRM." },
  { id: 4, k: "launch", t: "launch it", c: "var(--c4)", hex: "#FFEE9E", q: "How does the world find out?", time: "2–4 weeks",
    p: "A planned launch: content ready in advance, creators and influencers, PR and podcast appearances for the founder, and the first ads, switched on only when everything can catch the interest.",
    get: ["Launch plan with dates and a run sheet", "Content bank of posts and reels", "Influencers, PR and podcast appearances", "First ads and a launch-week team on call"],
    ready: "launch traffic has somewhere to land and someone answering." },
  { id: 5, k: "grow", t: "grow it", c: "var(--c5)", hex: "#FFC9AB", q: "What do we do every month to sell more?", time: "Every month",
    p: "Monthly growth: reels and content, ads on Meta and Google, SEO, your own brand podcast if it fits, Google reviews, and WhatsApp follow-ups that bring customers back. Numbers every Monday.",
    get: ["Reels, posts and social media management", "Meta and Google ads, tested weekly", "SEO, Google reviews and brand podcast", "WhatsApp broadcasts and repeat-order flows"],
    ready: "you know your cost per lead and what an extra ₹1 lakh would buy." },
  { id: 6, k: "run", t: "run it", c: "var(--c6)", hex: "#D9EBB8", q: "Can this work without me in every chat?", time: "4–8 weeks",
    p: "The systems that run the business: an ERP for stock, orders and billing, an advanced CRM for your sales team, an employee portal, and a dashboard that shows the whole business on one screen.",
    get: ["ERP: stock, orders, billing, GST invoices", "Sales CRM with pipelines and team reports", "Employee portal: attendance, leave, tasks", "Founder dashboard on one screen"],
    ready: "you can take a week off and the business doesn't notice." }
];

/* the four business stages, in plain words */
window.DG_STAGES = [
  { k: "start", t: "Just starting", hex: "#D7C7FF", d: "You have an idea or a name. Nothing is live yet." },
  { k: "launch", t: "Launching", hex: "#FFEE9E", d: "You're about to go live, or just went live." },
  { k: "grow", t: "Growing", hex: "#FFC9AB", d: "You're selling and want more customers." },
  { k: "scale", t: "Scaling", hex: "#D9EBB8", d: "You have a team, and the business needs systems." }
];

/* everything we do. stages: which business stages it suits. stop: road stop. */
window.DG_SERVICES = [
  { g: "Brand", hex: "#FFC4DE", items: [
    { id: "strategy", t: "Brand strategy", d: "We study your customers and competitors and decide what makes you different, so every post, ad and package says the same thing.", stages: ["start", "launch"], stop: 1 },
    { id: "logo", t: "Logo & brand identity", d: "Logo, colours, fonts and a short guidebook, so your brand looks the same and looks premium everywhere.", stages: ["start", "launch"], stop: 2 },
    { id: "packaging", t: "Packaging & print", d: "Boxes, labels, brochures, catalogues and signage that make people trust the price.", stages: ["start", "launch", "grow"], stop: 2 },
    { id: "shoot", t: "Brand shoots", d: "A planned photo and video shoot of your product, team, space and you. One day gives you a month of real content for your website, social media and ads, instead of stock photos.", stages: ["launch", "grow"], stop: 2 }
  ]},
  { g: "Digital presence", hex: "#BFF3D3", items: [
    { id: "website", t: "Website & online store", d: "A fast, mobile-first website or Shopify store, written to sell, with WhatsApp on every page.", stages: ["start", "launch", "grow"], stop: 3 },
    { id: "gbp", t: "Google Business Profile", d: "Your listing on Google Search and Maps (often called Google My Business): set up, verified, filled with photos, posts and services, with every review answered. It's how local customers find you and call you.", stages: ["launch", "grow"], stop: 3 },
    { id: "social", t: "Social media & reels", d: "Instagram, LinkedIn and YouTube: planning, posting, reels, comments and DMs, every month.", stages: ["launch", "grow", "scale"], stop: 5 },
    { id: "podcast", t: "Podcasts", d: "Two ways: we get you, the founder, onto relevant podcasts as a guest, and we can produce your own brand podcast (planning, recording, editing, clips for reels). It builds trust faster than ads.", stages: ["grow", "scale"], stop: 5 }
  ]},
  { g: "Marketing & growth", hex: "#FFC9AB", items: [
    { id: "ads", t: "Meta & Google ads", d: "Ads that bring enquiries, with new creative tested every week and cost per lead reported every Monday.", stages: ["launch", "grow", "scale"], stop: 5 },
    { id: "seo", t: "SEO & content", d: "Show up when people search on Google, and when they ask AI assistants, for what you sell.", stages: ["grow", "scale"], stop: 5 },
    { id: "influencer", t: "Influencers & PR", d: "Creators who actually fit your brand, plus press and media coverage for launches and milestones.", stages: ["launch", "grow"], stop: 4 },
    { id: "whatsapp", t: "WhatsApp automation", d: "Instant replies, catalogues, payment links, follow-ups and broadcasts on the official WhatsApp Business API.", stages: ["launch", "grow", "scale"], stop: 3 }
  ]},
  { g: "Business systems", hex: "#D9EBB8", items: [
    { id: "crm", t: "CRM", d: "One place where every lead from your website, WhatsApp, ads and calls is saved, tagged hot, warm or cold, assigned to someone and followed up on time. No more leads lost in chats.", stages: ["launch", "grow", "scale"], stop: 3 },
    { id: "erp", t: "ERP", d: "Software that runs operations: stock, purchase, orders, billing and GST invoices in one system, connected to your store and Tally. Built or set up around how you actually work.", stages: ["grow", "scale"], stop: 6 },
    { id: "portal", t: "Employee portal", d: "Attendance, leave, tasks and payslips in one app, instead of WhatsApp groups and registers.", stages: ["scale"], stop: 6 },
    { id: "dashboard", t: "Dashboards & SOPs", d: "One screen with sales, leads, spend, stock and team every Monday, plus written processes so your team stops depending on you.", stages: ["grow", "scale"], stop: 6 }
  ]}
];

/* industries we work with */
window.DG_INDUSTRIES = [
  ["D2C & e-commerce", "Store, ads, WhatsApp, repeat orders"],
  ["Beauty & skincare", "Brand, packaging, creators, reels"],
  ["Fashion & apparel", "Shoots, drops, Instagram, store"],
  ["Jewellery", "Premium identity, shoots, Google, viewings"],
  ["Cafés & restaurants", "Google Maps, menus, reels, events"],
  ["Cloud kitchens & tiffin", "Ordering, subscriptions, WhatsApp"],
  ["Real estate & builders", "Leads, CRM, site visits, brochures"],
  ["Interiors & architecture", "Portfolio site, shoots, Google"],
  ["Healthcare & clinics", "Bookings, Google reviews, trust"],
  ["Dental & skin clinics", "Local search, booking, content"],
  ["Fitness & wellness", "Trials, memberships, community"],
  ["Education & coaching", "Admissions funnel, CRM, webinars"],
  ["B2B & manufacturing", "Catalogue site, RFQs, LinkedIn, ERP"],
  ["Industrial & engineering", "Spec sites, export, CRM"],
  ["SaaS & tech startups", "Positioning, site, demand gen"],
  ["Professional services", "CAs, lawyers, consultants: authority, leads"],
  ["Hospitality & travel", "Bookings, shoots, Google, reviews"],
  ["Events & weddings", "Portfolio, reels, enquiries"],
  ["Retail stores", "Google Maps, WhatsApp catalogue, footfall"],
  ["Automobile & dealerships", "Leads, CRM, test-drive bookings"],
  ["Founders & personal brands", "LinkedIn, podcasts, speaking"],
  ["NGOs & social impact", "Story, donors, campaigns"]
];

/* the plan menu: [id, name, what you get, isNew] grouped by road stop */
window.DG_MENU = [
  [["namecheck", "Name check & shortlist", "Trademark, domain, handles. 1 week."], ["naming", "Naming from scratch", "5 names, all checked. 2 weeks."], ["handles", "Domain & handles in your name", "Registered to you. 2 days."], ["tm", "Trademark filing", "Via a registered attorney partner."], ["basics", "Company basics kit", "GST, bank, payment gateway."]],
  [["strategy", "Brand strategy & positioning", "What makes you different. 2 weeks."], ["research", "Customer research", "5 customer calls, every review read."], ["teardown", "Competitor study", "10 competitors, and the gap."], ["voice", "Tone of voice & messaging", "How you sound, everywhere."], ["deck", "Pitch deck", "Investors, distributors, big clients."]],
  [["logo", "Logo & brand identity", "Two options, one system. 2–3 weeks."], ["guide", "Guidelines & Canva templates", "So it stays consistent."], ["packaging", "Packaging design", "Box, labels, inserts."], ["brochure", "Brochures & catalogues", "Print and digital."], ["shoot", "Brand shoot (photo + video)", "Product, team, founder. A month of content.", 1], ["signage", "Signage, stationery & merch", "Shop, office, uniforms."]],
  [["website", "Website design & build", "Mobile-first, written to sell."], ["store", "Online store", "Shopify or custom, payments, shipping."], ["landing", "Landing pages for ads", "One page, one job."], ["gbp", "Google Business Profile", "Show up on Google Maps. Reviews answered.", 1], ["waapi", "WhatsApp automation", "Instant replies, catalogue, payments."], ["crm", "CRM setup", "Every lead tracked and followed up.", 1], ["tracking", "Pixel & analytics", "So we know what works."], ["market", "Marketplaces", "Amazon, Flipkart, Nykaa listings."]],
  [["launchplan", "Launch plan & war room", "Dates, run sheet, live replies."], ["influencer", "Influencer campaigns", "Chosen for fit, tracked for sales."], ["pr", "PR & media", "Press note and media coverage."], ["podguest", "Podcast appearances", "Founder booked as a guest on podcasts.", 1], ["event", "Launch event", "Opening, pop-up or site day."]],
  [["reels", "Reels & short video", "12–20 a month."], ["ig", "Social media management", "Posting, stories, DMs, comments."], ["li", "LinkedIn: founder + company", "Written in your voice."], ["yt", "YouTube channel", "Series, thumbnails, Shorts."], ["podcast", "Brand podcast production", "Plan, record, edit, clips.", 1], ["meta", "Meta ads", "New creative weekly."], ["google", "Google ads", "Catch people already searching."], ["seo", "SEO & blogs", "Found on Google and AI search."], ["retention", "WhatsApp broadcasts", "Repeat orders, win-backs."], ["reviews", "Google reviews & reputation", "Ask after every sale, reply to all.", 1]],
  [["erp", "ERP: stock, orders, billing", "Connected to your store and Tally.", 1], ["salescrm", "Sales CRM & pipelines", "Team targets, follow-ups, reports.", 1], ["portal", "Employee portal", "Attendance, leave, tasks, payslips."], ["dashboard", "Founder dashboard", "The whole business on one screen."], ["sops", "SOPs & team training", "So the team stops asking you."]]
];

window.DG_SETUPS = [
  { id: "fresh", h: "Fresh Start", tag: "I have an idea and a name", stops: "1 · 2 · 3", weeks: "5–6 weeks", items: ["namecheck", "handles", "tm", "strategy", "voice", "logo", "guide"] },
  { id: "foundation", h: "Foundation", tag: "Get the basics right", stops: "1 → 4", weeks: "8–10 weeks", items: ["handles", "tm", "strategy", "logo", "guide", "shoot", "website", "gbp", "waapi", "crm", "tracking"] },
  { id: "launch", h: "Launch Pack", tag: "We launch soon", stops: "4 · 5", weeks: "4–6 weeks", items: ["launchplan", "shoot", "influencer", "pr", "podguest", "landing", "meta", "waapi"] },
  { id: "reels", h: "Content Engine", tag: "Get seen", stops: "4 · 7", weeks: "monthly", items: ["shoot", "reels", "ig", "li", "podcast"] },
  { id: "growth", h: "Growth Engine", tag: "Sell more", stops: "4 · 6", weeks: "monthly", items: ["reels", "ig", "meta", "google", "seo", "gbp", "reviews", "landing", "waapi", "crm", "retention"] },
  { id: "systems", h: "Business Systems", tag: "Run it without me", stops: "3 · 6", weeks: "6–10 weeks", items: ["crm", "salescrm", "erp", "portal", "dashboard", "sops"] }
];

window.DG_PAINS = [
  { t: "my content isn't converting", s: 5, a: "Likes don't pay rent. We rebuild your content around what makes people message you.", li: ["Hook shows the problem in second 1", "Product or price by second 3", "One clear ask on every reel", "We measure DMs, not likes"], m: "DMs per reel", add: ["reels", "ig", "shoot"] },
  { t: "leads come, then get lost", s: 3, a: "Leads sit in WhatsApp chats, Excel and someone's memory. A CRM puts every one in one place and reminds your team to follow up.", li: ["Every lead from site, ads, WhatsApp and calls in one CRM", "Tagged hot, warm, cold and assigned", "Automatic follow-up reminders", "Weekly report of what converted"], m: "leads followed up", add: ["crm", "waapi"] },
  { t: "no one finds us on google", s: 3, a: "Most local customers search on Google Maps first. If your profile is empty or unverified, they call your competitor.", li: ["Google Business Profile verified and complete", "Photos, services and posts every week", "Every review answered", "Website and local SEO connected"], m: "calls from Google", add: ["gbp", "reviews", "seo"] },
  { t: "my brand looks cheap", s: 2, a: "Customers decide your price from how you look, before they see your product.", li: ["Positioning first, then identity", "Logo, colours, packaging that match your price", "A brand shoot so you stop using stock photos"], m: "price you can charge", add: ["strategy", "logo", "shoot"] },
  { t: "ads eat money, leads don't come", s: 5, a: "Ads pour fuel on whatever's already there. We fix the tank first.", li: ["Ad account and tracking audit", "A landing page built for the ad", "New creative every week", "Cost per lead every Monday"], m: "cost per lead", add: ["meta", "tracking", "landing"] },
  { t: "my team runs on excel and vibes", s: 6, a: "You can't grow while chasing stock, bills and attendance on WhatsApp. An ERP and portal run it for you.", li: ["ERP for stock, orders and billing", "Employee portal for attendance and tasks", "One Monday dashboard", "SOPs so the team stops asking you"], m: "hours you get back", add: ["erp", "portal", "dashboard"] },
  { t: "nobody knows the founder", s: 5, a: "People trust people. Podcasts and LinkedIn turn your knowledge into trust that ads can't buy.", li: ["You, booked as a guest on podcasts", "Your own brand podcast if it fits", "Clips cut into reels", "LinkedIn written in your voice"], m: "inbound enquiries", add: ["podguest", "podcast", "li"] },
  { t: "i don't know what to do first", s: 0, a: "Nobody does. Answer 7 quick questions and we'll show you what your brand needs, in order.", li: ["See what's done and what's missing", "Get the order to do it in", "Full proposal on WhatsApp within a working day"], m: "clarity", add: [], link: "my-road.html" }
];
