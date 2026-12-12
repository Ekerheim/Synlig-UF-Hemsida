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

  // Kontaktformulär: kollar fälten och skickar direkt till vår inkorg via FormSubmit
  var form = document.getElementById("contact-form");
  var msg = document.getElementById("form-msg");
  var submitBtn = form.querySelector('button[type="submit"]');
  function showMsg(text) {
    msg.textContent = text;
    msg.classList.add("show");
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var namn = (d.get("namn") || "").trim();
    var foretag = (d.get("foretag") || "").trim();
    var epost = (d.get("epost") || "").trim();
    var bransch = (d.get("bransch") || "").trim();
    var plattform = d.get("plattform") || "";
    var typ = d.get("typ") || "";
    var text = (d.get("meddelande") || "").trim();
    if (!namn || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(epost) || !foretag || !bransch || !plattform || !typ) {
      showMsg("Fyll i namn, en giltig e-postadress, företag, bransch, plattform och typ av film.");
      return;
    }
    submitBtn.disabled = true;
    var btnText = submitBtn.textContent;
    submitBtn.textContent = "Skickar…";
    msg.classList.remove("show");

    fetch("https://formsubmit.co/ajax/" + EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        Namn: namn,
        "Företag": foretag,
        email: epost, // gör att "Svara" i mejlet går direkt till kunden
        Bransch: bransch,
        Plattform: plattform,
        "Typ av film": typ,
        Meddelande: text || "–",
        _subject: "Ny förfrågan: " + typ + " för " + plattform + " – " + foretag,
        _template: "table",
        _captcha: "false",
        _honey: d.get("_honey") || ""
      })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success === true || data.success === "true") {
          form.reset();
          showMsg("Tack! Vi har fått din förfrågan och hör av oss så snart vi kan.");
        } else {
          throw new Error(data.message || "Okänt fel");
        }
      })
      .catch(function () {
        showMsg("Något gick fel när förfrågan skulle skickas. Försök igen, eller mejla oss direkt på " + EMAIL + ".");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = btnText;
      });
  });

  // Showreel: spelas upp med ljud när man trycker på play-knappen
  var video = document.getElementById("showreel");
  var playBtn = document.getElementById("play-btn");
  if (video && playBtn) {
    var frame = video.closest(".viewfinder");
    function stopReel() {
      frame.classList.remove("playing", "loading");
      video.controls = false;
    }
    playBtn.addEventListener("click", function () {
      // Rutan förblir mörkblå tills videon faktiskt har laddat och börjar spela
      frame.classList.add("loading");
      if (video.currentTime > 0) video.currentTime = 0;
      var p = video.play();
      if (p && p.catch) p.catch(stopReel);
    });
    video.addEventListener("playing", function () {
      frame.classList.remove("loading");
      frame.classList.add("playing");
      video.controls = true;
    });
    video.addEventListener("ended", stopReel);
    video.addEventListener("error", stopReel);
  }

  // Vårt arbete: pilarna scrollar raden, och blir gråa vid början/slutet
  document.querySelectorAll(".case-group").forEach(function (group) {
    var row = group.querySelector(".case-row");
    var arrows = group.querySelectorAll(".case-arrow");
    if (!row || !arrows.length) return;
    function update() {
      var max = row.scrollWidth - row.clientWidth - 2;
      arrows[0].disabled = row.scrollLeft <= 2;
      arrows[1].disabled = row.scrollLeft >= max;
      group.querySelector(".case-nav").style.visibility = max > 0 ? "" : "hidden";
    }
    arrows.forEach(function (a) {
      a.addEventListener("click", function () {
        row.scrollBy({ left: Number(a.dataset.dir) * row.clientWidth * 0.8, behavior: "smooth" });
      });
    });
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
