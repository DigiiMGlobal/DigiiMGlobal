/* plan.html · setups, the 46-item menu by stop, the cart and Mahi's nudges */
(function () {
  var dg = window.dg, S = window.DG_STOPS, M = window.DG_MENU, SU = window.DG_SETUPS, esc = dg.esc, $ = function (s) { return document.getElementById(s); };
  var NAME = {}, STOP = {}; M.forEach(function (g, si) { g.forEach(function (it) { NAME[it[0]] = it[1]; STOP[it[0]] = si; }); });
  var WEEKS = [1.5, 2, 2.5, 4, 3, 0, 6]; // rough set-up weeks per stop (grow is monthly)

  $("setups").innerHTML = SU.map(function (s) { return '<button class="setup" type="button" data-s="' + s.id + '"><small>' + esc(s.tag) + "</small><b>" + esc(s.h) + "</b><small>Steps " + s.stops + " · " + s.weeks + " · " + s.items.length + " items</small></button>"; }).join("");
  $("menu").innerHTML = M.map(function (g, si) {
    var s = S[si];
    return '<div class="dept" id="m-' + s.k + '"><div class="dept__h"><i style="background:' + s.hex + '"></i><h3>' + (si + 1) + " · " + s.t + "</h3><span>" + esc(s.q) + '</span></div><div class="items">' +
      g.map(function (it) { return '<button class="item" type="button" style="--k:' + s.hex + '" data-id="' + it[0] + '" aria-pressed="false"><span class="box" aria-hidden="true">✓</span><span><b>' + esc(it[1]) + (it[3] ? '<span class="new">new</span>' : "") + "</b><small>" + esc(it[2]) + "</small></span></button>"; }).join("") + "</div></div>";
  }).join("");

  var NUDGE = [
    [function (h) { return (h.meta || h.google) && !h.landing && !h.website; }, "Ads without a landing page? That's paying for traffic to a closed shop.", ["landing"]],
    [function (h) { return (h.meta || h.google) && !h.waapi; }, "Leads will come at 1 a.m. Who's answering?", ["waapi"]],
    [function (h) { return h.logo && !h.strategy; }, "A logo without a strategy is a guess. Two weeks of “know it” first?", ["strategy"]],
    [function (h) { return (h.website || h.store) && !h.tracking; }, "We'll never know what's working. Tracking is quick.", ["tracking"]],
    [function (h) { return h.reels && !h.shoot; }, "Reels need footage. One shoot day gives you a month.", ["shoot"]],
    [function (h) { return (h.naming || h.namecheck) && !h.tm; }, "Your name isn't yours until it's filed.", ["tm"]],
    [function (h) { return h.influencer && !h.reviews; }, "Creators send people to check your reviews. Got any?", ["reviews"]],
    [function (h, n) { return n >= 12 && !h.dashboard; }, "This is a big machine. A Monday dashboard shows all of it on one screen.", ["dashboard"]]
  ];
  var dismissed = {};

  function render() {
    var items = dg.plan.items(), h = {}; items.forEach(function (i) { h[i] = 1; });
    document.querySelectorAll(".item").forEach(function (b) { var on = !!h[b.dataset.id]; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    var stops = {}; items.forEach(function (i) { stops[STOP[i]] = 1; });
    $("cRoad").innerHTML = S.map(function (s, i) { return '<i style="background:' + (stops[i] ? s.hex : "") + '" title="' + s.t + '"></i>'; }).join("");
    $("cSum").textContent = items.length ? items.length + " items · steps " + Object.keys(stops).sort().map(function (k) { return +k + 1; }).join(", ") : "";
    $("cList").innerHTML = items.length ? items.slice().sort(function (a, b) { return STOP[a] - STOP[b]; }).map(function (i) { return '<li><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + S[STOP[i]].hex + ';margin-right:8px"></i>' + esc(NAME[i]) + '</span><button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(NAME[i]) + '">×</button></li>'; }).join("") : '<li class="empty">Nothing yet. Tap items on the menu, or start from a setup.</li>';
    var wk = 0; Object.keys(stops).forEach(function (s) { wk += WEEKS[s]; }); wk = Math.round(wk * 0.7);
    $("cTime").innerHTML = !items.length ? "Mahi will estimate the timeline as you add things." : stops[5] && wk < 2 ? "<b>Starts in about a week</b>, then runs monthly." : "<b>About " + Math.max(2, wk) + " weeks to set up</b>" + (stops[5] ? ", then monthly." : ".") + (stops[4] ? " Launch around week " + Math.max(3, wk - 1) + "." : "");
    var n = NUDGE.filter(function (x, k) { return !dismissed[k] && x[0](h, items.length); }).slice(0, 2);
    $("cNudge").innerHTML = n.map(function (x) { var k = NUDGE.indexOf(x); return '<div class="nudge"><span><b>Mahi:</b> ' + esc(x[1]) + '</span><span style="display:flex;flex-direction:column;gap:4px;align-items:flex-end"><button type="button" data-nadd="' + k + '">Add +</button><button type="button" data-ndis="' + k + '" style="font-weight:400;opacity:.6">I\'ve got this</button></span></div>'; }).join("");
  }
  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest(".item"))) { dg.plan.toggle(t.dataset.id); document.querySelectorAll(".setup").forEach(function (s) { s.classList.remove("is-on"); }); }
    else if ((t = e.target.closest(".setup"))) { var su = SU.filter(function (x) { return x.id === t.dataset.s; })[0]; dg.plan.set(su.items); document.querySelectorAll(".setup").forEach(function (s) { s.classList.toggle("is-on", s === t); }); if (innerWidth < 1100) $("cart").scrollIntoView({ behavior: "smooth" }); }
    else if ((t = e.target.closest("[data-rm]"))) dg.plan.toggle(t.dataset.rm);
    else if ((t = e.target.closest("[data-nadd]"))) dg.plan.add(NUDGE[+t.dataset.nadd][2]);
    else if ((t = e.target.closest("[data-ndis]"))) { dismissed[+t.dataset.ndis] = 1; render(); }
  });
  dg.plan.on(render); render();
  /* mobile: a sticky bar that shows the count and jumps to the cart */
  var bar = document.createElement("div"); bar.className = "pbar"; bar.innerHTML = '<span id="pbN"></span><a class="btn btn--k" href="#cart">View my plan</a>'; document.body.appendChild(bar);
  function pb() { var n = dg.plan.items().length; bar.classList.toggle("show", n > 0 && document.getElementById("cart").getBoundingClientRect().top > innerHeight); document.getElementById("pbN").textContent = n + (n === 1 ? " item" : " items") + " in your plan"; }
  dg.plan.on(pb); addEventListener("scroll", pb, { passive: true }); pb();

  function message() {
    var items = dg.plan.items(), by = {};
    items.forEach(function (i) { (by[STOP[i]] = by[STOP[i]] || []).push(NAME[i]); });
    return "Hi Manaswi! Here's my plan from the website\n\nBrand: " + ($("cBrand").value.trim() || "(not added)") + "\nWhere we are: " + $("cStage").value + "\nStart: " + $("cWhen").value + " · Budget: " + $("cBud").value + "\n\n" +
      Object.keys(by).sort().map(function (s) { return S[s].t + ": " + by[s].join(" · "); }).join("\n") + "\n\n" + $("cTime").textContent + "\nCan you send the roadmap?";
  }
  function ok() { if (!dg.plan.items().length) { $("cErr").textContent = "Add at least one item, or pick a setup."; return false; } $("cErr").textContent = ""; return true; }
  $("cSend").addEventListener("click", function () { if (!ok()) return; dg.send("plan", { plan: message() }); dg.openWa(message()); });
  $("cMail").addEventListener("click", function () { if (!ok()) return; location.href = "mailto:" + window.DG.email + "?subject=" + encodeURIComponent("My plan · " + ($("cBrand").value || "digiimglobal")) + "&body=" + encodeURIComponent(message()); });
  $("cClear").addEventListener("click", function () { dg.plan.clear(); document.querySelectorAll(".setup").forEach(function (s) { s.classList.remove("is-on"); }); });
})();
