(function () {
  function champ(t) { return !!(t && t.closest && t.closest("input,textarea,select")); }
  ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!champ(e.target)) e.preventDefault(); }, true);
  });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase(), c = e.ctrlKey || e.metaKey;
    var outils = k === "f12" || (c && (e.shiftKey || e.altKey) && "ijck".indexOf(k) > -1 && k.length === 1);
    var source = c && (k === "u" || k === "s");
    var copie = c && (k === "c" || k === "x" || k === "a") && !champ(e.target);
    if (outils || source || copie) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  var s = document.createElement("style");
  s.textContent = "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none}";
  document.head.appendChild(s);
})();
