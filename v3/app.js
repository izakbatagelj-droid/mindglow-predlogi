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
    "v3-hero-photo": "hero",
    "v3-projekcija-photo": "projekcija",
    "v3-komplet-photo": "komplet",
    "v3-ekipa-photo": "ekipa"
  };
  Object.keys(photos).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = window.MINDGLOW_PHOTO(photos[id]);
  });

  // 3 koraki
  var stepsEl = document.getElementById("v3-steps");
  if (stepsEl) {
    stepsEl.innerHTML = D.kakoDeluje
      .map(function (s) {
        return '<li><span class="ms-num">KORAK ' + s.stevilka + "</span><h3>" + s.naslov + "</h3><p>" + s.opis + "</p></li>";
      })
      .join("");
  }

  // Potek sestavljanja
  var asmEl = document.getElementById("v3-assembly");
  if (asmEl) {
    asmEl.innerHTML = D.korakiSestavljanja
      .map(function (k) {
        return "<li><span>" + k.st + "</span><div><strong>" + k.del + "</strong>" + k.opis + "</div></li>";
      })
      .join("");
  }

  // Kolo z 12 okenci + tehnični SVG diagram
  var idx = 0;
  var svgAngle = 0;
  var metaEl = document.getElementById("v3-slot-meta");
  var quoteEl = document.getElementById("v3-slot-quote");
  var gridEl = document.getElementById("v3-slot-grid");
  var svgRotor = document.getElementById("v3-svg-rotor");

  if (gridEl) {
    gridEl.innerHTML = D.misli
      .map(function (m, i) {
        var num = String(i + 1).padStart(2, "0");
        return (
          '<button type="button" class="slot-btn" role="tab" data-slot="' + i + '" aria-selected="' + (i === 0 ? "true" : "false") + '">' +
          '<span class="slot-btn__num">' + num + "</span>" +
          '<span class="slot-btn__txt">' + m + "</span>" +
          "</button>"
        );
      })
      .join("");

    gridEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-slot]");
      if (!btn) return;
      idx = Number(btn.getAttribute("data-slot"));
      svgAngle = -idx * 30;
      renderWheel();
    });
  }

  function renderWheel() {
    if (!metaEl || !quoteEl) return;
    var deg = idx * 30;
    metaEl.textContent = "OKENCE " + String(idx + 1).padStart(2, "0") + " / " + D.misli.length + " · KOT " + deg + "°";
    quoteEl.textContent = "»" + D.misli[idx] + "«";
    if (svgRotor) {
      svgRotor.style.transform = "rotate(" + svgAngle + "deg)";
    }
    if (gridEl) {
      gridEl.querySelectorAll("[data-slot]").forEach(function (b, i) {
        b.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }
  }

  function step(delta) {
    idx = (idx + delta + D.misli.length) % D.misli.length;
    svgAngle -= delta * 30;
    renderWheel();
  }

  var prevBtn = document.getElementById("v3-prev");
  var nextBtn = document.getElementById("v3-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

  var wrapEl = document.getElementById("v3-wheel-wrap");
  if (wrapEl) {
    wrapEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
    });
  }
  renderWheel();

  // Tabela delov
  var tbody = document.getElementById("v3-parts-body");
  if (tbody) {
    tbody.innerHTML = D.komplet.postavke
      .map(function (p) {
        return "<tr><td>" + p.oznaka + "</td><td><strong>" + p.ime + "</strong></td><td>" + p.opis + "</td></tr>";
      })
      .join("");
  }

  // Napiši svojo misel + izostritev projekcijske cevi
  var cIn = document.getElementById("v3-custom-input");
  var cOut = document.getElementById("v3-custom-output");
  var cCnt = document.getElementById("v3-char-count");
  var cClear = document.getElementById("v3-clear-custom");
  var focusRange = document.getElementById("v3-focus-range");
  var focusLabel = document.getElementById("v3-focus-label");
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
    if (focusRange && focusLabel) {
      focusRange.addEventListener("input", function () {
        var v = Math.abs(Number(focusRange.value));
        var blur = (v * 0.35).toFixed(2);
        cOut.style.filter = v === 0 ? "none" : "blur(" + blur + "px)";
        focusLabel.textContent = v === 0 ? "ostro" : v <= 4 ? "rahlo mehko" : "neizostreno";
      });
    }
    syncCustom();
  }

  // Ekipa
  var teamEl = document.getElementById("v3-team");
  if (teamEl) {
    teamEl.innerHTML = D.oNas.ekipa
      .map(function (m) { return "<div><dt>" + m.ime + "</dt><dd>" + m.vloga + "</dd></div>"; })
      .join("");
  }

  // FAQ
  var faqEl = document.getElementById("v3-faq");
  if (faqEl) {
    faqEl.innerHTML = D.vprasanja
      .map(function (item, i) {
        return "<details" + (i === 0 ? " open" : "") + "><summary>" + item.v + "</summary><p>" + item.o + "</p></details>";
      })
      .join("");
  }

  // Obrazec
  var imeIn = document.getElementById("v3-ime");
  var emailIn = document.getElementById("v3-email");
  if (imeIn) imeIn.placeholder = D.obrazec.imePlaceholder;
  if (emailIn) emailIn.placeholder = D.obrazec.emailPlaceholder;
  window.MINDGLOW_FORM(document.getElementById("v3-form"), document.getElementById("v3-form-status"));
})();
