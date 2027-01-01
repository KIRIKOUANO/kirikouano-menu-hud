(function () {
  var url = "https://kirikouano.github.io/kirikouano-menu-hud/", txt = "Les mods Kirikouano";
  var orange = "linear-gradient(180deg,#ffd978,#ffab2e 55%,#f08a12)";
  function en() { return (document.documentElement.lang || "fr").indexOf("en") === 0; }
  var b = document.createElement("button"), m = document.createElement("div");
  b.type = "button"; b.setAttribute("aria-expanded", "false");
  b.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:50;padding:11px 20px;border:0;border-radius:999px;cursor:pointer;font:700 15px/1 system-ui,sans-serif;color:#241502;background:" + orange + ";box-shadow:0 4px 0 #9a5208,0 12px 24px -8px #000";
  m.style.cssText = "position:fixed;right:16px;bottom:72px;z-index:50;display:none;flex-direction:column;gap:6px;padding:10px;min-width:190px;border-radius:18px;background:rgba(20,14,8,.97);border:1px solid #ffb43a;box-shadow:0 18px 40px -10px #000";
  function item(href) {
    var a = document.createElement(href ? "a" : "button");
    if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer"; } else a.type = "button";
    a.style.cssText = "display:block;padding:10px 14px;border:0;border-radius:10px;cursor:pointer;text-align:left;text-decoration:none;font:600 15px/1.2 system-ui,sans-serif;color:#fff6e6;background:rgba(255,180,60,.14)";
    m.appendChild(a); return a;
  }
  var u = encodeURIComponent(url), t = encodeURIComponent(txt);
  var copie = item();
  item("https://wa.me/?text=" + t + "%20" + u).textContent = "WhatsApp";
  item("https://www.facebook.com/sharer/sharer.php?u=" + u).textContent = "Facebook";
  item("https://twitter.com/intent/tweet?text=" + t + "&url=" + u).textContent = "X (Twitter)";
  var mail = item("mailto:?subject=" + t + "&body=" + u);
  function paint() {
    b.textContent = innerWidth < 600 ? "↗" : (en() ? "↗ Share" : "↗ Partager");
    b.setAttribute("aria-label", en() ? "Share the site" : "Partager le site");
    copie.textContent = en() ? "Copy link" : "Copier le lien"; mail.textContent = en() ? "Email" : "E-mail";
  }
  function show(o) { m.style.display = o ? "flex" : "none"; b.setAttribute("aria-expanded", String(o)); }
  copie.addEventListener("click", function () {
    var p = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject();
    p.then(function () { copie.textContent = en() ? "Link copied ✔" : "Lien copié ✔"; }, function () { copie.textContent = url; });
  });
  b.addEventListener("click", function () { paint(); show(m.style.display === "none"); });
  document.addEventListener("click", function (e) { if (e.target !== b && !m.contains(e.target)) show(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") show(false); });
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.body.appendChild(m); document.body.appendChild(b); paint();
})();
