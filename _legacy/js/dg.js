/* =========================================================
   dg.js · the shell every page shares
   header + footer + Mahi + WhatsApp + late-night card + helpers.
   Edit nav links in NAV, footer links in FOOT, Mahi's answers in KB.
   ========================================================= */
(function () {
  var C = window.DG, TZ = "Asia/Kolkata";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var page = (location.pathname.split("/").pop() || "index.html");
  var PAGE_MSG = {
    "index.html": "Hi Manaswi! I was on the digiimglobal website. I'd like you to take care of my brand's digital side so I can focus on the business. Can we talk?",
    "services.html": "Hi Manaswi! I was going through your services. Can you help me figure out which ones my business needs right now?",
    "road.html": "Hi Manaswi! I read about your 7-step road. Can you tell me which step my brand is on and what comes next?",
    "industries.html": "Hi Manaswi! Can you share brands you've worked with in my industry? My industry is: ",
    "weeks.html": "Hi Manaswi! I saw your 12-week plan. I'd like to know what my first 12 weeks with you would look like.",
    "plan.html": "Hi Manaswi! I'm building my plan on your website and have a question before I send it.",
    "my-road.html": "Hi Manaswi! I'm on the 'Show me my road' page. Can you help me understand what my brand needs?",
    "midnight.html": "Hi Manaswi! I'd like the free brand check for my business. Here are my details:",
    "manaswi.html": "Hi Manaswi! I just read your story on the website and I'd love to talk about my brand.",
    "faq.html": "Hi Manaswi! I read your FAQ and I have a question:",
    "blog.html": "Hi Manaswi! I was reading your blog and I have a digital marketing question:",
    "digital-marketing-questions.html": "Hi Manaswi! I was reading your digital marketing questions page and have a question of my own:"
  };

  var dg = window.dg = {
    reduce: reduce, esc: esc,
    wa: function (t) { return "https://wa.me/" + C.whatsapp + (t ? "?text=" + encodeURIComponent(t) : ""); },
    /* every WhatsApp link opens with a message already typed, based on the page the person is on */
    msg: function () {
      var b = document.body.getAttribute("data-wa-msg"); if (b) return b;
      return PAGE_MSG[page] || "Hi Manaswi! I found digiimglobal online and I'd like to know how you can help my business.";
    },
    openWa: function (t) { var u = dg.wa(t || dg.msg()), w = window.open(u, "_blank"); if (w) { try { w.opener = null; } catch (e) {} } else location.href = u; },
    send: function (kind, data) { if (!C.formEndpoint) return; try { fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.assign({ kind: kind, page: location.href }, data)) }); } catch (e) {} },
    hour: function () { return +new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "numeric", hour12: false }).format(new Date()); },
    time: function () { return new Intl.DateTimeFormat("en-IN", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date()).toLowerCase(); },
    onView: function (el, fn, th) { if (!el) return; if (!("IntersectionObserver" in window)) return fn(); var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: th || .3 }); io.observe(el); },
    wait: function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); },
    ls: { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } },
    ss: { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } }
  };

  /* ---------- the plan (shared by pain cards, Mahi, plan builder) ---------- */
  var plan = dg.ls.get("dg-plan4") || { items: [] }, subs = [];
  dg.plan = {
    items: function () { return plan.items.slice(); },
    has: function (id) { return plan.items.indexOf(id) > -1; },
    add: function (ids) { ids.forEach(function (id) { if (!dg.plan.has(id)) plan.items.push(id); }); save(); },
    toggle: function (id) { var i = plan.items.indexOf(id); i > -1 ? plan.items.splice(i, 1) : plan.items.push(id); save(); },
    set: function (ids) { plan.items = ids.slice(); save(); },
    clear: function () { plan.items = []; save(); },
    on: function (f) { subs.push(f); }
  };
  function save() { dg.ls.set("dg-plan4", plan); subs.forEach(function (f) { f(); }); }

  /* ---------- header ---------- */
  var NAV = [["services.html", "Services"], ["road.html", "How it works"], ["industries.html", "Industries"], ["blog.html", "Blog"], ["manaswi.html", "About"], ["faq.html", "FAQ"]];
  var START = [["midnight.html", "Free brand check", "Something's off. Show me what customers see."], ["my-road.html", "Show me my road", "I don't know what my brand needs."], ["plan.html", "Build my plan", "I know exactly what I want."]];
  /* pages ship a static, crawlable header and footer; build them here only if a page has none */
  var hdr = document.getElementById("hdr"), staticHdr = !!hdr;
  if (!staticHdr) { hdr = document.createElement("header"); hdr.className = "hdr"; hdr.id = "hdr";
  hdr.innerHTML = '<div class="wrap hdr__in"><a class="logo" href="index.html" aria-label="digiimglobal home"><img src="assets/img/logo-mark.svg" alt="" width="30" height="26"><span>digiimglobal</span></a>' +
    '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (page === n[0] ? ' aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") + "</nav>" +
    '<div class="hdr__cta"><div class="start" id="start"><button class="btn btn--w btn--sm" aria-expanded="false" aria-haspopup="true">Start here</button><div class="start__menu" role="menu">' +
    START.map(function (s) { return '<a role="menuitem" href="' + s[0] + '"><b>' + s[1] + "</b><span>" + s[2] + "</span></a>"; }).join("") + "</div></div>" +
    '<button class="burger" id="burger" aria-label="Open menu"><span></span></button></div></div>';
  document.body.prepend(hdr);
  var skip = document.createElement("a"); skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content"; document.body.prepend(skip); }
  var st = document.getElementById("start"), sb = st.querySelector("button");
  sb.addEventListener("click", function (e) { e.stopPropagation(); var o = st.classList.toggle("is-open"); sb.setAttribute("aria-expanded", o); });
  document.addEventListener("click", function () { st.classList.remove("is-open"); sb.setAttribute("aria-expanded", "false"); });
  var lastY = 0;
  function onScroll() { var y = scrollY; hdr.classList.toggle("is-solid", y > 40); hdr.classList.toggle("is-hidden", y > 400 && y > lastY && !st.classList.contains("is-open")); lastY = y; }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var mnav = document.createElement("div"); mnav.className = "mnav"; mnav.hidden = true;
  mnav.innerHTML = '<button class="mnav__x" aria-label="Close menu">×</button><a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("") +
    '<div class="btns">' + START.map(function (s, i) { return '<a class="btn ' + (i ? "btn--o" : "btn--w") + '" href="' + s[0] + '">' + s[1] + "</a>"; }).join("") + "</div>";
  document.body.appendChild(mnav);
  document.getElementById("burger").addEventListener("click", function () { mnav.hidden = false; document.body.style.overflow = "hidden"; });
  mnav.querySelector(".mnav__x").addEventListener("click", function () { mnav.hidden = true; document.body.style.overflow = ""; });

  /* ---------- footer ---------- */
  var S = window.DG_STOPS || [];
  var ftr = document.querySelector("footer.ftr");
  if (!ftr) { ftr = document.createElement("footer"); ftr.className = "ftr";
  ftr.innerHTML = '<div class="wrap"><p class="tag" style="--dot:var(--c4)">9:00 am in Mumbai</p><p class="ftr__big">good morning.<br>the work\'s already started.</p>' +
    '<div class="btns" style="margin-top:40px"><a class="btn btn--w" data-wa="">Text Manaswi</a><a class="btn btn--o" href="my-road.html">Show me my road</a></div>' +
    '<div class="ftr__grid"><div><a class="logo" href="index.html"><img src="assets/img/logo-mark.svg" alt="" width="30" height="26"><span>digiimglobal</span></a><p class="mute small" style="margin-top:14px;max-width:32ch">One partner for the whole road. From the name on the trademark form to the dashboard you check on Monday.</p><div class="stopdots" style="margin-top:18px">' + S.map(function (s) { return '<i style="background:' + s.c + '" title="' + s.t + '"></i>'; }).join("") + "</div></div>" +
    '<div><h4>The road</h4><ul>' + S.map(function (s) { return '<li><a href="road.html#' + s.k + '">' + s.t + "</a></li>"; }).join("") + "</ul></div>" +
    '<div><h4>Start</h4><ul>' + START.map(function (s) { return '<li><a href="' + s[0] + '">' + s[1] + "</a></li>"; }).join("") + '<li><a href="weeks.html">Your first 12 weeks</a></li></ul></div>' +
    '<div><h4>What we do</h4><ul><li><a href="services.html#brand">Brand &amp; shoots</a></li><li><a href="services.html#digital">Website, Google &amp; podcasts</a></li><li><a href="services.html#marketing">Marketing &amp; ads</a></li><li><a href="services.html#systems">CRM, ERP &amp; systems</a></li><li><a href="industries.html">Industries</a></li></ul></div>' +
    '<div><h4>Talk</h4><ul><li><a class="ftr__ph" data-wa=""><small>WhatsApp</small>' + C.whatsappShown + '</a></li><li><a data-mail>' + C.email + '</a></li><li><a data-social="instagram">Instagram</a></li><li><a data-social="linkedin">LinkedIn</a></li><li><a href="manaswi.html">Meet Manaswi</a></li></ul></div></div>' +
    '<div class="ftr__base"><span>© <span id="yr"></span> digiimglobal · Mumbai</span><span>It\'s <span data-ist></span> in Mumbai. We reply to the 1 a.m. texts too.</span></div></div>';
  document.body.appendChild(ftr); }

  /* ---------- Mahi + WhatsApp floating ---------- */
  var fab = document.createElement("div"); fab.className = "fab";
  fab.innerHTML = '<a class="fab__wa" aria-label="WhatsApp Manaswi" data-wa=""><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z"/></svg></a>' +
    '<button class="fab__mahi" id="mahiBtn" aria-expanded="false" aria-controls="bot"><img src="assets/img/manaswi-face.jpg" alt="">Ask Mahi</button>';
  document.body.appendChild(fab);
  var bot = document.createElement("div"); bot.className = "bot"; bot.id = "bot"; bot.hidden = true; bot.setAttribute("role", "dialog"); bot.setAttribute("aria-label", "Chat with Mahi");
  bot.innerHTML = '<div class="bot__top"><img src="assets/img/manaswi-face.jpg" alt=""><div><b>Mahi</b><small>online · Manaswi reads every chat</small></div><button class="bot__x" aria-label="Close chat">×</button></div><div class="bot__body" id="botBody" aria-live="polite"></div><div class="bot__chips" id="botChips"></div><form class="bot__form" id="botForm"><input id="botIn" placeholder="Ask anything about your brand…" aria-label="Your message" autocomplete="off"><button aria-label="Send">↑</button></form>';
  document.body.appendChild(bot);

  /* ---------- links + clock ---------- */
  function wire(root) {
    root.querySelectorAll("[data-wa]").forEach(function (a) { a.href = dg.wa(a.getAttribute("data-wa") || dg.msg()); a.target = "_blank"; a.rel = "noopener"; });
    root.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + C.email; });
    root.querySelectorAll("[data-social]").forEach(function (a) { var u = C.social[a.getAttribute("data-social")]; if (u) { a.href = u; if (u !== "#") { a.target = "_blank"; a.rel = "noopener"; } } });
  }
  dg.wire = wire; wire(document);
  var yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
  function tick() { var t = dg.time(); document.querySelectorAll("[data-ist]").forEach(function (e) { e.textContent = t; }); }
  tick(); setInterval(tick, 20000);

  /* ---------- reveal + split headlines ---------- */
  document.querySelectorAll("[data-split]").forEach(function (h) {
    var html = h.innerHTML.split(/(<br\s*\/?>)/i).map(function (part) {
      if (/^<br/i.test(part)) return part;
      return part.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="w"><span>' + w + "</span></span>"; }).join("");
    }).join("");
    h.innerHTML = html; h.classList.add("split");
    h.querySelectorAll(".w>span").forEach(function (s, i) { s.style.transitionDelay = (i * 0.05) + "s"; });
  });
  var rvs = document.querySelectorAll(".rv,.split");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    rvs.forEach(function (r) { io.observe(r); });
  } else rvs.forEach(function (r) { r.classList.add("in"); });

  /* =========================================================
     MAHI · rule-based, works offline. Add a line to KB to teach her.
     ========================================================= */
  var body = document.getElementById("botBody"), chipsEl = document.getElementById("botChips"), form = document.getElementById("botForm"), input = document.getElementById("botIn"), mb = document.getElementById("mahiBtn");
  var INTRO = "Hi, I'm Mahi Manaswi's pet name, and her night-shift brain.\n\nAsk me anything: what your brand needs first, CRMs, ERPs, Google Maps, ads, podcasts, shoots. Straight answers, always useful.";
  var FIRST = ["What do I do first?", "Do you build CRMs and ERPs?", "Google Maps listing", "Podcasts and shoots?", "What does it cost?", "Talk to Manaswi"];
  var KB = [
    [/\b(crm|leads? lost|follow.?up)\b/i, "A CRM is one place where every lead from your website, WhatsApp, ads and calls is saved, tagged hot, warm or cold, assigned to someone and followed up on time. We set it up and connect it to WhatsApp, so nothing gets lost in chats.", ["Add CRM to my plan", "See what we do"]],
    [/\b(erp|stock|inventory|billing|invoice|tally)\b/i, "An ERP runs your operations: stock, purchase, orders, billing and GST invoices in one system, connected to your store and Tally. We build or set it up around how you actually work. Usually right when you're growing or scaling.", ["Add ERP to my plan", "See what we do"]],
    [/(google (my )?business|gmb|google maps|maps|reviews?|local)/i, "Your Google Business Profile is how local customers find and call you on Google Search and Maps. We verify it, fill it with photos, services and posts, and answer every review.", ["Add Google profile to my plan"]],
    [/(podcast)/i, "Two ways: we get you booked as a guest on relevant podcasts, and we can produce your own brand podcast (plan, record, edit, cut clips for reels). Best once you're launched and growing.", ["Add podcasts to my plan"]],
    [/(shoot|photo|video|photographer)/i, "A brand shoot is one planned day of photos and video of your product, team, space and you. It gives you a month of real content for your site, social and ads.", ["Add a brand shoot"]],
    [/(industr|clients|worked with|portfolio|case stud|your work)/i, "We work with 20+ industries, from D2C and clinics to real estate and manufacturing. To see brands we've worked with in your industry, message us on WhatsApp and we'll share them.", ["See industries", "Open WhatsApp"]],
    [/(first|start|begin|where do i|kaha se)/i, "Depends where you are on the road, but almost never with ads\n\nThe order: make the name yours, find your one sentence, look like your price, build the pipes (site + WhatsApp), launch, then grow. Want me to draw your road? 7 taps.", ["Show me my road", "Explain the road"]],
    [/(road|journey|stops|process|steps)/i, "Seven stops every brand passes: name it, know it, look it, build it, launch it, grow it, run it. Most founders are on three at once and finished with none. We walk all seven with you, in order.", ["See the road", "Show me my road"]],
    [/(price|cost|charge|fee|package|how much|pricing|quote|budget)/i, "No price list on purpose. A clinic and a candle brand need very different things.\n\nPick what you need in the plan builder, or let me draw your road. Manaswi replies with a roadmap and three ways to invest within a working day.", ["Build my plan", "Show me my road"]],
    [/(audit|roast|review my|check my|what'?s wrong|midnight)/i, "Let us be your customer for a night. We'll DM you, WhatsApp “price?”, try to buy, and send you a diary of what happened. Free. Slightly uncomfortable. Very useful.", ["Be my midnight customer"]],
    [/(proposal|what does my brand need|need for my brand|recommend)/i, "Answer 7 quick questions and I'll draw your road right now. Then Manaswi sends a full proposal (12 weeks, deliverables, 3 ways to invest) within 24 working hours.", ["Show me my road"]],
    [/(trademark|naming|name|domain|handle|register)/i, "File early. In India a clean trademark application typically takes about 9–14 months to register, and you can use ™ from the day you file. We check the name (trademark, domain, handles, how it sounds) and our attorney partner files it.", ["See “name it”", "Talk to Manaswi"]],
    [/(content|reel|views|engagement|post|viral|hook)/i, "Most reels die in the first 2 seconds because they open on a logo.\n\nNext three reels: open on the customer's problem, show product or price by second 3, end with one ask (“DM PRICE”). Then measure DMs, not likes.", ["Add reels to my plan", "Be my midnight customer"]],
    [/\b(ads?|meta|facebook|google ads|roas|cpl|campaign|boost)\b/i, "Yes, just not this week. Ads pour fuel on whatever's already there. If nobody answers WhatsApp and the ad lands on your homepage, the budget buys silence.\n\nOrder: tracking, landing page, WhatsApp auto-reply, then 6+ different creative concepts.", ["Add ads to my plan", "Show me my road"]],
    [/(whatsapp|lead|enquir|inquir|follow.?up|automation|cold)/i, "A lead that waits 8 hours is a lead you paid for twice. Leads answered within an hour are about 7× likelier to become real prospects.\n\nWe set up instant replies, 3 taps to sort hot/warm/cold, and a CRM. About a week.", ["Set this up for me"]],
    [/(logo|brand(ing)?|identity|looks cheap|rebrand|colou?r|font)/i, "Customers guess your price from your logo before they see the product. We start with who you're for and what you're against, then build a system that looks like nobody else in your category.", ["See what we do", "Add branding to my plan"]],
    [/(website|site|landing|seo|shopify|store)/i, "Your website is your 24-hour salesperson. Mobile-first, copy written to sell, WhatsApp on every screen, tracking that works.", ["Build my plan"]],
    [/(portal|attendance|employee|staff|payroll|hr|software)/i, "Yes, the boring-but-life-saving stuff too: employee portal, CRM, ERP and a Monday dashboard. That's “run it”, the last stop.", ["Add “run it” to my plan"]],
    [/(agenc|freelancer|ghost|delay|late|trust)/i, "Fair. Here's what we sign: dates on everything, you hear about delays from us first, every login in your name, Manaswi on your account, numbers every Monday.", ["Meet Manaswi"]],
    [/(guarantee|result|roi|promise)/i, "Nobody honest can guarantee sales. We promise what we control: dates, quality, fast replies and numbers you can check yourself.", ["Be my midnight customer"]],
    [/(how long|timeline|when will|how soon|weeks)/i, "Full road: name and idea in weeks 1–2, the look by week 4, site and WhatsApp by week 7, launch in week 8, then we learn and scale.", ["See the 12 weeks"]],
    [/(who|manaswi|founder|about|team)/i, "Manaswi founded digiimglobal in Mumbai: Mass Communication at the University of Mumbai, Digital Marketing & Analytics at IIT Roorkee, years in performance and content for D2C, healthcare and B2B SaaS. Mahi is her pet name. I'm the assistant version.", ["Meet Manaswi", "Talk to Manaswi"]],
    [/^(hi|hey|hello|hii+|namaste|yo)\b/i, "Hey! What's keeping you up: content, ads, leads, website, or all of it?", ["What do I do first?", "All of it"]],
    [/(all of it|everything|sab)/i, "Most common answer, and exactly why we exist. Let me draw your road so we fix it in the right order.", ["Show me my road"]],
    [/(thank|thx|great|awesome|nice|cool)/i, "Anytime Want me to pass anything to Manaswi?", ["Talk to Manaswi"]],
    [/(talk|call|human|contact|phone|number)/i, "Opening WhatsApp is fastest. She usually replies the same day.", ["Open WhatsApp"]]
  ];
  var ACT = {
    "Show me my road": "my-road.html", "Explain the road": "road.html", "See the road": "road.html", "Build my plan": "plan.html", "Be my midnight customer": "midnight.html",
    "See “name it”": "road.html#name", "See what we do": "services.html", "See industries": "industries.html", "Add CRM to my plan": ["crm", "waapi"], "Add ERP to my plan": ["erp", "dashboard"], "Add Google profile to my plan": ["gbp", "reviews"], "Add podcasts to my plan": ["podguest", "podcast"], "Add a brand shoot": ["shoot"], "See the 12 weeks": "weeks.html", "Meet Manaswi": "manaswi.html",
    "Add reels to my plan": ["reels", "ig", "dms"], "Add ads to my plan": ["meta", "tracking", "landing"], "Set this up for me": ["waapi", "crm"], "Add branding to my plan": ["strategy", "logo", "guide"], "Add “run it” to my plan": ["portal", "erp", "dashboard"],
    "Open WhatsApp": function () { dg.openWa(lastQ ? "Hi Manaswi! I was chatting with Mahi on your website.\n\nMy question: " + lastQ + "\n\nCan you help?" : dg.msg()); },
    "Talk to Manaswi": function () { say("Opening WhatsApp is fastest. She usually replies the same day.", ["Open WhatsApp"]); }
  };
  function bub(side, t) { var d = document.createElement("div"); d.className = "bub " + side; d.textContent = t; body.appendChild(d); body.scrollTop = body.scrollHeight; }
  function chips(l) { chipsEl.innerHTML = (l || []).map(function (c) { return "<button type=button>" + esc(c) + "</button>"; }).join(""); }
  function say(t, q) { var ty = document.createElement("div"); ty.className = "typing"; ty.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(ty); body.scrollTop = body.scrollHeight; chips([]); setTimeout(function () { ty.remove(); bub("in", t); chips(q); }, reduce ? 0 : Math.min(1100, 300 + t.length * 3)); }
  var lastQ = "";
  function answer(q) { if (!ACT[q] && !/^(hi|hey|hello|hii+|thanks?|thank you|ok|okay)\b/i.test(q) && !/(talk|call|human|contact|phone|number|whatsapp)/i.test(q)) lastQ = q; for (var i = 0; i < KB.length; i++) if (KB[i][0].test(q)) return say(KB[i][1], KB[i][2]); say("Good one. That needs a human. Want me to open WhatsApp so Manaswi can answer properly?", ["Open WhatsApp", "Show me my road"]); }
  function act(c) { var a = ACT[c]; if (!a) { bub("out", c); return answer(c); } bub("out", c); if (typeof a === "function") return a(); if (Array.isArray(a)) { dg.plan.add(a); say("Added to your plan ✓ It's waiting in the plan builder.", ["Build my plan"]); return; } location.href = a; }
  var opened = false;
  function open() { bot.hidden = false; mb.setAttribute("aria-expanded", "true"); if (!opened) { opened = true; say(INTRO, FIRST); } setTimeout(function () { input.focus(); }, 300); }
  function close() { bot.hidden = true; mb.setAttribute("aria-expanded", "false"); }
  dg.mahi = open;
  mb.addEventListener("click", function () { bot.hidden ? open() : close(); });
  bot.querySelector(".bot__x").addEventListener("click", close);
  chipsEl.addEventListener("click", function (e) { if (e.target.tagName === "BUTTON") act(e.target.textContent); });
  form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ""; bub("out", v); answer(v); });
  document.querySelectorAll("[data-mahi]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); open(); }); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); mnav.hidden = true; document.body.style.overflow = ""; } });

  /* ---------- late-night text (once per visit) ---------- */
  if (!dg.ss.get("dg-ln") && !document.body.hasAttribute("data-no-ln")) {
    setTimeout(function () {
      if (!bot.hidden || dg.ss.get("dg-ln")) return;
      dg.ss.set("dg-ln", "1");
      var h = dg.hour(), late = h >= 22 || h < 5;
      var ln = document.createElement("div"); ln.className = "ln"; ln.setAttribute("role", "dialog"); ln.setAttribute("aria-label", "Message from Mahi");
      var STEPS = [["name", "What should I call you?"], ["brand", "And your brand?"], ["phone", "Your WhatsApp number?"], ["stop", "Where are you on the road?"]];
      var STOPS = ["Just an idea", "Looks off", "Leads leak", "Launching soon", "Selling but stuck", "I'm the bottleneck"];
      var d = {}, i = -1;
      ln.innerHTML = '<div class="ln__hd"><img src="assets/img/manaswi-face.jpg" alt=""><b style="color:#fff">Mahi</b> · now<button aria-label="Dismiss">×</button></div><p id="lnP">' + (late ? "It's late and you're reading about agencies. That's a sign Tell me your brand and I'll send 3 quick fixes on WhatsApp." : "Still scrolling? Tell me where you're stuck and I'll send 3 quick fixes on WhatsApp. Free, obviously.") + '</p><div id="lnB"></div><div class="ln__f"><button class="small mute" id="lnNo">Not now</button><button class="btn btn--w btn--sm" id="lnGo">Sure, go</button></div>';
      document.body.appendChild(ln); requestAnimationFrame(function () { ln.classList.add("show"); });
      var P = ln.querySelector("#lnP"), B = ln.querySelector("#lnB"), go = ln.querySelector("#lnGo");
      function bye() { ln.classList.remove("show"); setTimeout(function () { ln.remove(); }, 700); }
      ln.querySelector(".ln__hd button").onclick = bye; ln.querySelector("#lnNo").onclick = bye;
      function step() {
        if (i >= 0) { var s = STEPS[i][0]; var v = s === "stop" ? (B.querySelector(".is-on") || {}).textContent : (B.querySelector("input") || {}).value; v = (v || "").trim(); if (!v) return; if (s === "phone" && v.replace(/\D/g, "").length < 10) { P.textContent = "That number looks short. Add all 10 digits."; return; } d[s] = v; }
        i++;
        if (i === STEPS.length) { dg.send("late-night", d); dg.openWa("Hi Manaswi! Mahi sent me.\n\nName: " + d.name + "\nBrand: " + d.brand + "\nWhere I am: " + d.stop + "\nWhatsApp: " + d.phone + "\n\nCan I get the 3 quick fixes?"); bye(); return; }
        P.textContent = STEPS[i][1];
        B.innerHTML = STEPS[i][0] === "stop" ? '<div class="ln__chips">' + STOPS.map(function (x) { return "<button type=button>" + x + "</button>"; }).join("") + "</div>" : '<input class="inp" ' + (STEPS[i][0] === "phone" ? 'inputmode="tel"' : "") + ' aria-label="' + STEPS[i][1] + '">';
        var inp = B.querySelector("input"); if (inp) { inp.focus(); inp.onkeydown = function (e) { if (e.key === "Enter") step(); }; }
        B.querySelectorAll(".ln__chips button").forEach(function (b) { b.onclick = function () { B.querySelectorAll("button").forEach(function (x) { x.classList.remove("is-on"); }); b.classList.add("is-on"); }; });
        go.textContent = i === STEPS.length - 1 ? "Send on WhatsApp" : "Next";
      }
      go.onclick = step;
    }, (C.leadDelay || 18) * 1000);
  }
})();
