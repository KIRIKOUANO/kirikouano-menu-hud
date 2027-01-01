(function () {
  var a = new Audio(new URL("musique.mp3", document.currentScript.src).href);
  a.volume = 0.45; a.preload = "auto";
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  var b = document.createElement("button");
  b.type = "button";
  b.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:50;display:flex;align-items:center;gap:8px;padding:11px 20px;border:0;border-radius:999px;cursor:pointer;font:700 15px/1 system-ui,sans-serif;color:#241502;background:linear-gradient(180deg,#ffd978,#ffab2e 55%,#f08a12);box-shadow:0 4px 0 #9a5208,0 12px 24px -8px #000";
  function paint() { var m = innerWidth < 600; b.style.padding = m ? "11px 14px" : "11px 20px"; b.textContent = a.paused ? (m ? "♪" : "♪ Musique") : (m ? "❚❚" : "❚❚ Pause"); b.setAttribute("aria-label", a.paused ? "Lancer la musique" : "Couper la musique"); b.setAttribute("aria-pressed", String(!a.paused)); }
  var ev = ["pointerdown", "keydown"], waiting = false;
  function unwait() { if (!waiting) return; waiting = false; ev.forEach(function (n) { document.removeEventListener(n, first, true); }); }
  function first(e) { if (e.target === b) return; unwait(); play(); }
  function play() { var p = a.play(); if (p) p.catch(function () { if (waiting) return; waiting = true; ev.forEach(function (n) { document.addEventListener(n, first, true); }); }); }
  b.addEventListener("click", function () {
    unwait();
    if (a.paused) { set(localStorage, "kk-music", "on"); a.play().catch(function () {}); }
    else { set(localStorage, "kk-music", "off"); a.pause(); }
  });
  a.addEventListener("play", paint); a.addEventListener("pause", paint);
  a.addEventListener("ended", function () { set(sessionStorage, "kk-music-done", "1"); });
  document.addEventListener("play", function (e) { if (e.target.tagName === "VIDEO") { unwait(); a.pause(); } }, true);
  paint(); document.body.appendChild(b);
  if (get(localStorage, "kk-music") !== "off" && !get(sessionStorage, "kk-music-done")) play();
})();
