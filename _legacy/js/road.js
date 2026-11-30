/* road.html · one full section per stop */
(function () {
  var dg = window.dg, S = window.DG_STOPS, M = window.DG_MENU, esc = dg.esc;
  var WRONG = [
    "Buying the domain at midnight with a freelancer's email on it. Finding out about a trademark conflict after the packaging is printed.",
    "Skipping it because the good versions take months and the cheap versions are a questionnaire. Then every post sounds like every competitor.",
    "A logo from a template thousands of other brands also used. It looks “fine”, and like everyone else, so customers compare you on price.",
    "Ten tools, ten logins, and the founder as the IT department. Leads leak in between, and nobody answers at 2 a.m.",
    "Sending launch traffic to a brand that isn't ready to catch it. A big day, then silence, because nobody was answering.",
    "Ads optimised in one place, content made in another, WhatsApp handled by whoever's free. Nobody owns the loop.",
    "Good software that never got set up the way the business works. Attendance stays on WhatsApp, stock lives in someone's head."
  ];
  document.getElementById("roadMini").innerHTML = S.map(function (s) { return '<a href="#' + s.k + '" style="background:' + s.hex + ';color:#000;border-radius:20px;padding:16px;min-height:130px;display:block"><span class="n">stop ' + s.id + '</span><p class="t">' + s.t + '</p><p class="st">' + s.time + "</p></a>"; }).join("");
  document.getElementById("stops").innerHTML = S.map(function (s, i) {
    var nx = S[i + 1];
    return '<section class="pad sec-light" id="' + s.k + '" style="--k:' + s.hex + ';overflow:hidden"><span class="road__big" aria-hidden="true" style="color:#000">0' + (s.id + 1) + '</span><div class="wrap" style="position:relative">' +
      '<p class="tag" style="--dot:#000">Step ' + (s.id + 1) + " of 7 · " + esc(s.q) + '</p><h2 class="d1">' + s.t + "</h2>" +
      '<div style="display:grid;gap:28px;margin-top:20px" class="stopgrid"><div><p style="font-size:clamp(16px,1.3vw,18px);line-height:1.5;max-width:44ch">' + esc(s.p) + '</p>' +
      '<div style="margin-top:20px;background:rgba(255,255,255,.5);border-radius:18px;padding:18px"><p style="font-weight:600;margin-bottom:6px">What founders usually get wrong here</p><p style="opacity:.75">' + esc(WRONG[i]) + "</p></div></div>" +
      '<div><p style="font-weight:600;margin-bottom:10px">What you get</p><ul class="road__list">' + s.get.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul>" +
      '<div class="road__meta"><span>Takes ' + s.time.toLowerCase() + "</span></div>" +
      '<p style="margin-top:22px;font-size:17px"><b>You\'re ready for ' + (nx ? "step " + (nx.id + 1) + " (" + nx.t + ")" : "the next 90 days") + " when</b> " + esc(s.ready) + "</p>" +
      '<div class="btns" style="margin-top:26px"><button class="btn btn--k" data-stop="' + i + '">Add “' + s.t + '” to my plan +</button>' + (nx ? '<a class="btn btn--o" href="#' + nx.k + '">Next: ' + nx.t + " ↓</a>" : "") + "</div></div></div></div></section>";
  }).join("") + "<style>@media(min-width:1000px){.stopgrid{grid-template-columns:1.1fr 1fr}}</style>";
  document.getElementById("stops").addEventListener("click", function (e) {
    var b = e.target.closest("[data-stop]"); if (!b) return;
    var ids = M[+b.dataset.stop].map(function (x) { return x[0]; }).slice(0, 5);
    dg.plan.add(ids); b.textContent = "Added to your plan ✓"; b.insertAdjacentHTML("afterend", '<a class="btn btn--o" href="plan.html">Open my plan</a>');
  });
})();
