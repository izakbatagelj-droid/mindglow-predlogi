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
  var photoTargets = {
    "v1-hero-photo": "hero",
    "v1-projekcija-photo": "projekcija",
    "v1-komplet-photo": "komplet",
    "v1-ekipa-photo": "ekipa"
  };
  Object.keys(photoTargets).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = window.MINDGLOW_PHOTO(photoTargets[id]);
  });

  // 3 koraki
  var stepsEl = document.getElementById("v1-steps");
  if (stepsEl) {
    stepsEl.innerHTML = D.kakoDeluje
      .map(function (s) {
        return (
          '<li class="step-item">' +
          '<span class="step-item__num">' + s.stevilka + "</span>" +
          "<h3>" + s.naslov + "</h3>" +
          "<p>" + s.opis + "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  // Kolo misli (kumulativni kot, da se pri prehodu 12 -> 1 ne odvije nazaj)
  var idx = 0;
  var angle = 0;
  var quoteEl = document.getElementById("v1-wheel-quote");
  var counterEl = document.getElementById("v1-wheel-index");
  var rotorEl = document.getElementById("v1-dial-rotor");
  var ticksEl = document.getElementById("v1-dial-ticks");
  var dialBtn = document.getElementById("v1-dial-btn");

  if (ticksEl) {
    var html = "";
    for (var i = 0; i < D.misli.length; i++) {
      html += '<span class="dial-tick' + (i === 0 ? " is-zero" : "") + '" style="transform:translateX(-50%) rotate(' + i * 30 + 'deg)"></span>';
    }
    ticksEl.innerHTML = html;
  }

  function renderWheel(animate) {
    if (!quoteEl || !counterEl) return;
    quoteEl.textContent = "»" + D.misli[idx] + "«";
    if (animate) {
      quoteEl.classList.add("is-turning");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          quoteEl.classList.remove("is-turning");
        });
      });
    }
    counterEl.textContent = String(idx + 1).padStart(2, "0") + " / " + D.misli.length;
    if (rotorEl) {
      rotorEl.style.transform = "rotate(" + angle + "deg)";
    }
  }

  function stepWheel(delta) {
    idx = (idx + delta + D.misli.length) % D.misli.length;
    angle -= delta * 30;
    renderWheel(true);
  }

  var prevBtn = document.getElementById("v1-prev");
  var nextBtn = document.getElementById("v1-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { stepWheel(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { stepWheel(1); });
  if (dialBtn) dialBtn.addEventListener("click", function () { stepWheel(1); });

  var wheelStage = document.querySelector(".wheel-stage");
  if (wheelStage) {
    wheelStage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); stepWheel(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepWheel(-1); }
    });
  }
  renderWheel(false);

  // Napiši svojo misel
  var customInput = document.getElementById("v1-custom-input");
  var customOutput = document.getElementById("v1-custom-output");
  var charCount = document.getElementById("v1-char-count");
  var clearBtn = document.getElementById("v1-clear-custom");
  if (customInput && customOutput && charCount) {
    customInput.placeholder = D.mojaMisel.placeholder;
    function updateCustom() {
      var val = customInput.value.slice(0, D.mojaMisel.maxZnakov);
      charCount.textContent = val.length + " / " + D.mojaMisel.maxZnakov;
      customOutput.textContent = val.trim() ? val : D.mojaMisel.privzetaMisel;
      if (clearBtn) clearBtn.hidden = val.length === 0;
    }
    customInput.addEventListener("input", updateCustom);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        customInput.value = "";
        updateCustom();
        customInput.focus();
      });
    }
    updateCustom();
  }

  // Komplet
  var kitEl = document.getElementById("v1-kit-list");
  if (kitEl) {
    kitEl.innerHTML = D.komplet.postavke
      .map(function (p) {
        return (
          '<li><span class="kit-list__num">' + p.oznaka + "</span><div><strong>" + p.ime + "</strong><span>" + p.opis + "</span></div></li>"
        );
      })
      .join("");
  }

  // Ekipa
  var teamEl = document.getElementById("v1-team");
  if (teamEl) {
    teamEl.innerHTML = D.oNas.ekipa
      .map(function (m) {
        return "<div><dt>" + m.ime + "</dt><dd>" + m.vloga + "</dd></div>";
      })
      .join("");
  }

  // FAQ
  var faqEl = document.getElementById("v1-faq");
  if (faqEl) {
    faqEl.innerHTML = D.vprasanja
      .map(function (item, i) {
        return "<details" + (i === 0 ? " open" : "") + "><summary>" + item.v + "</summary><p>" + item.o + "</p></details>";
      })
      .join("");
  }

  // Obrazec
  var imeInput = document.getElementById("v1-ime");
  var emailInput = document.getElementById("v1-email");
  if (imeInput) imeInput.placeholder = D.obrazec.imePlaceholder;
  if (emailInput) emailInput.placeholder = D.obrazec.emailPlaceholder;
  window.MINDGLOW_FORM(document.getElementById("v1-form"), document.getElementById("v1-form-status"));

  // Preklop glave iz nočne v jutranjo barvo in napredek zore med drsenjem
  var morningSection = document.getElementById("moja-misel");
  function syncHeaderTheme() {
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    document.documentElement.style.setProperty("--dawn-progress", p.toFixed(3));
    if (!morningSection) return;
    var rect = morningSection.getBoundingClientRect();
    document.body.classList.toggle("is-day", rect.top <= 84);
  }
  window.addEventListener("scroll", syncHeaderTheme, { passive: true });
  syncHeaderTheme();
})();
