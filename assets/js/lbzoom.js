/* معرض الصور: تكبير وتحريك (عجلة الماوس، نقر مزدوج، قرص بإصبعين) + شريط صور مصغّرة */
(function () {
  var lb = document.getElementById("lb"), img = document.getElementById("lbImg");
  if (!lb || !img) return;
  var z = 1, x = 0, y = 0, MAX = 5, st = null, pinch = null, cur = null;
  var bar = document.createElement("div"); bar.className = "lb-z";
  bar.innerHTML = '<button data-z="in" aria-label="تكبير">＋</button><span id="lbZv">100%</span><button data-z="out" aria-label="تصغير">－</button><button data-z="fit" aria-label="ملاءمة">⤢</button>';
  var strip = document.createElement("div"); strip.className = "lb-s";
  lb.appendChild(bar); lb.appendChild(strip);
  function apply(anim) {
    if (z <= 1) { z = 1; x = 0; y = 0; }
    var r = img.getBoundingClientRect(), bw = r.width / (z || 1), bh = r.height / (z || 1);
    var mx = Math.max(0, (bw * z - innerWidth) / 2 + 40), my = Math.max(0, (bh * z - innerHeight) / 2 + 40);
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
    img.style.transition = anim ? "transform .25s ease, opacity .3s" : "opacity .3s";
    img.style.transform = "translate(" + x + "px," + y + "px) scale(" + z + ")";
    lb.classList.toggle("zoomed", z > 1); window.__lbZoomed = z > 1;
    document.getElementById("lbZv").textContent = Math.round(z * 100) + "%";
  }
  function zoomAt(nz, cx, cy, anim) {
    nz = Math.max(1, Math.min(MAX, nz));
    var r = img.getBoundingClientRect(), ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    x -= ox * (nz / z - 1); y -= oy * (nz / z - 1); z = nz; apply(anim);
  }
  function reset() { z = 1; x = 0; y = 0; apply(false); }
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-z]"); if (!b) return; e.stopPropagation();
    var c = [innerWidth / 2, innerHeight / 2];
    if (b.dataset.z === "in") zoomAt(z * 1.6, c[0], c[1], true);
    else if (b.dataset.z === "out") zoomAt(z / 1.6, c[0], c[1], true);
    else { z = 1; apply(true); }
  });
  img.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX, e.clientY, false); }, { passive: false });
  img.addEventListener("dblclick", function (e) { z > 1 ? (z = 1, apply(true)) : zoomAt(2.5, e.clientX, e.clientY, true); });
  img.addEventListener("click", function (e) { e.stopPropagation(); });
  img.addEventListener("pointerdown", function (e) { if (z <= 1 || e.pointerType === "touch") return; st = [e.clientX - x, e.clientY - y]; img.setPointerCapture(e.pointerId); lb.classList.add("drag"); });
  img.addEventListener("pointermove", function (e) { if (!st) return; x = e.clientX - st[0]; y = e.clientY - st[1]; apply(false); });
  img.addEventListener("pointerup", function () { st = null; lb.classList.remove("drag"); });
  var lastTap = 0;
  img.addEventListener("touchstart", function (e) {
    if (e.touches.length === 2) { var a = e.touches[0], b = e.touches[1]; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: z }; }
    else if (e.touches.length === 1) {
      var t = e.touches[0], now = Date.now();
      if (now - lastTap < 280) { z > 1 ? (z = 1, apply(true)) : zoomAt(2.5, t.clientX, t.clientY, true); lastTap = 0; }
      else lastTap = now;
      if (z > 1) st = [t.clientX - x, t.clientY - y];
    }
  }, { passive: true });
  img.addEventListener("touchmove", function (e) {
    if (pinch && e.touches.length === 2) { e.preventDefault(); var a = e.touches[0], b = e.touches[1];
      zoomAt(pinch.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.d, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, false); }
    else if (st && z > 1 && e.touches.length === 1) { e.preventDefault(); x = e.touches[0].clientX - st[0]; y = e.touches[0].clientY - st[1]; apply(false); }
  }, { passive: false });
  img.addEventListener("touchend", function (e) { if (e.touches.length < 2) pinch = null; if (!e.touches.length) st = null; }, { passive: true });
  addEventListener("keydown", function (e) { if (!lb.classList.contains("open")) return;
    if (e.key === "+" || e.key === "=") zoomAt(z * 1.4, innerWidth / 2, innerHeight / 2, true);
    if (e.key === "-") zoomAt(z / 1.4, innerWidth / 2, innerHeight / 2, true);
    if (e.key === "0") { z = 1; apply(true); } });
  strip.addEventListener("click", function (e) { e.stopPropagation(); var b = e.target.closest("[data-j]"); if (b && cur) cur.go(+b.dataset.j); });
  addEventListener("lb:show", function (e) {
    var d = e.detail, same = cur && cur.list === d.list; cur = d; reset();
    if (!same) strip.innerHTML = d.list.length > 1 ? d.list.map(function (it, j) { return '<button data-j="' + j + '"><img src="' + it.t + '" alt="" loading="lazy"></button>'; }).join("") : "";
    var bs = strip.querySelectorAll("button"); bs.forEach(function (b, j) { b.classList.toggle("on", j === d.i); });
    if (bs[d.i]) bs[d.i].scrollIntoView({ block: "nearest", inline: "center", behavior: same ? "smooth" : "auto" });
  });
  new MutationObserver(function () { if (!lb.classList.contains("open")) reset(); }).observe(lb, { attributes: true, attributeFilter: ["class"] });
})();
