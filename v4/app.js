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
    "v4-hero-photo": "hero",
    "v4-projekcija-photo": "projekcija",
    "v4-komplet-photo": "komplet",
    "v4-ekipa-photo": "ekipa"
  };
  Object.keys(photos).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = window.MINDGLOW_PHOTO(photos[id]);
  });

  // 3 koraki
  var stepsEl = document.getElementById("v4-steps");
  if (stepsEl) {
    stepsEl.innerHTML = D.kakoDeluje
      .map(function (s, i) {
        return '<li><span class="e-num">' + (i + 1) + ".</span><h3>" + s.naslov + "</h3><p>" + s.opis + "</p></li>";
      })
      .join("");
  }

  // Kolo misli (rimske številke za knjižni občutek)
  var roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  var idx = 0;
  var numEl = document.getElementById("v4-wheel-num");
  var quoteEl = document.getElementById("v4-wheel-quote");
  var countEl = document.getElementById("v4-wheel-count");
  var dotsEl = document.getElementById("v4-wheel-dots");

  if (dotsEl) {
    dotsEl.innerHTML = roman
      .map(function (r, i) {
        return '<button type="button" class="print-dot" role="tab" data-dot="' + i + '" title="' + D.misli[i] + '" aria-selected="' + (i === 0 ? "true" : "false") + '">' + r + "</button>";
      })
      .join("");
    dotsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-dot]");
      if (!btn) return;
      idx = Number(btn.getAttribute("data-dot"));
      renderWheel();
    });
  }

  function renderWheel() {
    if (!quoteEl || !numEl || !countEl) return;
    numEl.textContent = (roman[idx] || idx + 1) + " / XII";
    quoteEl.textContent = "»" + D.misli[idx] + "«";
    countEl.textContent = String(idx + 1).padStart(2, "0") + " od " + D.misli.length;
    if (dotsEl) {
      dotsEl.querySelectorAll("[data-dot]").forEach(function (b, i) {
        b.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }
  }

  function step(delta) {
    idx = (idx + delta + D.misli.length) % D.misli.length;
    renderWheel();
  }

  var prevBtn = document.getElementById("v4-prev");
  var nextBtn = document.getElementById("v4-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

  var box = document.getElementById("v4-wheel-box");
  if (box) {
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "Home") { e.preventDefault(); idx = 0; renderWheel(); }
      if (e.key === "End") { e.preventDefault(); idx = D.misli.length - 1; renderWheel(); }
    });
  }
  renderWheel();

  // Napiši svojo misel
  var cIn = document.getElementById("v4-custom-input");
  var cOut = document.getElementById("v4-custom-output");
  var cCnt = document.getElementById("v4-char-count");
  var cClear = document.getElementById("v4-clear-custom");
  if (cIn && cOut && cCnt) {
    cIn.placeholder = D.mojaMisel.placeholder;
    function syncCustom() {
      var val = cIn.value.slice(0, D.mojaMisel.maxZnakov);
      cCnt.textContent = val.length + " / " + D.mojaMisel.maxZnakov;
      cOut.textContent = val.trim() ? val : D.mojaMisel.privzetaMisel;
      if (cClear) cClear.hidden = val.length === 0;
    }
    cIn.addEventListener("input", syncCustom);
    if (cClear) {
      cClear.addEventListener("click", function () {
        cIn.value = "";
        syncCustom();
        cIn.focus();
      });
    }
    syncCustom();
  }

  // Komplet
  var kitEl = document.getElementById("v4-kit-list");
  if (kitEl) {
    kitEl.innerHTML = D.komplet.postavke
      .map(function (p) { return "<li><strong>" + p.ime + "</strong><span>" + p.opis + "</span></li>"; })
      .join("");
  }

  // Ekipa
  var teamEl = document.getElementById("v4-team");
  if (teamEl) {
    teamEl.innerHTML = D.oNas.ekipa
      .map(function (m) { return "<div><dt>" + m.ime + "</dt><dd>" + m.vloga + "</dd></div>"; })
      .join("");
  }

  // FAQ
  var faqEl = document.getElementById("v4-faq");
  if (faqEl) {
    faqEl.innerHTML = D.vprasanja
      .map(function (item, i) {
        return "<details" + (i === 0 ? " open" : "") + "><summary>" + item.v + "</summary><p>" + item.o + "</p></details>";
      })
      .join("");
  }

  // Obrazec
  var imeIn = document.getElementById("v4-ime");
  var emailIn = document.getElementById("v4-email");
  if (imeIn) imeIn.placeholder = D.obrazec.imePlaceholder;
  if (emailIn) emailIn.placeholder = D.obrazec.emailPlaceholder;
  window.MINDGLOW_FORM(document.getElementById("v4-form"), document.getElementById("v4-form-status"));
})();
