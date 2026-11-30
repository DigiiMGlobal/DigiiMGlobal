/* home.js · every homepage section's behaviour, in page order */
(function () {
  var dg = window.dg, S = window.DG_STOPS, esc = dg.esc, $ = function (s) { return document.querySelector(s); };

  /* ---------- 01 hero: chaos, then sorted into the road ---------- */
  (function hero() {
    var stack = $("#stack"), phone = $("#phone"), cnt = $("#pcount"), timers = [];
    var dd = $("[data-date]"); if (dd) dd.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long" }).format(new Date()).replace(/^(\w+)\s/, "$1, ");
    var N = [
      ["WhatsApp · Agency", "", "Creatives thoda late honge. 2 more days pls", 5],
      ["Instagram", "Reach down 41%.", "Last post was 9 days ago.", 5],
      ["WhatsApp Business", "37 unread chats.", "“price?” “price??” “hello price batao”", 3],
      ["Google Business", "Listing not verified.", "0 calls from Google Maps this week.", 3],
      ["Ads Manager", "Ad rejected.", "₹18,400 spent. 0 leads.", 5],
      ["Leads sheet", "14 leads not followed up.", "Nobody owns the Excel.", 3],
      ["Accounts", "Stock doesn't match billing.", "Again. Month-end in 2 days.", 6],
      ["Printer", "Logo pixelated on the box.", "Vector file bhejo?", 2],
      ["Podcast host", "Can the founder join Thursday?", "Need a bio and photos.", 5],
      ["Calendar", "Investor call · 9:00 am.", "Pitch deck: not started.", 1]
    ];
    function later(f, ms) { timers.push(setTimeout(f, dg.reduce ? 0 : ms)); }
    function buzz() { phone.classList.remove("buzz"); void phone.offsetWidth; phone.classList.add("buzz"); }
    function card(n) { var d = document.createElement("div"); d.className = "nt"; d.style.setProperty("--k", S[n[3]].hex); d.innerHTML = '<span class="nt__ic"></span><div style="flex:1"><p class="nt__a"><span>' + esc(n[0]) + '</span><span class="nt__w">now</span></p><p>' + (n[1] ? "<b>" + esc(n[1]) + "</b> " : "") + esc(n[2]) + "</p></div>"; d._s = n[3]; return d; }
    function play() {
      timers.forEach(clearTimeout); timers = []; stack.innerHTML = ""; var t = 600, total = 0;
      N.forEach(function (n, i) { t += Math.max(260, 900 - i * 80); later(function () { var c = card(n); stack.prepend(c); while (stack.children.length > 5) stack.lastChild.remove(); total += i === 2 ? 37 : 1; cnt.textContent = total + " notifications"; buzz(); }, t); });
      t += 1100;
      later(function () { stack.querySelectorAll(".nt").forEach(function (c, i) { setTimeout(function () { c.classList.add("sorted"); c.querySelector(".nt__w").textContent = S[c._s].t; }, i * 160); }); cnt.textContent = "sorting into the road…"; }, t);
      t += 1700;
      later(function () { stack.querySelectorAll(".nt").forEach(function (c, i) { setTimeout(function () { c.classList.add("gone"); }, i * 90); }); }, t);
      t += 700;
      later(function () {
        stack.innerHTML = '<div class="mahi-msg"><b>digiimglobal · Mahi</b><p style="margin-top:4px">Got all of it. Here\'s tonight:</p><ul>' +
          [["Creatives land 10 am", 5], ["Ad fixed, live by 2 pm", 5], ["37 WhatsApps answered", 3], ["Google listing verified", 3], ["14 leads in the CRM, followed up", 3], ["Stock synced in the ERP", 6]].map(function (x) { return '<li><i style="background:' + S[x[1]].hex + '"></i>' + x[0] + "</li>"; }).join("") +
          '</ul><p class="voice">Phone down. We\'ve got the morning.</p></div>';
        cnt.textContent = "1 notification · Sleep focus on"; buzz();
      }, t);
    }
    $("#replay").addEventListener("click", play);
    dg.onView(phone, play, .4);
  })();

  /* ---------- ticker ---------- */
  (function () {
    var T = [["11:52 pm", "Reel #14 exporting from Tuesday's brand shoot", 5], ["12:09 am", "WhatsApp answered “price?” in 2 seconds", 3], ["12:30 am", "New lead tagged hot in the CRM", 3], ["12:40 am", "Two logo routes ready for Thursday", 2], ["2:15 am", "Trademark search: 3 names clear", 0], ["6:00 am", "Google Business Profile: 4 new reviews answered", 3], ["7:30 am", "Podcast episode 6 edited, 5 clips cut", 5], ["8:10 am", "ERP: stock and billing synced", 6], ["8:45 am", "Monday dashboard sent: leads up 31%", 6]];
    var h = T.map(function (x) { return '<span><i style="background:' + S[x[2]].hex + '"></i><em>' + x[0] + "</em> " + x[1] + "</span>"; }).join("");
    $("#ticker").innerHTML = h + h;
  })();

  /* ---------- 02 where are you tonight ---------- */
  (function () {
    var W = [["Just an idea or a name", 0, "Start at the beginning, properly.", "Name checked, domain and handles in your name, trademark filed, then your brand idea."],
      ["We can't explain why we're different", 1, "You need one clear sentence.", "Customer research, competitor study and positioning, in two weeks."],
      ["Our brand looks cheap", 2, "Look like the price you charge.", "Logo, identity, packaging and a brand shoot with real photos and video."],
      ["People enquire, nobody buys", 3, "Your enquiries are leaking.", "Website, Google Business Profile, WhatsApp automation and a CRM that follows up every lead."],
      ["We're launching soon", 4, "Launch it in the right order.", "Content bank, influencers, PR, podcast appearances and first ads."],
      ["Selling, but growth is flat", 5, "Growth is a monthly system.", "Reels, ads, SEO, Google reviews, a brand podcast and WhatsApp follow-ups, run as one."],
      ["The business depends on me", 6, "Systems, so it runs without you.", "ERP for stock and billing, sales CRM, employee portal and a Monday dashboard."]];
    var chips = $("#whereChips"), card = $("#whereCard");
    chips.innerHTML = W.map(function (w, i) { return '<button class="chip" role="tab" style="--k:' + S[w[1]].hex + '" data-i="' + i + '" aria-selected="false">' + esc(w[0]) + "</button>"; }).join("");
    function show(i) {
      var w = W[i], s = S[w[1]], nx = S[w[1] + 1];
      chips.querySelectorAll("button").forEach(function (b, j) { b.classList.toggle("is-on", j === i); b.setAttribute("aria-selected", j === i); });
      card.style.setProperty("--k", s.hex);
      card.innerHTML = '<span class="where__n">' + (s.id + 1) + '</span><div><p class="small" style="font-weight:600;opacity:.6">step ' + (s.id + 1) + " of 7 · " + s.t + " · " + s.time + '</p><p class="d4">' + esc(w[2]) + "</p><p>" + esc(w[3]) + '</p><p class="where__next">' + (nx ? "Next step: " + nx.t : "Then: plan the next 90 days") + '</p></div><div class="btns"><a class="btn btn--k" href="road.html#' + s.k + '">See this step</a><a class="btn btn--o" href="my-road.html">Show me my road</a></div>';
    }
    chips.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(3);
  })();

  /* ---------- 03 the road, pinned horizontal ---------- */
  (function () {
    var road = $("#road"), pin = $("#roadPin"), track = $("#roadTrack"), prog = $("#roadProg");
    track.innerHTML = S.map(function (s) {
      return '<div class="road__panel" style="--k:' + s.hex + '" id="r-' + s.k + '"><span class="road__big" aria-hidden="true">0' + (s.id + 1) + '</span><div class="wrap"><div><p class="road__q">step ' + (s.id + 1) + " of 7 · " + esc(s.q) + '</p><h3 class="d2">' + s.t + "</h3><p>" + esc(s.p) + '</p><div class="road__meta"><span>' + s.time + "</span><span>Ready for the next step when " + esc(s.ready) + '</span></div></div><ul class="road__list">' + s.get.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div></div>";
    }).join("");
    prog.innerHTML = S.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Go to ' + s.t + '"><span>' + s.t + "</span><b style='display:none'>" + s.id + "</b></button>"; }).join("");
    var narrow = matchMedia("(max-width:899px)");
    function mode() { var stack = dg.reduce || narrow.matches; road.classList.toggle("road--stack", stack); if (stack) { track.style.transform = ""; } else update(); }
    function update() {
      if (road.classList.contains("road--stack")) return;
      var r = road.getBoundingClientRect(), total = road.offsetHeight - innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / total)), x = p * (S.length - 1);
      track.style.transform = "translate3d(" + (-x * innerWidth) + "px,0,0)";
      var i = Math.round(x); pin.style.setProperty("--road-bg", S[i].hex);
      prog.querySelectorAll("button").forEach(function (b, j) { b.classList.toggle("is-on", j === i); });
    }
    prog.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var total = road.offsetHeight - innerHeight; scrollTo({ top: road.offsetTop + total * (+b.dataset.i / (S.length - 1)) + 2, behavior: "smooth" }); });
    pin.style.setProperty("--road-bg", S[0].hex);
    addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    addEventListener("resize", mode); narrow.addEventListener ? narrow.addEventListener("change", mode) : 0; mode();
  })();

  /* ---------- 04 bento demos, each plays when it scrolls into view ---------- */
  (function () {
    dg.onView($("#dLogo"), function () { $("#dLogo").classList.add("play"); });
    dg.onView($("#dReel"), function () { $("#dReel").classList.add("play"); });
    dg.onView($("#dSite"), function () { var s = $("#dSite"); s.classList.add("play"); [].forEach.call(s.querySelectorAll("i"), function (i, k) { i.style.transitionDelay = k * 0.12 + "s"; }); var n = 7.8, l = $("#dLoad"); var iv = setInterval(function () { n -= .3; if (n <= 1.8) { n = 1.8; clearInterval(iv); } l.textContent = n.toFixed(1) + " s"; }, 90); });
    dg.onView($("#dWa"), async function () { var els = $("#dWa").children; for (var i = 0; i < els.length; i++) { await dg.wait(i === 2 ? 1500 : 700); els[i].classList.add("in"); } });
    dg.onView($("#dCrm"), async function () {
      var cols = $("#dCrm").querySelectorAll(".crm__col"), L = [["Priya · Pune", "gift, ₹690", 0], ["Rohan", "bulk, 200 pcs", 0], ["Aisha", "asked price", 1], ["Dev", "browsing", 2], ["Neha", "wedding favours", 0], ["Kabir", "next month", 1], ["Sam", "just looking", 2]];
      for (var i = 0; i < L.length; i++) { await dg.wait(450); var c = document.createElement("div"); c.className = "crm__card"; c.innerHTML = esc(L[i][0]) + "<small>" + esc(L[i][1]) + "</small>"; cols[L[i][2]].appendChild(c); c.animate && c.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 400 }); }
    });
    dg.onView($("#dAds"), async function () {
      var bars = $("#dAds").querySelectorAll("i"), H = [[34, 52, 28, 61, 40, 47], [22, 64, 12, 78, 18, 30], [0, 70, 0, 92, 0, 25]], cpl = $("#dCpl"), leads = $("#dLeads"), C = [640, 410, 260], Ld = [18, 44, 87];
      for (var r = 0; r < 3; r++) { await dg.wait(r ? 1500 : 300); bars.forEach(function (b, i) { b.style.height = Math.max(4, H[r][i]) + "%"; b.classList.toggle("win", r === 2 && H[r][i] > 50); }); cpl.textContent = "₹" + C[r]; leads.textContent = Ld[r]; }
    });
    dg.onView($("#dDash"), function () { $("#dDash").querySelectorAll("[data-to]").forEach(function (b) { var to = +b.dataset.to, pre = b.dataset.pre || "", suf = b.dataset.suf || "", t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 1600), v = Math.round(to * (1 - Math.pow(1 - p, 3))); b.textContent = pre + v.toLocaleString("en-IN") + suf; if (p < 1) requestAnimationFrame(f); })(t0); }); });
  })();

  /* ---------- 05 pains ---------- */
  (function () {
    var box = $("#painList"), P = window.DG_PAINS;
    box.innerHTML = P.map(function (p, i) {
      return '<article class="pain rv" style="--k:' + S[p.s === 9 ? 1 : p.s].hex + '"><button class="pain__q" aria-expanded="false" aria-controls="pa' + i + '"><span>' + esc(p.t) + '</span><i aria-hidden="true">+</i></button><div class="pain__a" id="pa' + i + '" hidden><p>' + esc(p.a) + "</p><ul>" + p.li.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + '</ul><div class="pain__f"><span class="pill">' + (p.s === 9 ? "every step" : "step " + (p.s+1) + " · " + S[p.s].t) + "</span><span>Number that matters: " + esc(p.m) + "</span>" +
        (p.link ? '<a class="btn btn--k btn--sm" href="' + p.link + '">Show me my road</a>' : '<button class="btn btn--k btn--sm" data-add="' + i + '">Add this fix to my plan +</button>') + "</div></div></article>";
    }).join("");
    box.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add]");
      if (add) { dg.plan.add(P[+add.dataset.add].add); add.textContent = "Added " + dg.plan.items().length + " to your plan ✓"; add.insertAdjacentHTML("afterend", ' <a class="small" style="text-decoration:underline" href="plan.html">Open my plan</a>'); add.disabled = true; return; }
      var q = e.target.closest(".pain__q"); if (!q) return;
      var card = q.parentNode, open = !card.classList.contains("is-open");
      box.querySelectorAll(".pain").forEach(function (c) { c.classList.remove("is-open"); c.querySelector(".pain__a").hidden = true; c.querySelector(".pain__q").setAttribute("aria-expanded", "false"); });
      if (open) { card.classList.add("is-open"); card.querySelector(".pain__a").hidden = false; q.setAttribute("aria-expanded", "true"); }
    });
    box.querySelectorAll(".rv").forEach(function (r) { r.classList.add("in"); });
  })();

  /* ---------- 06 20 hires ---------- */
  (function () {
    var R = [["Brand strategist", 90000, "Wants a 3-week “discovery phase”", 1], ["Graphic designer", 45000, "Sends final_final_v7.psd", 2], ["Copywriter", 40000, "Writer's block on deadline day", 1], ["Packaging designer", 50000, "“Dieline kya hota hai?”", 2],
      ["Web developer", 70000, "“Works on my laptop”", 3], ["WhatsApp & CRM specialist", 45000, "Leaves the bot on “Hello!”", 3], ["Tracking specialist", 55000, "Pixel fires twice, sometimes never", 3],
      ["Social media manager", 45000, "Posts at 3 pm, “for the algorithm”", 5], ["Video editor", 40000, "Export at 4% since lunch", 5], ["Photographer", 50000, "Booked for your launch, and a wedding", 4], ["Performance marketer", 80000, "“ROAS is a vibe this week”", 5], ["SEO specialist", 50000, "Sends a 90-page audit PDF", 5], ["Influencer manager", 45000, "Paid the creator, no post yet", 4], ["PR person", 70000, "“Media is very slow this month”", 4], ["Community manager", 30000, "Seen at 11:02 pm", 5], ["Content strategist", 60000, "Calendar in 4 different tools", 5],
      ["HR software person", 40000, "Attendance still on WhatsApp", 6], ["ERP developer", 90000, "Six-month timeline, again", 6], ["Data analyst", 60000, "Dashboard nobody opens", 6], ["Project manager", 50000, "To chase all of the above", 6]];
    var box = $("#roles"), n = $("#payN"), bar = $("#payBar"), l = $("#payL"), btn = $("#hireBtn"), one = $("#one"), busy = false;
    box.innerHTML = R.map(function (r) { return '<div class="role" style="--k:' + S[r[3]].hex + '"><b>' + esc(r[0]) + "</b><small>₹" + r[1].toLocaleString("en-IN") + "/mo · " + esc(r[2]) + "</small></div>"; }).join("");
    var els = box.querySelectorAll(".role");
    async function hire() {
      if (busy) return; busy = true; one.classList.remove("show"); box.classList.remove("collapse"); els.forEach(function (e) { e.classList.remove("hired"); }); var sum = 0;
      for (var i = 0; i < R.length; i++) { await dg.wait(140); els[i].classList.add("hired"); sum += R[i][1]; n.textContent = "₹" + sum.toLocaleString("en-IN"); bar.style.width = ((i + 1) / R.length * 100) + "%"; l.textContent = (i + 1) + " of 20 hired"; }
      await dg.wait(1200);
      var bx = box.getBoundingClientRect();
      els.forEach(function (e) { var r = e.getBoundingClientRect(); e.style.setProperty("--tx", (bx.left - r.left) * 2 + "px"); e.style.setProperty("--ty", (bx.top - r.top) * 2 + "px"); });
      box.classList.add("collapse"); l.textContent = "20 roles · 0 hiring · 0 notice periods"; n.textContent = "1 text";
      await dg.wait(700); one.classList.add("show"); btn.textContent = "Hire them again"; busy = false;
    }
    btn.addEventListener("click", hire);
    dg.onView(box, function () { setTimeout(hire, 500); }, .3);
  })();

  /* ---------- 08 weeks preview ---------- */
  (function () {
    var W = [["Week 1", "we get obsessed", "Kickoff, Midnight Customer test, 5 customer calls, competitor teardown.", "name · know"], ["Week 2", "the idea", "Strategy on one page, tone of voice, your 10-second answer.", "know it"], ["Weeks 3–4", "the look", "Two routes, one refined. Logo files, guidelines, 12 templates.", "look it"], ["Weeks 4–5", "the machine", "WhatsApp flow live, CRM, Google profile, site wireframes.", "build it"], ["Weeks 6–7", "shoot & build", "Shoot day. 30 posts, 12 reels. Website on staging.", "build · launch"], ["Week 8", "launch", "Site live, reveal, creators, 6+ ad concepts, war room.", "launch it"], ["Weeks 9–10", "learn", "Cut what's not working. New hooks. Follow-ups tuned.", "grow it"], ["Weeks 11–12", "scale", "Budget behind winners. Quarter review. Next 90 days.", "grow · run"]];
    var ol = $("#weekList");
    ol.innerHTML = W.map(function (w) { return '<div class="wk rv"><span class="wk__n">' + w[0] + '</span><span class="wk__t">' + w[1] + '</span><span class="wk__d">' + w[2] + '</span><span class="wk__s">' + w[3] + "</span></div>"; }).join("");
    ol.querySelectorAll(".rv").forEach(function (r, i) { r.style.transitionDelay = i * .05 + "s"; dg.onView(r, function () { r.classList.add("in"); }, .2); });
  })();

  /* ---------- 10 manaswi chips that get fixed ---------- */
  (function () {
    var pic = $("#mnPic"), C = [["reach ↓ 41%", "8%", "6%"], ["ad rejected", "20%", "72%"], ["37 unread", "44%", "-6%"], ["logo looks cheap", "62%", "74%"], ["website from 2019", "80%", "4%"], ["agency ghosted", "92%", "62%"]];
    C.forEach(function (c) { var s = document.createElement("span"); s.className = "mn__chip"; s.textContent = c[0]; s.style.top = c[1]; s.style.left = c[2]; pic.appendChild(s); });
    dg.onView(pic, function () { pic.querySelectorAll(".mn__chip").forEach(function (c, i) { setTimeout(function () { c.classList.add("fixed"); }, 900 + i * 650); }); });
  })();
})();
