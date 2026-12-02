(function () {
  // ÄNDRA HÄR: er riktiga e-postadress
  var EMAIL = "synlig.uf1@gmail.com";

  // Mobilmeny: öppna/stäng
  var nav = document.getElementById("nav");
  var btn = document.getElementById("menu-btn");
  var iOpen = btn.querySelector(".i-open");
  var iClose = btn.querySelector(".i-close");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
    iOpen.style.display = open ? "none" : "";
    iClose.style.display = open ? "" : "none";
  }
  btn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  document.querySelectorAll("#nav-links a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 720) setMenu(false); });

  // Menyn krymper lite när man scrollar
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  // Saker tonar in när de syns på skärmen
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // Kontaktformulär: kollar fälten och öppnar mejlprogrammet
  var form = document.getElementById("contact-form");
  var msg = document.getElementById("form-msg");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var namn = (d.get("namn") || "").trim();
    var epost = (d.get("epost") || "").trim();
    var text = (d.get("meddelande") || "").trim();
    if (!namn || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(epost) || !text) {
      msg.textContent = "Fyll i namn, en giltig e-postadress och ett meddelande.";
      msg.classList.add("show");
      return;
    }
    var subject = "Förfrågan från " + namn + (d.get("foretag") ? " (" + d.get("foretag") + ")" : "");
    var body = text + "\n\n" + namn + "\n" + epost;
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    msg.textContent = "Tack! Ditt mejlprogram öppnas – tryck på skicka där.";
    msg.classList.add("show");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
