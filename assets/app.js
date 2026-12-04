/* Nordwerk Ops — Menue und Formularfall.
   Alle sichtbaren Zeichenketten kommen aus dem Markup, damit kein Deutsch
   auf der englischen oder spanischen Fassung erscheint.
   Frueher: mobiles Menue. Kein Framework, keine fremden Requests. */
(function () {
  "use strict";
  var btn = document.querySelector(".burger");
  var nav = document.getElementById("nav-links");
  if (!btn || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open
      ? (btn.getAttribute("data-close") || "Close menu")
      : (btn.getAttribute("data-open") || "Open menu"));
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
    if (window.innerWidth > 1000 && nav.classList.contains("open")) setOpen(false);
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
      var mail = form.dataset.mail || "";
      if (form.elements.website && form.elements.website.value) return;
      var v = function (n) {
        var el = form.elements[n];
        return el && el.value ? String(el.value).trim() : "";
      };
      var betreff = (form.dataset.subject || "Enquiry") + " \u2014 " + (v("company") || v("name"));
      var zeilen = [
        (form.dataset.lName || "Name") + ": " + v("name"),
        (form.dataset.lCompany || "Company") + ": " + v("company"),
        (form.dataset.lMail || "Email") + ": " + v("email"),
        (form.dataset.lNeed || "Subject") + ": " + v("need"),
        "",
        v("message")
      ];
      var href = "mailto:" + mail +
        "?subject=" + encodeURIComponent(betreff) +
        "&body=" + encodeURIComponent(zeilen.join("\n"));
      if (hinweis) {
        var text = form.dataset.fallback || "";
        if (text) {
          hinweis.innerHTML = text.replace("{mail}", '<a href="mailto:' + mail + '">' + mail + "</a>");
          hinweis.setAttribute("role", "status");
        }
      }
      window.location.href = href;
    });
  }
})();
