/* industries grid: home page (first 12) and industries.html (all) */
(function () {
  var box = document.getElementById("inds"); if (!box) return;
  var dg = window.dg, esc = dg.esc, I = window.DG_INDUSTRIES, S = window.DG_STOPS;
  var SLUG = ["d2c-ecommerce","beauty-skincare","fashion-apparel","jewellery","restaurants-cafes","cloud-kitchens-tiffin","real-estate","interiors-architecture","healthcare-clinics","dental-skin-clinics","fitness-wellness","education-coaching","b2b-manufacturing","industrial-engineering","saas-tech-startups","professional-services","hospitality-travel","events-weddings","retail-stores","automobile-dealerships","founders-personal-brands","ngos-social-impact"];
  var lim = +box.getAttribute("data-limit") || I.length;
  box.innerHTML = I.slice(0, lim).map(function (x, i) {
    return '<a class="ind" style="--k:' + S[i % 7].hex + '" href="digital-marketing-for-' + SLUG[i] + '.html"><b>' + esc(x[0]) + "</b><span>" + esc(x[1]) + '</span><span class="go">See how we help →</span></a>';
  }).join("") + (lim < I.length ? '<a class="ind" href="industries.html" style="--k:#fff;justify-content:center"><b>+ ' + (I.length - lim) + " more industries</b><span>See all →</span></a>" : "");
})();
