# -*- coding: utf-8 -*-
"""
digiimglobal SEO build.  Run from the site folder:   python3 _tools/build.py

It (1) generates service, industry, blog and questions pages from the content_*.py files,
(2) injects SEO tags + a crawlable header/footer into the existing pages (between <!-- seo/nav/foot --> markers),
(3) writes sitemap.xml and robots.txt.  Safe to run again after editing any content file.
"""
import os, re, json, html, sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from content_services import SERVICES
from content_industries import INDUSTRIES
from content_blog1 import POSTS1
from content_blog2 import POSTS2
from content_questions import QUESTIONS

DOMAIN = "https://digiimglobal.com"          # change here if your domain is different
WA = "917368071057"; WA_SHOWN = "+91 73680 71057"; EMAIL = "digiimglobal@gmail.com"
PUBLISHED = "2026-11-30"
POSTS = POSTS1 + POSTS2
DEFAULT_MSG = "Hi Manaswi! I found digiimglobal online and I'd like to know how you can help my business."
# same messages as PAGE_MSG in js/dg.js (used for the plain links Google sees)
PAGE_MSG = {}
_m = re.search(r"var PAGE_MSG = \{(.*?)\};", open(os.path.join(ROOT, "js", "dg.js"), encoding="utf-8").read(), re.S)
if _m:
    for k, v in re.findall(r'"([\w.-]+\.html)": "(.*?)"(?:,|\n)', _m.group(1)): PAGE_MSG[k] = v
SV = {s["slug"]: s for s in SERVICES}
IN = {i["slug"]: i for i in INDUSTRIES}
PO = {p["slug"]: p for p in POSTS}
STAGES = {"start": ("Just starting", "#D7C7FF"), "launch": ("Launching", "#FFEE9E"), "grow": ("Growing", "#FFC9AB"), "scale": ("Scaling", "#D9EBB8")}
STEPS = [("name", "name it", "#D7C7FF"), ("know", "know it", "#BDE0FF"), ("look", "look it", "#FFC4DE"), ("build", "build it", "#BFF3D3"),
         ("launch", "launch it", "#FFEE9E"), ("grow", "grow it", "#FFC9AB"), ("run", "run it", "#D9EBB8")]
PASTELS = [s[2] for s in STEPS]
CAT_HEX = {"Guides": "#D7C7FF", "Systems": "#BFF3D3", "Google & SEO": "#BDE0FF", "Brand": "#FFC4DE", "Website": "#BFF3D3", "Ads": "#FFC9AB",
           "Content": "#FFEE9E", "Marketing": "#FFC4DE", "Industry guides": "#D9EBB8"}

e = lambda s: html.escape(s, quote=True)
def wa(text=""):
    from urllib.parse import quote
    return "https://wa.me/" + WA + ("?text=" + quote(text) if text else "")
def ipage(slug): return "digital-marketing-for-%s.html" % slug
def bpage(slug): return "blog-%s.html" % slug
def spage(slug): return "%s.html" % slug
def ptitle(p): return re.split(r" \(|: ", p["title"])[0]
def strip_tags(s): return re.sub(r"<[^>]+>", "", s)

ORG = {"@type": ["Organization", "ProfessionalService"], "@id": DOMAIN + "/#org", "name": "digiimglobal", "url": DOMAIN + "/",
       "logo": DOMAIN + "/assets/img/favicon.png", "image": DOMAIN + "/assets/img/og-image.png",
       "description": "Full-service digital marketing agency in Mumbai: branding, brand shoots, websites, SEO, Google Business Profile, social media, ads, podcasts, WhatsApp automation, CRM and ERP.",
       "telephone": "+91-7368071057", "email": EMAIL, "priceRange": "₹₹",
       "address": {"@type": "PostalAddress", "addressLocality": "Mumbai", "addressRegion": "Maharashtra", "addressCountry": "IN"},
       "areaServed": [{"@type": "City", "name": "Mumbai"}, {"@type": "Country", "name": "India"}],
       "founder": {"@type": "Person", "name": "Manaswi", "url": DOMAIN + "/manaswi.html"},
       "contactPoint": {"@type": "ContactPoint", "telephone": "+91-7368071057", "contactType": "sales", "areaServed": "IN", "availableLanguage": ["English", "Hindi", "Marathi"]},
       "knowsAbout": ["Digital marketing", "Branding", "SEO", "Google Business Profile", "Social media marketing", "Performance marketing", "WhatsApp Business API", "CRM", "ERP", "Podcast production"]}
ORG_REF = {"@id": DOMAIN + "/#org"}

