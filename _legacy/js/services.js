/* services.html · every service, grouped, with business stage filter */
(function () {
  var dg = window.dg, esc = dg.esc, G = window.DG_SERVICES, ST = window.DG_STAGES, S = window.DG_STOPS;
  var IDS = ["brand", "digital", "marketing", "systems"];
  var PAGE = { strategy: "brand-strategy", logo: "logo-design-branding", packaging: "packaging-design", shoot: "brand-shoot-photography", website: "website-development", gbp: "google-business-profile", social: "social-media-marketing", podcast: "podcast-production", ads: "performance-marketing", seo: "seo-services", influencer: "influencer-marketing-pr", whatsapp: "whatsapp-marketing-automation", crm: "crm-development", erp: "erp-development", portal: "employee-portal-hrms", dashboard: "business-dashboards" };
  var PLAN = { strategy: ["strategy"], logo: ["logo", "guide"], packaging: ["packaging", "brochure"], shoot: ["shoot"], website: ["website"], gbp: ["gbp", "reviews"], social: ["reels", "ig"], podcast: ["podguest", "podcast"], ads: ["meta", "google"], seo: ["seo"], influencer: ["influencer", "pr"], whatsapp: ["waapi", "retention"], crm: ["crm", "salescrm"], erp: ["erp"], portal: ["portal"], dashboard: ["dashboard", "sops"] };
  var name = {}; ST.forEach(function (x) { name[x.k] = x; });
  document.getElementById("stages").innerHTML = ST.map(function (x, i) { return '<button class="stage-c" type="button" role="tab" aria-selected="false" data-k="' + x.k + '" style="background:' + x.hex + '"><span class="n">Stage ' + (i + 1) + "</span><b>" + x.t + "</b><span>" + x.d + "</span></button>"; }).join("");
  document.getElementById("svcs").innerHTML = G.map(function (g, gi) {
    return '<section class="svc-g" id="' + IDS[gi] + '"><div class="svc-g__h"><i style="background:' + g.hex + '"></i><h2 class="d3">' + esc(g.g).toLowerCase() + '</h2></div><div class="svc">' +
      g.items.map(function (it) {
        return '<article class="svc-c" data-st="' + it.stages.join(" ") + '"><h3><a href="' + PAGE[it.id] + '.html">' + esc(it.t) + "</a></h3><p>" + esc(it.d) + '</p><div class="tags">' +
          it.stages.map(function (k) { return '<span style="background:' + name[k].hex + '">' + name[k].t + "</span>"; }).join("") +
          "<em>Step " + (it.stop + 1) + " · " + S[it.stop].t + '</em></div><div class="svc-c__f"><a class="more" href="' + PAGE[it.id] + '.html">Learn more →</a><button class="add" type="button" data-add="' + it.id + '">Add to my plan +</button></div></article>';
      }).join("") + "</div></section>";
  }).join("");
  var stg = document.getElementById("stages"), note = document.getElementById("stageNote"), cur = "";
  stg.addEventListener("click", function (e) {
    var b = e.target.closest(".stage-c"); if (!b) return;
    cur = cur === b.dataset.k ? "" : b.dataset.k;
    stg.querySelectorAll(".stage-c").forEach(function (x) { var on = x.dataset.k === cur; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); });
    var n = 0;
    document.querySelectorAll(".svc-c").forEach(function (c) { var hit = !cur || c.dataset.st.split(" ").indexOf(cur) > -1; c.classList.toggle("dim", !hit); c.classList.toggle("hit", !!cur && hit); if (hit) n++; });
    note.textContent = cur ? n + " services fit a business that is " + name[cur].t.toLowerCase() + ". Dimmed ones usually come later." : "Showing everything. Tap a stage to highlight what's right for it.";
  });
  document.getElementById("svcs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    dg.plan.add(PLAN[b.dataset.add] || []); b.textContent = "Added ✓ · open my plan"; b.onclick = function () { location.href = "plan.html"; };
  });
})();
