/* my-road.html · 7 questions → an instant road map → full proposal request */
(function () {
  var dg = window.dg, S = window.DG_STOPS, SU = window.DG_SETUPS, esc = dg.esc;
  var HAVE = [["Trademark filed", 0], ["Domain & handles in my name", 0], ["A one-line answer to “why you?”", 1], ["A logo I'm proud of", 2], ["Brand guidelines or templates", 2], ["A website that brings enquiries", 3], ["Google Business Profile verified", 3], ["WhatsApp auto-replies", 3], ["A CRM that's actually used", 3], ["Brand shoot photos & videos", 2], ["Posting 3× a week", 5], ["Ads that make money", 5], ["4.5-star+ reviews", 5], ["An ERP for stock & billing", 6], ["Employee portal / dashboards", 6]];
  var Q = [
    { k: "stage", q: "where's your brand tonight?", o: ["Just an idea", "Have a name, no brand", "Launched, but it looks off", "Selling, but stuck", "Growing, and I'm the bottleneck"] },
    { k: "ind", q: "what do you sell?", o: ["D2C product", "Food & café", "Real estate", "Jewellery & fashion", "Fitness & wellness", "Healthcare & clinics", "B2B & manufacturing", "Services", "Something else"] },
    { k: "have", q: "tick everything you already have.", o: HAVE.map(function (h) { return h[0]; }), multi: true },
    { k: "goal", q: "what has to be true in 90 days?", o: ["We've launched", "First 100 customers", "More leads", "Better leads that buy", "Customers come back", "We look premium", "I'm not needed for everything"] },
    { k: "pain", q: "what's keeping you up tonight?", o: ["Content", "Ads", "WhatsApp leads", "Branding", "Website", "Team", "Honestly, all of it"] },
    { k: "when", q: "when do you want to start?", o: ["This week", "This month", "Next month", "Just exploring"] },
    { k: "you", q: "where should we send your road?", form: true }
  ];
  var A = { have: [] }, i = 0, box = document.getElementById("quiz"), res = document.getElementById("result");
  var GOALSTOP = { "We've launched": 4, "First 100 customers": 4, "More leads": 3, "Better leads that buy": 1, "Customers come back": 5, "We look premium": 2, "I'm not needed for everything": 6 };
  var PAINSTOP = { Content: 5, Ads: 5, "WhatsApp leads": 3, Branding: 2, Website: 3, Team: 6 };

  function draw() {
    var q = Q[i];
    var h = '<div class="quiz__prog">' + Q.map(function (x, j) { return '<i style="background:' + (j <= i ? S[j].hex : "") + '"></i>'; }).join("") + '</div><p class="small mute" style="margin-bottom:10px">Question ' + (i + 1) + " of 7</p><h2 class=\"quiz__q\">" + q.q + "</h2>";
    if (q.form) h += '<div style="display:grid;gap:4px;max-width:640px" class="dark"><div class="field"><label for="qN">Your name</label><input class="inp" id="qN" autocomplete="name" value="' + esc(A.name || "") + '"></div><div class="field"><label for="qB">Brand</label><input class="inp" id="qB" autocomplete="organization" value="' + esc(A.brand || "") + '"></div><div class="field"><label for="qL">Instagram or website</label><input class="inp" id="qL" value="' + esc(A.link || "") + '"></div><div class="field"><label for="qW">WhatsApp number</label><input class="inp" id="qW" inputmode="tel" autocomplete="tel" value="' + esc(A.wa || "") + '"></div><p class="err" id="qE" role="alert" style="color:#FF9FB8"></p></div>';
    else h += '<div class="quiz__opts">' + q.o.map(function (o) { var on = q.multi ? A.have.indexOf(o) > -1 : A[q.k] === o; return '<button type="button" class="chip' + (on ? " is-on" : "") + '" style="--k:' + S[i].hex + '" aria-pressed="' + on + '">' + esc(o) + "</button>"; }).join("") + "</div>" + (q.multi ? '<p class="small mute" style="margin-top:16px">Nothing yet? That\'s fine. Just tap next.</p>' : "");
    h += '<div class="quiz__nav"><button type="button" class="btn btn--o btn--sm" id="qBack"' + (i ? "" : " hidden") + '>Back</button><button type="button" class="btn btn--w" id="qNext"' + (q.multi || q.form ? "" : ' hidden') + ">" + (q.form ? "Draw my road" : "Next") + "</button></div>";
    box.innerHTML = h;
    var f = box.querySelector("input"); if (f) f.focus();
  }
  box.addEventListener("click", function (e) {
    var q = Q[i], c = e.target.closest(".chip");
    if (c) {
      var v = c.textContent;
      if (q.multi) { var k = A.have.indexOf(v); k > -1 ? A.have.splice(k, 1) : A.have.push(v); c.classList.toggle("is-on"); c.setAttribute("aria-pressed", c.classList.contains("is-on")); }
      else { A[q.k] = v; i++; setTimeout(draw, dg.reduce ? 0 : 180); c.classList.add("is-on"); }
      return;
    }
    if (e.target.id === "qBack") { i--; draw(); }
    if (e.target.id === "qNext") {
      if (q.form) {
        A.name = box.querySelector("#qN").value.trim(); A.brand = box.querySelector("#qB").value.trim(); A.link = box.querySelector("#qL").value.trim(); A.wa = box.querySelector("#qW").value.trim();
        if (!A.name || !A.brand) { box.querySelector("#qE").textContent = "Add your name and brand so the road has your name on it."; return; }
        if (A.wa.replace(/\D/g, "").length < 10) { box.querySelector("#qE").textContent = "That WhatsApp number looks short. Add all 10 digits."; return; }
        return result();
      }
      i++; draw();
    }
  });
  box.addEventListener("keydown", function (e) { if (e.key === "Enter" && Q[i].form) { e.preventDefault(); box.querySelector("#qNext").click(); } });

  function result() {
    var st = S.map(function (s) { var need = HAVE.filter(function (h) { return h[1] === s.id; }), got = need.filter(function (h) { return A.have.indexOf(h[0]) > -1; }); return { need: need.length, got: got.length }; });
    var selling = /Selling|Growing/.test(A.stage);
    st[4] = selling ? { need: 1, got: 1 } : { need: 1, got: 0 };
    if (/Launched/.test(A.stage)) st[4] = { need: 1, got: 1 };
    var state = st.map(function (x) { return x.got === x.need ? "done" : x.got ? "half" : "miss"; });
    var order = [], first = state.findIndex ? state.findIndex(function (x) { return x !== "done"; }) : 0;
    if (first > -1) order.push(first);
    [GOALSTOP[A.goal], PAINSTOP[A.pain]].forEach(function (s) { if (s != null && state[s] !== "done" && order.indexOf(s) < 0) order.push(s); });
    for (var k = 0; k < 7 && order.length < 3; k++) if (state[k] !== "done" && order.indexOf(k) < 0) order.push(k);
    order = order.slice(0, 3).sort(function (a, b) { return a - b; });
    var WHY = ["Your name isn't fully yours yet. File the trademark and move every login into your name.", "There's no one-line “why you?”, so people compare you on price.", "The look doesn't match what you charge, or it isn't a system yet.", "This is where interest leaks: no instant replies, no CRM, or tracking you can't trust.", "Plan the launch backwards from one date, once there's somewhere to land.", "Turn the volume up: reels that start conversations, ads with real variety, reviews after every order.", "You're the bottleneck. A portal, ERP and a Monday dashboard give you your week back."];
    var best = SU.map(function (su) { var cov = {}; su.items.forEach(function (it) { window.DG_MENU.forEach(function (g, si) { g.forEach(function (x) { if (x[0] === it) cov[si] = 1; }); }); }); var sc = order.filter(function (o) { return cov[o]; }).length * 10 - su.items.length * .2; return [sc, su]; }).sort(function (a, b) { return b[0] - a[0]; })[0][1];
    var wk = order.reduce(function (t, o) { return t + [1.5, 2, 2.5, 4, 3, 1, 6][o]; }, 0);
    var nm = esc(A.name.split(" ")[0]);
    var note = order[0] <= 1 ? "you don't need more posts yet, " + nm + ". You need a reason for people to choose you." : order.indexOf(3) > -1 ? "you don't need more reach, " + nm + ". You need someone answering the reach you already have." : "the foundations are there, " + nm + ". Now it's about volume and the loop.";
    box.hidden = true; res.hidden = false;
    res.innerHTML = '<p class="tag" style="--dot:var(--c3)">Your road · ' + esc(A.brand) + '</p><h2 class="d2">here\'s your road, ' + nm + '.</h2><div class="map">' +
      S.map(function (s, j) { var lbl = { done: "● Done", half: "◐ Half-way", miss: "○ Missing" }[state[j]]; return '<div class="' + state[j] + '" style="background:' + s.hex + '"><span class="n">step ' + (s.id + 1) + '</span><p class="t">' + s.t + '</p><p class="st">' + lbl + "</p></div>"; }).join("") + '</div>' +
      '<h3 class="d3" style="margin:50px 0 10px">your next three moves</h3><ol class="moves">' + order.map(function (o, j) { return '<li><span style="background:' + S[o].hex + '">' + (j + 1) + '</span><div><p class="d4">' + S[o].t + "</p><p class=\"mute\" style=\"margin-top:6px\">" + esc(WHY[o]) + "</p></div></li>"; }).join("") + "</ol>" +
      '<p style="margin-top:24px;font-size:18px"><b>Closest setup:</b> ' + esc(best.h) + " · <b>About " + Math.max(2, Math.round(wk)) + " weeks to set up</b>" + (order.indexOf(5) > -1 ? ", then monthly" : "") + (state[0] !== "done" ? " · <b>Also:</b> file your trademark this month; it typically takes 9–14 months to register." : "") + "</p>" +
      '<p class="voice" style="font-size:22px;margin-top:26px;max-width:46ch">Mahi\'s honest note: ' + note + "</p>" +
      '<div class="btns" style="margin-top:34px"><button class="btn btn--w" id="rSend">Send me the full proposal</button><a class="btn btn--o" href="plan.html" id="rPlan">Edit this in the plan builder</a><button class="btn btn--o" id="rAgain">Start again</button></div><p class="small mute" style="margin-top:14px">Manaswi reads every road herself. Your proposal arrives on WhatsApp within 24 working hours.</p>';
    res.scrollIntoView({ behavior: dg.reduce ? "auto" : "smooth" });
    var msg = "Hi Manaswi! I drew my road on the website\n\nName: " + A.name + "\nBrand: " + A.brand + (A.link ? " (" + A.link + ")" : "") + "\nWhere we are: " + A.stage + "\nWe sell: " + A.ind + "\nHave: " + (A.have.join(", ") || "nothing yet") + "\n90-day goal: " + A.goal + "\nHeadache: " + A.pain + "\nStart: " + A.when + "\n\nMy road: " + S.map(function (s, j) { return s.t + " " + { done: "●", half: "◐", miss: "○" }[state[j]]; }).join(" · ") + "\nNext moves: " + order.map(function (o) { return S[o].t; }).join(" → ") + "\n\nCan you send the full proposal?";
    document.getElementById("rSend").onclick = function () { dg.send("my-road", { msg: msg }); dg.openWa(msg); this.textContent = "Sent to Manaswi ✓"; };
    document.getElementById("rPlan").onclick = function () { dg.plan.set(best.items); };
    document.getElementById("rAgain").onclick = function () { A = { have: [] }; i = 0; res.hidden = true; box.hidden = false; draw(); box.scrollIntoView(); };
  }
  draw();
})();