# ---------------------------------------------------------------- markdown-lite
def inline(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return s
def slugify(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
def md(src):
    out, toc, lines, i = [], [], src.strip().split("\n"), 0
    while i < len(lines):
        l = lines[i].rstrip()
        if not l.strip(): i += 1; continue
        if l.startswith("## "):
            t = l[3:].strip(); a = slugify(t); toc.append((a, t)); out.append('<h2 id="%s">%s</h2>' % (a, inline(t))); i += 1
        elif l.startswith("### "): out.append("<h3>%s</h3>" % inline(l[4:].strip())); i += 1
        elif l.startswith("> "): out.append("<blockquote>%s</blockquote>" % inline(l[2:].strip())); i += 1
        elif l.startswith("- "):
            items = []
            while i < len(lines) and lines[i].startswith("- "): items.append("<li>%s</li>" % inline(lines[i][2:].strip())); i += 1
            out.append("<ul>%s</ul>" % "".join(items))
        elif re.match(r"^\d+\. ", l):
            items = []
            while i < len(lines) and re.match(r"^\d+\. ", lines[i]): items.append("<li>%s</li>" % inline(re.sub(r"^\d+\. ", "", lines[i]).strip())); i += 1
            out.append("<ol>%s</ol>" % "".join(items))
        elif l.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                if not re.match(r"^\|[\s\-|]+\|$", lines[i]): rows.append([c.strip() for c in lines[i].strip("|").split("|")])
                i += 1
            h = "<tr>%s</tr>" % "".join("<th>%s</th>" % inline(c) for c in rows[0])
            b = "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % inline(c) for c in r) for r in rows[1:])
            out.append("<table><thead>%s</thead><tbody>%s</tbody></table>" % (h, b))
        else:
            para = []
            while i < len(lines) and lines[i].strip() and not re.match(r"^(## |### |> |- |\d+\. |\|)", lines[i]): para.append(lines[i].strip()); i += 1
            out.append("<p>%s</p>" % inline(" ".join(para)))
    return "\n".join(out), toc

# ---------------------------------------------------------------- shared chrome
NAV = [("services.html", "Services"), ("road.html", "How it works"), ("industries.html", "Industries"), ("blog.html", "Blog"), ("manaswi.html", "About"), ("faq.html", "FAQ")]
START = [("midnight.html", "Free brand check", "Something's off. Show me what customers see."), ("my-road.html", "Show me my road", "I don't know what my brand needs."), ("plan.html", "Build my plan", "I know exactly what I want.")]
NAV_GROUP = {"services": "services.html", "industries": "industries.html", "blog": "blog.html"}

def header(cur=""):
    nav = "".join('<a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if h == cur else "", t) for h, t in NAV)
    st = "".join('<a role="menuitem" href="%s"><b>%s</b><span>%s</span></a>' % s for s in START)
    return ('<!-- nav:start -->\n<a class="skip" href="#main">Skip to content</a>\n<header class="hdr" id="hdr"><div class="wrap hdr__in"><a class="logo" href="index.html" aria-label="digiimglobal home">'
            '<img src="assets/img/logo-mark.svg" alt="" width="30" height="26"><span>digiimglobal</span></a><nav class="nav" aria-label="Main">%s</nav>'
            '<div class="hdr__cta"><div class="start" id="start"><button class="btn btn--w btn--sm" aria-expanded="false" aria-haspopup="true">Start here</button><div class="start__menu" role="menu">%s</div></div>'
            '<button class="burger" id="burger" aria-label="Open menu"><span></span></button></div></div></header>\n<!-- nav:end -->') % (nav, st)

def footer(msg=""):
    msg = msg or DEFAULT_MSG
    dots = "".join('<i style="background:%s" title="%s"></i>' % (c, t) for k, t, c in STEPS)
    road = "".join('<li><a href="road.html#%s">%s</a></li>' % (k, t) for k, t, c in STEPS)
    start = "".join('<li><a href="%s">%s</a></li>' % (s[0], s[1]) for s in START) + '<li><a href="weeks.html">Your first 12 weeks</a></li><li><a href="plan.html">Get a proposal</a></li>'
    talk = ('<li><a class="ftr__ph" href="%s" data-wa=""><small>WhatsApp</small>%s</a></li><li><a href="mailto:%s" data-mail>%s</a></li><li><a href="https://instagram.com/digiimglobal" data-social="instagram">Instagram</a></li>'
            '<li><a data-social="linkedin">LinkedIn</a></li><li><a href="manaswi.html">Meet Manaswi</a></li>') % (wa(msg), WA_SHOWN, EMAIL, EMAIL)
    svc = " · ".join('<a href="%s">%s</a>' % (spage(s["slug"]), e(s["name"])) for s in SERVICES)
    ind = " · ".join('<a href="%s">%s</a>' % (ipage(i["slug"]), e(i["short"])) for i in INDUSTRIES)
    gd = " · ".join('<a href="%s">%s</a>' % (bpage(p["slug"]), e(ptitle(p))) for p in POSTS[:12])
    return ('<!-- foot:start -->\n<footer class="ftr"><div class="wrap"><p class="tag" style="--dot:var(--c4)">9:00 am in Mumbai</p><p class="ftr__big">good morning.<br>the work\'s already started.</p>'
            '<div class="btns" style="margin-top:40px"><a class="btn btn--w" href="%s" data-wa="">Text Manaswi</a><a class="btn btn--o" href="my-road.html">Show me my road</a></div>'
            '<div class="ftr__grid"><div><a class="logo" href="index.html"><img src="assets/img/logo-mark.svg" alt="" width="30" height="26"><span>digiimglobal</span></a>'
            '<p class="mute small" style="margin-top:14px;max-width:32ch">Digital marketing agency in Mumbai. One partner for the whole road: brand, website, Google, social, ads, podcasts, CRM and ERP.</p><div class="stopdots" style="margin-top:18px">%s</div></div>'
            '<div><h4>The road</h4><ul>%s</ul></div><div><h4>Start</h4><ul>%s</ul></div>'
            '<div><h4>Learn</h4><ul><li><a href="services.html">All services</a></li><li><a href="industries.html">Industries</a></li><li><a href="blog.html">Blog &amp; guides</a></li><li><a href="digital-marketing-questions.html">Digital marketing questions</a></li><li><a href="faq.html">FAQ</a></li></ul></div>'
            '<div><h4>Talk</h4><ul>%s</ul></div></div>'
            '<div class="ftr__seo"><p><b>Services</b> %s</p><p><b>Industries</b> %s</p><p><b>Guides</b> %s · <a href="blog.html">All articles</a></p></div>'
            '<div class="ftr__base"><span>© <span id="yr">2026</span> digiimglobal · Mumbai, India</span><span>It\'s <span data-ist></span> in Mumbai. We reply to the 1 a.m. texts too.</span></div></div></footer>\n<!-- foot:end -->') % (wa(msg), dots, road, start, talk, svc, ind, gd)

def seo_head(title, desc, path, ld=None, otype="website", extra=""):
    url = DOMAIN + "/" + ("" if path == "index.html" else path)
    t = ['<!-- seo:start -->', "<title>%s</title>" % e(title), '<meta name="description" content="%s">' % e(desc),
         '<link rel="canonical" href="%s">' % url, '<meta name="robots" content="index,follow,max-image-preview:large">',
         '<meta property="og:type" content="%s"><meta property="og:site_name" content="digiimglobal"><meta property="og:locale" content="en_IN">' % otype,
         '<meta property="og:title" content="%s"><meta property="og:description" content="%s">' % (e(title), e(desc)),
         '<meta property="og:url" content="%s"><meta property="og:image" content="%s/assets/img/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' % (url, DOMAIN),
         '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s"><meta name="twitter:description" content="%s"><meta name="twitter:image" content="%s/assets/img/og-image.png">' % (e(title), e(desc), DOMAIN),
         '<meta name="geo.region" content="IN-MH"><meta name="geo.placename" content="Mumbai">']
    if extra: t.append(extra)
    if ld:
        t.append('<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@graph": ld}, ensure_ascii=False).replace("</", "<\\/"))
    t.append("<!-- seo:end -->")
    return "\n".join(t)

def crumbs_ld(items):
    return {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": DOMAIN + "/" + ("" if h == "index.html" else h)} for i, (h, n) in enumerate(items)]}
def crumbs_html(items):
    li = "".join(('<li><a href="%s">%s</a></li>' % (h, e(n))) if i < len(items) - 1 else '<li aria-current="page">%s</li>' % e(n) for i, (h, n) in enumerate(items))
    return '<nav class="crumbs" aria-label="Breadcrumb"><ol>%s</ol></nav>' % li
def faq_ld(faqs): return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": strip_tags(q), "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}} for q, a in faqs]}
def faq_html(faqs, open_first=True):
    return '<div class="faq">%s</div>' % "".join('<details%s><summary>%s</summary><p>%s</p></details>' % (" open" if (i == 0 and open_first) else "", e(q), a) for i, (q, a) in enumerate(faqs))

def page(path, head, body, cur="", scripts="", msg=""):
    doc = ('<!doctype html>\n<html lang="en-IN">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n%s\n'
           '<meta name="theme-color" content="#000000">\n<link rel="icon" href="assets/img/favicon.png">\n<link rel="stylesheet" href="css/dg.css">\n</head>\n<body%s>\n%s\n<main id="main">\n%s\n</main>\n%s\n'
           '<script src="js/config.js"></script>\n<script src="js/data.js"></script>\n<script src="js/dg.js"></script>\n%s</body>\n</html>\n') % (head, (' data-wa-msg="%s"' % e(msg)) if msg else '', header(cur), body, footer(msg), scripts)
    with open(os.path.join(ROOT, path), "w", encoding="utf-8") as f: f.write(doc)

def hero(crumbs, tag, tag_hex, h1, lead, btns, facts="", orb="#BFF3D3"):
    return ('<section class="phero"><div class="orbs" aria-hidden="true"><i style="width:520px;height:520px;background:%s;right:-180px;top:-200px"></i></div><div class="wrap">%s'
            '<p class="tag" style="--dot:%s;margin-top:18px">%s</p><h1 class="d2" style="margin-top:10px">%s</h1><p class="lead">%s</p>%s<div class="btns" style="margin-top:22px">%s</div></div></section>') % (orb, crumbs_html(crumbs), tag_hex, e(tag), e(h1), lead, facts, btns)

def cta_band(text, sub, wa_text):
    return ('<div class="wrap"><div class="cta-band"><p>%s<span>%s</span></p><div class="btns"><a class="btn btn--k" href="%s" data-wa="%s">WhatsApp %s</a><a class="btn btn--o" href="my-road.html">Show me my road</a></div></div></div>'
            % (e(text), e(sub), wa(wa_text), e(wa_text), WA_SHOWN))

def rel_cards(items):
    return '<div class="rel">%s</div>' % "".join('<a href="%s"><small>%s</small><b>%s</b><span>%s</span></a>' % (h, e(k), e(t), e(d)) for h, k, t, d in items)

def svc_card(slug): s = SV[slug]; return (spage(slug), s["group"], s["name"], s["lead"][:110].rsplit(" ", 1)[0] + "…")
def ind_card(slug): i = IN[slug]; return (ipage(slug), "Industry", i["short"], i["lead"][:110].rsplit(" ", 1)[0] + "…")
def post_card(slug): p = PO[slug]; return (bpage(slug), p["cat"] + " · %d min read" % p["mins"], p["h1"].rstrip("."), p["desc"][:110].rsplit(" ", 1)[0] + "…")

# ---------------------------------------------------------------- service pages
def build_service(s):
    path = spage(s["slug"])
    crumbs = [("index.html", "Home"), ("services.html", "Services"), (path, s["name"])]
    stg = "".join('<span><b>%s</b></span>' % STAGES[k][0] for k in s["stages"])
    step = ('<span>Step %d of 7: <b>%s</b></span>' % (s["step"] + 1, STEPS[s["step"]][1])) if s["step"] is not None else ""
    facts = '<div class="facts-row"><span>Business stage:</span>%s%s<span>Timeline: <b>%s</b></span></div>' % (stg, step, e(s["time"]))
    watext = ("Hi Manaswi! I'm looking for a digital marketing agency to handle my brand end to end. Can we talk about what my business needs?" if s["slug"] == "digital-marketing-agency-mumbai"
              else "Hi Manaswi! I saw your %s page and I'm interested in this for my business. Can we talk about how it would work and what it would cost?" % s["name"])
    btns = '<a class="btn btn--w" href="%s" data-wa="%s">Talk on WhatsApp</a><a class="btn btn--o" href="plan.html">Get a proposal</a>' % (wa(watext), e(watext))
    h = hero(crumbs, s["group"], STEPS[s["step"]][2] if s["step"] is not None else "#BFF3D3", s["h1"], e(s["lead"]), btns, facts, STEPS[s["step"]][2] if s["step"] is not None else "#D7C7FF")
    first = strip_tags(s["what_is"].split("</p>")[0])
    inc = '<ul class="inc">%s</ul>' % "".join("<li><b>%s</b>%s</li>" % (e(a), e(b)) for a, b in s["includes"])
    proc = '<ol class="steps-l">%s</ol>' % "".join("<li><div><b>%s</b><br>%s</div></li>" % (e(a), e(b)) for a, b in s["process"])
    who = "<ul>%s</ul>" % "".join("<li>%s</li>" % e(w) for w in s["who"])
    stages_txt = ", ".join(STAGES[k][0].lower() for k in s["stages"])
    toc = [("what-is", "What is %s?" % s["name"].lower()), ("who", "Who it's for"), ("included", "What's included"), ("process", "How it works"), ("cost", "What affects the cost"), ("faq", "Questions")]
    art = ('<article class="prose"><div class="def"><b>In one line:</b> %s</div>'
           '<nav class="toc" aria-label="On this page"><p>On this page</p><ol>%s</ol></nav>'
           '<h2 id="what-is">what is %s?</h2>%s'
           '<h2 id="who">who it\'s for</h2><p>Right for businesses that are <strong>%s</strong>, especially:</p>%s'
           '<h2 id="included">what\'s included</h2>%s'
           '<h2 id="process">how it works</h2>%s'
           '<h2 id="cost">what affects the cost</h2>%s<p><a href="plan.html">Build your plan</a> or <a href="%s">ask on WhatsApp</a> for a written quote with three options.</p>'
           '<h2 id="faq">questions about %s</h2>%s</article>') % (
        e(s["desc"]), "".join('<li><a href="#%s">%s</a></li>' % (a, e(t)) for a, t in toc), e(s["name"].lower()), s["what_is"], stages_txt, who, inc, proc, s["cost"], wa(watext), e(s["name"].lower()), faq_html(s["faqs"]))
    others = [x for x in SERVICES if x["group"] == s["group"] and x["slug"] != s["slug"]] or SERVICES[1:5]
    aside = ('<aside class="aside"><div class="box light"><h3>talk to manaswi</h3><p>Tell us about your business. You\'ll get a clear plan and quote on WhatsApp within a working day.</p>'
             '<a class="btn btn--k" href="%s" data-wa="%s">WhatsApp %s</a></div>'
             '<div class="box"><h3>industries we do this for</h3><ul>%s</ul></div>'
             '<div class="box"><h3>read next</h3><ul>%s</ul></div>'
             '<div class="box"><h3>more in %s</h3><ul>%s</ul></div></aside>') % (
        wa(watext), e(watext), WA_SHOWN, "".join('<li><a href="%s">%s</a></li>' % (ipage(i), e(IN[i]["short"])) for i in s["inds"]),
        "".join('<li><a href="%s">%s</a></li>' % (bpage(b), e(ptitle(PO[b]))) for b in s["blogs"]),
        e(s["group"].lower()), "".join('<li><a href="%s">%s</a></li>' % (spage(x["slug"]), e(x["name"])) for x in others))
    rel = '<section style="padding-bottom:20px"><div class="wrap"><h2 class="d3">works well with</h2>%s</div></section>' % rel_cards([svc_card(r) for r in s["related"][:6]])
    body = h + '<div class="wrap lp">%s%s</div>' % (art, aside) + rel + cta_band("ready when you are.", "One message. A clear plan and three ways to invest, within a working day.", watext)
    ld = [ORG, crumbs_ld(crumbs), {"@type": "Service", "name": s["name"], "serviceType": s["kw"], "description": s["desc"], "provider": ORG_REF, "url": DOMAIN + "/" + path,
          "areaServed": [{"@type": "City", "name": "Mumbai"}, {"@type": "Country", "name": "India"}]}, faq_ld(s["faqs"])]
    page(path, seo_head(s["title"], s["desc"], path, ld), body, "services.html", msg=watext)

# ---------------------------------------------------------------- industry pages
def build_industry(i):
    path = ipage(i["slug"])
    crumbs = [("index.html", "Home"), ("industries.html", "Industries"), (path, i["short"])]
    dm = "Hi Manaswi! My business is in %s. Can you share brands you've worked with in my industry, and what you'd suggest for us?" % (i["short"][0].lower() + i["short"][1:] if i["short"][1].islower() else i["short"])
    btns = '<a class="btn btn--w" href="%s" data-wa="%s">See brands we\'ve worked with</a><a class="btn btn--o" href="my-road.html">Show me my road</a>' % (wa(dm), e(dm))
    idx = INDUSTRIES.index(i)
    h = hero(crumbs, "Industry · " + i["short"], PASTELS[idx % 7], i["h1"], e(i["lead"]), btns, "", PASTELS[idx % 7])
    pains = "<ul>%s</ul>" % "".join("<li>%s</li>" % e(p) for p in i["pains"])
    plays = '<ul class="inc">%s</ul>' % "".join('<li><b><a href="%s">%s</a></b>%s</li>' % (spage(sl), e(SV[sl]["name"]), e(why)) for sl, why in i["plays"])
    road = ('<ol class="steps-l"><li><div><b>Free brand check or a 15-minute call.</b><br>We look at your brand the way a %s customer would.</div></li>'
            '<li><div><b>Your road.</b><br>Which of the 7 steps you\'ve done, and what comes next for your business.</div></li>'
            '<li><div><b>Proposal on WhatsApp.</b><br>Deliverables, dates and three ways to invest.</div></li>'
            '<li><div><b>12 weeks of visible work.</b><br>Weekly deliverables, Friday walkthroughs, Monday numbers.</div></li></ol>') % e(i["short"].lower())
    toc = [("challenges", "Common challenges"), ("what-works", "What works"), ("how", "How we start"), ("faq", "Questions")]
    art = ('<article class="prose">%s<nav class="toc" aria-label="On this page"><p>On this page</p><ol>%s</ol></nav>'
           '<h2 id="challenges">common challenges for %s</h2>%s'
           '<h2 id="what-works">what works: the %s playbook</h2><p>These are the services that usually make the biggest difference, in roughly this order:</p>%s'
           '<div class="callout"><b>Want to see brands we\'ve worked with in %s?</b> We share client work privately. <a href="%s">DM us on WhatsApp</a> and we\'ll send relevant examples.</div>'
           '<h2 id="how">how we start</h2>%s'
           '<h2 id="faq">questions from %s</h2>%s</article>') % (
        i["intro"], "".join('<li><a href="#%s">%s</a></li>' % a for a in toc), e(i["name"]), pains, e(i["short"].lower()), plays, e(i["short"].lower()), wa(dm), road, e(i["name"]), faq_html(i["faqs"]))
    near = [INDUSTRIES[(idx + k) % len(INDUSTRIES)] for k in (1, 2, 3, 4)]
    aside = ('<aside class="aside"><div class="box light"><h3>see our %s work</h3><p>To know the brands we\'ve worked with in your industry, DM us. We\'ll share relevant examples.</p>'
             '<a class="btn btn--k" href="%s" data-wa="%s">DM on WhatsApp</a></div>'
             '<div class="box"><h3>guides for you</h3><ul>%s</ul></div>'
             '<div class="box"><h3>other industries</h3><ul>%s<li><a href="industries.html">All 22 industries</a></li></ul></div></aside>') % (
        e(i["short"].lower()), wa(dm), e(dm), "".join('<li><a href="%s">%s</a></li>' % (bpage(b), e(ptitle(PO[b]))) for b in i["blogs"]),
        "".join('<li><a href="%s">%s</a></li>' % (ipage(x["slug"]), e(x["short"])) for x in near))
    rel = '<section style="padding-bottom:20px"><div class="wrap"><h2 class="d3">services for %s</h2>%s</div></section>' % (e(i["short"].lower()), rel_cards([svc_card(sl) for sl, _ in i["plays"][:6]]))
    body = h + '<div class="wrap lp">%s%s</div>' % (art, aside) + rel + cta_band("let's talk about your %s brand." % i["short"].lower(), "We'll share relevant work and a plan for your stage.", dm)
    ld = [ORG, crumbs_ld(crumbs), {"@type": "Service", "name": "Digital marketing for " + i["name"], "serviceType": i["kw"], "description": i["desc"], "provider": ORG_REF,
          "url": DOMAIN + "/" + path, "audience": {"@type": "BusinessAudience", "name": i["name"]}, "areaServed": [{"@type": "City", "name": "Mumbai"}, {"@type": "Country", "name": "India"}]}, faq_ld(i["faqs"])]
    page(path, seo_head(i["title"], i["desc"], path, ld), body, "industries.html", msg=dm)

# ---------------------------------------------------------------- blog posts
def build_post(p):
    path = bpage(p["slug"])
    crumbs = [("index.html", "Home"), ("blog.html", "Blog"), (path, ptitle(p))]
    body_html, toc = md(p["body"])
    toc.append(("faq", "Questions people also ask"))
    meta = '<p class="meta-line"><span>By <a href="manaswi.html" style="text-decoration:underline">Manaswi</a>, founder, digiimglobal</span><span>Updated <time datetime="%s">30 Nov 2026</time></span><span>%d min read</span></p>' % (PUBLISHED, p["mins"])
    watext = "Hi Manaswi! I just read your article \"%s\" and I have a question:" % ptitle(p)
    btns = '<a class="btn btn--w" href="%s" data-wa="%s">Ask Manaswi on WhatsApp</a><a class="btn btn--o" href="services.html">See our services</a>' % (wa(watext), e(watext))
    h = hero(crumbs, p["cat"], CAT_HEX.get(p["cat"], "#BFF3D3"), p["h1"], e(p["lead"]), btns, meta, CAT_HEX.get(p["cat"], "#BFF3D3"))
    art = ('<article class="prose"><nav class="toc" aria-label="In this article"><p>In this article</p><ol>%s</ol></nav>%s'
           '<h2 id="faq">questions people also ask</h2>%s'
           '<div class="callout"><b>Written by Manaswi</b>, founder of digiimglobal, a Mumbai digital marketing agency that builds brands, websites, marketing and the systems behind them. <a href="manaswi.html">More about Manaswi</a>.</div></article>') % (
        "".join('<li><a href="#%s">%s</a></li>' % (a, e(t)) for a, t in toc), body_html, faq_html(p["faqs"], False))
    aside = ('<aside class="aside"><div class="box light"><h3>want this done for you?</h3><p>Tell us about your business on WhatsApp. You\'ll get a clear plan within a working day.</p><a class="btn btn--k" href="%s" data-wa="%s">WhatsApp %s</a></div>'
             '<div class="box"><h3>related services</h3><ul>%s</ul></div><div class="box"><h3>for your industry</h3><ul>%s</ul></div></aside>') % (
        wa(watext), e(watext), WA_SHOWN, "".join('<li><a href="%s">%s</a></li>' % (spage(x), e(SV[x]["name"])) for x in p["services"]),
        "".join('<li><a href="%s">%s</a></li>' % (ipage(x), e(IN[x]["short"])) for x in p["inds"]))
    same = [q["slug"] for q in POSTS if q["slug"] != p["slug"] and q["cat"] == p["cat"]]
    more = (same + [q["slug"] for q in POSTS if q["slug"] != p["slug"] and q["slug"] not in same])[:3]
    rel = '<section style="padding-bottom:20px"><div class="wrap"><h2 class="d3">keep reading</h2>%s</div></section>' % rel_cards([post_card(x) for x in more])
    body = h + '<div class="wrap lp">%s%s</div>' % (art, aside) + rel + cta_band("questions? text us.", "Real answers from a real person, usually within the hour.", watext)
    ld = [ORG, crumbs_ld(crumbs), {"@type": "BlogPosting", "headline": p["title"], "description": p["desc"], "datePublished": PUBLISHED, "dateModified": PUBLISHED,
          "author": {"@type": "Person", "name": "Manaswi", "url": DOMAIN + "/manaswi.html"}, "publisher": ORG_REF, "mainEntityOfPage": DOMAIN + "/" + path,
          "image": DOMAIN + "/assets/img/og-image.png", "articleSection": p["cat"], "inLanguage": "en-IN"}, faq_ld(p["faqs"])]
    page(path, seo_head(p["title"] + " | digiimglobal", p["desc"], path, ld, "article"), body, "blog.html", msg=watext)

def build_blog_index():
    path = "blog.html"
    crumbs = [("index.html", "Home"), (path, "Blog")]
    groups = [("guides", "guides for every founder", [p for p in POSTS if p["cat"] != "Industry guides"]), ("industry-guides", "industry playbooks", [p for p in POSTS if p["cat"] == "Industry guides"])]
    chips = '<div class="chips-l"><a href="#guides">Guides</a><a href="#industry-guides">Industry playbooks</a><a href="digital-marketing-questions.html">Top digital marketing questions</a><a href="services.html">Our services</a></div>'
    h = hero(crumbs, "Blog & guides", "#BDE0FF", "digital marketing guides for founders.", "Plain-English answers to what founders ask us most: costs, Google, SEO, ads, WhatsApp, CRM, ERP and playbooks for your industry.", "", chips, "#BDE0FF")
    secs = ""
    for gid, gt, ps in groups:
        cards = "".join('<a class="bpost" href="%s"><span class="cat" style="background:%s">%s</span><h3>%s</h3><p>%s</p><small>%d min read</small></a>' % (
            bpage(p["slug"]), CAT_HEX.get(p["cat"], "#fff"), e(p["cat"]), e(p["h1"].rstrip(".")), e(p["desc"]), p["mins"]) for p in ps)
        secs += '<section id="%s" style="padding:30px 0"><div class="wrap"><h2 class="d3">%s</h2><div class="bloglist">%s</div></div></section>' % (gid, gt, cards)
    inds = '<section style="padding:30px 0 10px"><div class="wrap"><h2 class="d3">marketing by industry</h2><div class="chips-l">%s</div></div></section>' % "".join('<a href="%s">%s</a>' % (ipage(i["slug"]), e(i["short"])) for i in INDUSTRIES)
    body = h + secs + inds + cta_band("can't find your question?", "Ask us on WhatsApp. If many people ask, we'll write the guide.", "Hi! I have a digital marketing question:")
    ld = [ORG, crumbs_ld(crumbs), {"@type": "Blog", "name": "digiimglobal blog", "url": DOMAIN + "/blog.html", "publisher": ORG_REF,
          "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "url": DOMAIN + "/" + bpage(p["slug"]), "datePublished": PUBLISHED} for p in POSTS]}]
    page(path, seo_head("Digital Marketing Blog & Guides for Founders in India | digiimglobal", "Guides on digital marketing costs, SEO, Google Business Profile, Meta and Google ads, WhatsApp API, CRM, ERP and industry playbooks for Indian businesses.", path, ld), body, "blog.html", msg=PAGE_MSG.get(path, ""))

def build_questions():
    path = "digital-marketing-questions.html"
    crumbs = [("index.html", "Home"), ("blog.html", "Blog"), (path, "Digital marketing questions")]
    allq = []
    chips = '<div class="chips-l">%s</div>' % "".join('<a href="#%s">%s</a>' % (slugify(g), e(g)) for g, _ in QUESTIONS)
    h = hero(crumbs, "Most asked questions", "#FFEE9E", "the most asked digital marketing questions, answered.", "Straight answers to what people search about digital marketing, SEO, Google Maps, social media, ads, websites, WhatsApp, CRM and ERP, with a link to go deeper on each.", "", chips, "#FFEE9E")
    secs = ""
    for g, qs in QUESTIONS:
        items = ""
        for q, a, link, lt in qs:
            allq.append((q, a))
            items += '<details><summary>%s</summary><p>%s <a href="%s" style="color:#fff;text-decoration:underline">%s →</a></p></details>' % (e(q), e(a), link, e(lt))
        secs += '<h2 class="d3" id="%s">%s</h2><div class="faq">%s</div>' % (slugify(g), e(g.lower()), items)
    body = h + '<div class="wrap qhub" style="padding-bottom:40px">%s</div>' % secs + cta_band("still have a question?", "Ask on WhatsApp. A real person answers.", "Hi! I have a digital marketing question:")
    ld = [ORG, crumbs_ld(crumbs), faq_ld(allq)]
    page(path, seo_head("Digital Marketing Questions Answered: SEO, Ads, Google Maps, CRM | digiimglobal", "Answers to the most asked digital marketing questions: what is digital marketing, SEO vs SEM, costs, Google Maps ranking, Meta vs Google ads, CRM, ERP and WhatsApp API.", path, ld), body, "blog.html", msg=PAGE_MSG.get(path, ""))

def build_404():
    body = ('<section class="phero" style="min-height:70vh"><div class="wrap"><p class="tag" style="--dot:var(--c2)">404</p><h1 class="d1" style="margin-top:10px">this page took a wrong turn.</h1>'
            '<p class="lead">The page you were looking for doesn\'t exist or has moved. These will get you back on the road:</p><div class="chips-l" style="margin-top:18px">'
            '<a href="index.html">Home</a><a href="services.html">Services</a><a href="industries.html">Industries</a><a href="blog.html">Blog</a><a href="digital-marketing-questions.html">Questions</a><a href="my-road.html">Show me my road</a></div>'
            '<div class="btns" style="margin-top:22px"><a class="btn btn--w" href="%s" data-wa="">WhatsApp us</a></div></div></section>') % wa(DEFAULT_MSG)
    head = seo_head("Page not found | digiimglobal", "This page doesn't exist. Find digiimglobal services, industries and guides here.", "404.html").replace('content="index,follow,max-image-preview:large"', 'content="noindex"')
    page("404.html", head, body)

# ---------------------------------------------------------------- existing pages
EXISTING = {
 "index.html": ("Digital Marketing Agency in Mumbai | Brand, Website, Ads, CRM & ERP | digiimglobal",
   "digiimglobal runs your brand's digital world so you can run the business: branding, brand shoots, websites, SEO, Google Business Profile, social media, ads, podcasts, WhatsApp, CRM and ERP. Mumbai, working across India."),
 "services.html": ("Digital Marketing Services in Mumbai: Branding, SEO, Ads, CRM, ERP | digiimglobal",
   "Every digiimglobal service explained with the business stage it suits: brand strategy, logo, packaging, brand shoots, websites, Google Business Profile, social media, podcasts, ads, SEO, influencers, WhatsApp, CRM, ERP, HRMS and dashboards."),
 "road.html": ("How It Works: 7 Steps From Brand Idea to Business Systems | digiimglobal",
   "The digiimglobal road: name it, know it, look it, build it, launch it, grow it, run it. What happens at each step, how long it takes, and what you get."),
 "industries.html": ("Industries We Work With: Digital Marketing by Industry | digiimglobal",
   "Digital marketing for D2C, beauty, fashion, jewellery, restaurants, real estate, clinics, education, B2B manufacturing, SaaS and more. DM us to see brands we've worked with in your industry."),
 "weeks.html": ("Your First 12 Weeks With a Digital Marketing Agency, Week by Week | digiimglobal",
   "Exactly what happens in your first 12 weeks with digiimglobal, in four versions: new brand, launch, growth and business systems."),
 "plan.html": ("Build Your Digital Marketing Plan & Get a Proposal | digiimglobal",
   "Pick the services your brand needs, from logo to CRM and ERP, and get a proposal with three ways to invest on WhatsApp."),
 "my-road.html": ("What Does My Brand Need? Free 7-Question Brand Road Map | digiimglobal",
   "Answer 7 quick questions and see exactly what your brand needs next, in order, from branding and website to ads, CRM and ERP."),
 "midnight.html": ("Free Brand Check: We Act as Your Customer for a Night | digiimglobal",
   "A free brand audit: we search, scroll, DM and enquire like your customer, then send you a report of what's leaking. For businesses in Mumbai and across India."),
 "manaswi.html": ("About Manaswi, Founder of digiimglobal | Digital Marketing Agency Mumbai",
   "Meet Manaswi, founder of digiimglobal, the Mumbai agency that runs brand, digital and business systems for founders. WhatsApp +91 73680 71057."),
 "faq.html": ("Digital Marketing Agency FAQ: Pricing, Process, Timelines | digiimglobal",
   "Answers about working with digiimglobal: pricing, timelines, what's included, ownership of accounts, CRM and ERP, and how we work with businesses across India."),
}
CUR = {"services.html": "services.html", "road.html": "road.html", "industries.html": "industries.html", "manaswi.html": "manaswi.html", "faq.html": "faq.html"}

def inject(path, title, desc):
    fp = os.path.join(ROOT, path); src = open(fp, encoding="utf-8").read()
    src = re.sub(r"<!-- seo:start -->.*?<!-- seo:end -->\n?", "", src, flags=re.S)
    src = re.sub(r"<!-- nav:start -->.*?<!-- nav:end -->\n?", "", src, flags=re.S)
    src = re.sub(r"<!-- foot:start -->.*?<!-- foot:end -->\n?", "", src, flags=re.S)
    src = re.sub(r"<title>.*?</title>\n?", "", src, flags=re.S)
    src = re.sub(r'<meta name="description"[^>]*>\n?', "", src)
    src = src.replace('<html lang="en">', '<html lang="en-IN">')
    ld = [ORG, crumbs_ld([("index.html", "Home")] + ([(path, title.split(":")[0].split("|")[0].strip())] if path != "index.html" else []))]
    if path == "index.html":
        ld.append({"@type": "WebSite", "@id": DOMAIN + "/#site", "url": DOMAIN + "/", "name": "digiimglobal", "publisher": ORG_REF, "inLanguage": "en-IN"})
        ld.append({"@type": "OfferCatalog", "name": "digiimglobal services", "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s["name"], "url": DOMAIN + "/" + spage(s["slug"])}} for s in SERVICES[1:]]})
    if path == "faq.html":
        qa = re.findall(r"<details[^>]*>\s*<summary>(.*?)</summary>\s*<p>(.*?)</p>", src, flags=re.S)
        if qa: ld.append(faq_ld([(strip_tags(q), strip_tags(a)) for q, a in qa]))
    head = seo_head(title, desc, path, ld)
    src = src.replace('<meta name="theme-color"', head + '\n<meta name="theme-color"', 1)
    src = re.sub(r"(<body[^>]*>)\n?", lambda m: m.group(1) + "\n" + header(CUR.get(path, "")) + "\n", src, count=1)
    src = re.sub(r'<a class="skip"[^>]*>[^<]*</a>\n?(?=<a class="skip")', "", src)
    src = src.replace("</main>\n", "</main>\n" + footer(PAGE_MSG.get(path, "")) + "\n", 1)
    open(fp, "w", encoding="utf-8").write(src)

def sitemap():
    urls = [("index.html", "1.0", "weekly"), ("services.html", "0.9", "monthly"), ("digital-marketing-agency-mumbai.html", "0.9", "monthly")]
    urls += [(spage(s["slug"]), "0.9", "monthly") for s in SERVICES[1:]]
    urls += [("industries.html", "0.8", "monthly")] + [(ipage(i["slug"]), "0.8", "monthly") for i in INDUSTRIES]
    urls += [("blog.html", "0.8", "weekly"), ("digital-marketing-questions.html", "0.8", "monthly")] + [(bpage(p["slug"]), "0.7", "monthly") for p in POSTS]
    urls += [(p, "0.6", "monthly") for p in ["road.html", "weeks.html", "plan.html", "my-road.html", "midnight.html", "manaswi.html", "faq.html"]]
    x = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, pr, cf in urls:
        x.append("  <url><loc>%s/%s</loc><lastmod>%s</lastmod><changefreq>%s</changefreq><priority>%s</priority></url>" % (DOMAIN, "" if u == "index.html" else u, PUBLISHED, cf, pr))
    x.append("</urlset>")
    open(os.path.join(ROOT, "sitemap.xml"), "w").write("\n".join(x) + "\n")
    open(os.path.join(ROOT, "robots.txt"), "w").write("User-agent: *\nAllow: /\nDisallow: /_tools/\nDisallow: /docs/\n\nSitemap: %s/sitemap.xml\n" % DOMAIN)
    return len(urls)

if __name__ == "__main__":
    for s in SERVICES: build_service(s)
    for i in INDUSTRIES: build_industry(i)
    for p in POSTS: build_post(p)
    build_blog_index(); build_questions(); build_404()
    for p, (t, d) in EXISTING.items(): inject(p, t, d)
    n = sitemap()
    print("services %d, industries %d, posts %d, sitemap urls %d" % (len(SERVICES), len(INDUSTRIES), len(POSTS), n))
