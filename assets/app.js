/* Nordwerk Ops — mobiles Menü. Kein Framework, keine fremden Requests. */
(function () {
  "use strict";
  var btn = document.querySelector(".burger");
  var nav = document.getElementById("nav-links");
  if (!btn || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  }

  btn.addEventListener("click", function () {
    setOpen(!nav.classList.contains("open"));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); btn.focus(); }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860 && nav.classList.contains("open")) setOpen(false);
  });
})();

/* Formular: ohne hinterlegten Endpunkt darf nichts still verloren gehen. */
(function () {
  "use strict";
  var form = document.getElementById("anfrage");
  if (!form) return;
  var hinweis = document.getElementById("form-hinweis");
  var ziel = (form.getAttribute("action") || "").trim();

  if (!ziel) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!hinweis) return;
      hinweis.innerHTML =
        'Für dieses Formular ist noch kein Empfangspunkt eingerichtet, Ihre Nachricht würde verloren gehen. ' +
        'Bitte schreiben Sie direkt an <a href="mailto:' + (form.dataset.mail || "") + '">' +
        (form.dataset.mail || "die angegebene Adresse") + '</a> — wir antworten genauso schnell.';
      hinweis.setAttribute("role", "alert");
      hinweis.scrollIntoView({ block: "center" });
    });
  }
})();
