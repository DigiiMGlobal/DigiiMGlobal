/* midnight.html · the diary plays, the nine moments, the booking form */
(function () {
  var dg = window.dg, S = window.DG_STOPS, esc = dg.esc;
  var diary = document.getElementById("diary");
  dg.onView(diary, async function () { var b = diary.querySelectorAll(".b"); for (var i = 0; i < b.length; i++) { await dg.wait(i ? 1100 : 300); b[i].classList.add("in"); } }, .3);
  var MO = [["11:47 pm", "Find you", "Search your name and your category on Google and Instagram. Do you show up? Is the Google profile filled in?", [0, 3]], ["11:52 pm", "The 3-second look", "Your grid and website as a stranger. Can we tell what you sell, who it's for and roughly what it costs?", [1, 2]], ["11:58 pm", "Watch a reel", "Your last 9 reels. Where do we drop off? Is there one clear ask?", [5]], ["12:06 am", "DM on Instagram", "“Hi, is this available in my size?” Reply time, tone, and whether it moves us to buy.", [3, 5]], ["12:09 am", "WhatsApp “price?”", "The most-sent message in Indian business. A reply, a catalogue, a link, or silence?", [3]], ["12:20 am", "Try to buy", "On mobile data. Load speed, trust, how many taps to pay, what breaks.", [3]], ["12:41 am", "Read your reviews", "Google, marketplaces, comments. What would make us hesitate? Do you reply?", [5]], ["12:55 am", "Check the competition", "The same with your 2 closest competitors, so you see who answers first.", [1]], ["9:00 am", "The morning after", "Did anyone follow up? Did the cart remind us? Then one call in working hours.", [3, 6]]];
  var box = document.getElementById("moments");
  box.innerHTML = MO.map(function (m) { return '<div class="moment rv"><time>' + m[0] + "</time><b>" + esc(m[1]) + "</b><p>" + esc(m[2]) + '</p><span class="k" style="background:' + S[m[3][0]].hex + '">' + m[3].map(function (s) { return S[s].t; }).join(" · ") + "</span></div>"; }).join("");
  box.querySelectorAll(".rv").forEach(function (r) { dg.onView(r, function () { r.classList.add("in"); }, .2); });
  var first = document.getElementById("mFirst");
  first.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; first.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x === b); }); });
  document.getElementById("midForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var g = function (id) { return document.getElementById(id).value.trim(); }, err = document.getElementById("mErr");
    if (!g("mBrand") || !g("mLink")) { err.textContent = "Add your brand and a handle or website so we know where to knock."; return; }
    if (g("mWa").replace(/\D/g, "").length < 10) { err.textContent = "That WhatsApp number looks short. Add all 10 digits."; return; }
    err.textContent = "";
    var d = { brand: g("mBrand"), link: g("mLink"), wa: g("mWa"), comp: g("mComp"), first: first.querySelector(".is-on").textContent };
    dg.send("midnight", d);
    dg.openWa("Hi Manaswi! Be my midnight customer\n\nBrand: " + d.brand + "\nWhere to find us: " + d.link + "\nCustomers usually: " + d.first + (d.comp ? "\nCompetitors: " + d.comp : "") + "\nMy WhatsApp (for the diary): " + d.wa);
    document.getElementById("mDone").hidden = false;
  });
})();
