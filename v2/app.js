(function () {
  var D = window.MINDGLOW;
  if (!D) return;

  function getPath(obj, path) {
    return path.split(".").reduce(function (acc, k) {
      return acc && acc[k];
    }, obj);
  }

  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var val = getPath(D, el.getAttribute("data-bind"));
    if (typeof val === "string") el.textContent = val;
  });

  // Foto okviri
  var photos = {
    "v2-hero-photo": "hero",
    "v2-projekcija-photo": "projekcija",
    "v2-komplet-photo": "komplet",
    "v2-ekipa-photo": "ekipa"
  };
  Object.keys(photos).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = window.MINDGLOW_PHOTO(photos[id]);
  });

  // Interaktivna stena s kolesom (klik, poteg, tipkovnica)
  var idx = 0;
  var stage = document.getElementById("v2-wall-stage");
  var spot = document.getElementById("v2-spotlight");
  var quoteEl = document.getElementById("v2-quote");
  var indexEl = document.getElementById("v2-index");
  var notchesEl = document.getElementById("v2-notches");

  if (notchesEl) {
    var nHtml = "";
    for (var i = 0; i < D.misli.length; i++) {
      nHtml += '<span data-idx="' + i + '"></span>';
    }
    notchesEl.innerHTML = nHtml;
  }

  function renderSpot(pulse) {
    if (!quoteEl || !indexEl) return;
    quoteEl.textContent = "»" + D.misli[idx] + "«";
    indexEl.textContent = String(idx + 1).padStart(2, "0") + " / " + D.misli.length;
    if (notchesEl) {
      notchesEl.querySelectorAll("span").forEach(function (s, i) {
        s.classList.toggle("is-active", i === idx);
      });
      var shift = (idx - 5.5) * -6;
      notchesEl.style.transform = "translateX(" + shift + "px)";
    }
    if (pulse && spot) {
      spot.classList.add("is-click");
      setTimeout(function () { spot.classList.remove("is-click"); }, 140);
    }
  }

  function step(delta) {
    idx = (idx + delta + D.misli.length) % D.misli.length;
    renderSpot(true);
  }

  var prevBtn = document.getElementById("v2-prev");
  var nextBtn = document.getElementById("v2-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

  if (stage) {
    var dragStartX = null;
    var dragged = false;
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    stage.addEventListener("pointerdown", function (e) {
      dragStartX = e.clientX;
      dragged = false;
    });

    stage.addEventListener("pointermove", function (e) {
      if (dragStartX === null || !spot || reducedMotion) return;
      var dx = Math.max(-24, Math.min(24, (e.clientX - dragStartX) * 0.35));
      spot.style.transform = "translateX(" + dx + "px)";
    });

    function endDrag(clientX) {
      if (dragStartX === null) return;
      var dx = clientX - dragStartX;
      dragStartX = null;
      if (spot) spot.style.transform = "";
      if (Math.abs(dx) > 36) {
        dragged = true;
        step(dx < 0 ? 1 : -1);
      } else if (!dragged) {
        step(1);
      }
    }

    stage.addEventListener("pointerup", function (e) { endDrag(e.clientX); });
    stage.addEventListener("pointercancel", function () {
      dragStartX = null;
      if (spot) spot.style.transform = "";
    });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        idx = 0;
        renderSpot(true);
      } else if (e.key === "End") {
        e.preventDefault();
        idx = D.misli.length - 1;
        renderSpot(true);
      }
    });
  }
  renderSpot(false);

  // Napiši svojo misel
  var customIn = document.getElementById("v2-custom-input");
  var customOut = document.getElementById("v2-custom-output");
  var customCnt = document.getElementById("v2-char-count");
  if (customIn && customOut && customCnt) {
    customIn.placeholder = D.mojaMisel.placeholder;
    function syncCustom() {
      var val = customIn.value.slice(0, D.mojaMisel.maxZnakov);
      customCnt.textContent = val.length + " / " + D.mojaMisel.maxZnakov;
      customOut.textContent = val.trim() ? val : D.mojaMisel.privzetaMisel;
    }
    customIn.addEventListener("input", syncCustom);
    syncCustom();

    var projectBtn = document.getElementById("v2-project-main");
    if (projectBtn && quoteEl && indexEl) {
      projectBtn.addEventListener("click", function () {
        var val = customIn.value.trim() || D.mojaMisel.privzetaMisel;
        quoteEl.textContent = "»" + val + "«";
        indexEl.textContent = "TVOJA MISEL";
        var stena = document.getElementById("stena");
        if (stena) stena.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  // Kako deluje
  var stepsEl = document.getElementById("v2-steps");
  if (stepsEl) {
    stepsEl.innerHTML = D.kakoDeluje
      .map(function (s) {
        return '<li><span class="step-num">' + s.stevilka + "</span><h3>" + s.naslov + "</h3><p>" + s.opis + "</p></li>";
      })
      .join("");
  }

  // Komplet
  var kitEl = document.getElementById("v2-kit-list");
  if (kitEl) {
    kitEl.innerHTML = D.komplet.postavke
      .map(function (p) {
        return '<li><span class="k-idx">' + p.oznaka + "</span><div><strong>" + p.ime + "</strong><span>" + p.opis + "</span></div></li>";
      })
      .join("");
  }

  // Ekipa
  var teamEl = document.getElementById("v2-team");
  if (teamEl) {
    teamEl.innerHTML = D.oNas.ekipa
      .map(function (m) { return "<div><dt>" + m.ime + "</dt><dd>" + m.vloga + "</dd></div>"; })
      .join("");
  }

  // FAQ
  var faqEl = document.getElementById("v2-faq");
  if (faqEl) {
    faqEl.innerHTML = D.vprasanja
      .map(function (item, i) {
        return "<details" + (i === 0 ? " open" : "") + "><summary>" + item.v + "</summary><p>" + item.o + "</p></details>";
      })
      .join("");
  }

  // Obrazec
  var imeIn = document.getElementById("v2-ime");
  var emailIn = document.getElementById("v2-email");
  if (imeIn) imeIn.placeholder = D.obrazec.imePlaceholder;
  if (emailIn) emailIn.placeholder = D.obrazec.emailPlaceholder;
  window.MINDGLOW_FORM(document.getElementById("v2-form"), document.getElementById("v2-form-status"));
})();
