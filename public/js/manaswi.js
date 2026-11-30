(function () {
  var pic = document.getElementById("mnPic"); if (!pic) return;
  [["reach ↓ 41%", "8%", "6%"], ["ad rejected", "20%", "72%"], ["37 unread", "44%", "-6%"], ["logo looks cheap", "62%", "74%"], ["website from 2019", "80%", "4%"], ["agency ghosted", "92%", "62%"]].forEach(function (c) { var s = document.createElement("span"); s.className = "mn__chip"; s.textContent = c[0]; s.style.top = c[1]; s.style.left = c[2]; pic.appendChild(s); });
  window.dg.onView(pic, function () { pic.querySelectorAll(".mn__chip").forEach(function (c, i) { setTimeout(function () { c.classList.add("fixed"); }, 900 + i * 650); }); });
})();
