/*
 * ============================================================================
 * MindGlow — skupna besedila in nastavitve za vse 4 predloge (v1, v2, v3, v4)
 * ============================================================================
 * Tukaj na enem mestu urejaš besedila, podatke, misli in nastavitve obrazca.
 * Sprememba v tej datoteki se samodejno pozna na vseh 4 verzijah strani.
 */

window.MINDGLOW = {
  // --------------------------------------------------------------------------
  // NASTAVITVE (ko imaš podatke, zamenjaj vrednosti v narekovajih)
  // --------------------------------------------------------------------------
  nastavitve: {
    // Naslov za pošiljanje obrazca »Obvesti me« (npr. Formspree ali lasten URL).
    // Dokler je prazen (""), obrazec pošteno pove, da še ne deluje,
    // in podatkov nikamor ne pošilja niti ne shranjuje.
    naslovObrazca: "",

    // Oznake podatkov, ki še niso določeni
    cena: "[CENA]",
    enaslov: "[E-NASLOV]",
    instagram: "[INSTAGRAM]",
    datumIzida: "[DATUM]",
    videoNavodilaUrl: "" // Ko bo video za sestavljanje na spletu, vpiši URL
  },

  // --------------------------------------------------------------------------
  // OSNOVNI PODATKI O ZNAMKI IN IZDELKU
  // --------------------------------------------------------------------------
  znamka: {
    ime: "MindGlow",
    kratekStavek:
      "Majhen namizni projektor v videzu orehovega lesa, ki vsako jutro na steno ali strop posveti eno misel. Brez telefona, brez aplikacije in brez zaslona.",
    podnaslov: "Ena misel na steni. En klik z roko.",
    statusRazvoja:
      "Izdelek še razvijava in preizkušava, zato še ni naprodaj. Predvidena cena: [CENA].",
    mere: "približno 10 × 10 cm",
    napajanje: "Topla LED na USB-kabel s stikalom"
  },

  // --------------------------------------------------------------------------
  // KAKO DELUJE (3 KORAKI)
  // --------------------------------------------------------------------------
  kakoDeluje: [
    {
      stevilka: "01",
      naslov: "Sestaviš ga sam",
      opis: "V kompletu so oštevilčeni deli, ki jih sestaviš po videu brez lepila in brez orodja. Svetlobni modul in projekcijsko cev z lečo sestaviva midva vnaprej, zato se ti z lečami in kablom ni treba ukvarjati."
    },
    {
      stevilka: "02",
      naslov: "Napišeš svoje misli",
      opis: "Na že izrezani prosojni foliji s priloženim tankim flomastrom zapišeš svoje misli (do 12 na eno kolo) ali uporabiš najine predloge."
    },
    {
      stevilka: "03",
      naslov: "Vsako jutro en klik",
      opis: "Projektor priklopiš na USB, s potegom cevi izostriš napis na steni ali stropu, nato pa kolo vsako jutro z roko zavrtiš za en klik."
    }
  ],

  // --------------------------------------------------------------------------
  // 12 PRIMEROV MISLI NA KOLESU
  // --------------------------------------------------------------------------
  misli: [
    "Zmoreš več, kot misliš.",
    "Danes bo dober dan.",
    "Verjemi vase.",
    "Korak za korakom.",
    "Tudi majhen korak šteje.",
    "Nov dan, nova priložnost.",
    "Danes se nasmehni.",
    "Ti si dovolj.",
    "Ne obupaj.",
    "Sanje so blizu.",
    "Svet je lepši s tabo.",
    "Hvala, da si tu."
  ],

  // --------------------------------------------------------------------------
  // INTERAKTIVNO POLJE »NAPIŠI SVOJO MISEL«
  // --------------------------------------------------------------------------
  mojaMisel: {
    naslov: "Napiši svojo misel",
    opis: "Preizkusi, kako bi tvoj stavek zasvetil na steni. Vpiši do 25 znakov.",
    placeholder: "Danes bom miren.",
    privzetaMisel: "Danes bo dober dan.",
    maxZnakov: 25,
    opomba: "Tvoj zapis ostane samo v tvojem brskalniku in se nikamor ne pošilja."
  },

  // --------------------------------------------------------------------------
  // KAJ JE V KOMPLETU
  // --------------------------------------------------------------------------
  komplet: {
    uvod: "MindGlow bo na voljo kot komplet za sestavljanje. Vsak del ima na notranji strani številko koraka in gre na svoje mesto samo na en način.",
    cenaOznaka: "Cena: [CENA] · Izdelek še razvijava, ni še naprodaj.",
    postavke: [
      {
        oznaka: "01",
        ime: "Ohišje v videzu orehovega lesa",
        opis: "3D-tiskano dno, štiri stene in pokrov (kocka približno 10 × 10 cm)."
      },
      {
        oznaka: "02",
        ime: "Že sestavljen svetlobni modul",
        opis: "Topla LED-svetilka z zbiralno lečo in USB-kablom s stikalom."
      },
      {
        oznaka: "03",
        ime: "Že sestavljena projekcijska cev",
        opis: "Cev z lečo, s katero izostriš napis na steni ali stropu."
      },
      {
        oznaka: "04",
        ime: "2 prazni kolesi z mislimi",
        opis: "Dve kolesi s po 12 okenci, obroča za folijo in kovinska os."
      },
      {
        oznaka: "05",
        ime: "Vse za pisanje lastnih misli",
        opis: "2 že izrezani prosojni foliji, papirnata predloga in tanek flomaster."
      },
      {
        oznaka: "06",
        ime: "Pritrdilni deli in rezerve",
        opis: "Nožice za projekcijo na steno ali strop, zaponki, vratca za menjavo kolesa ter manjši pritrdilni deli z rezervnimi kosi."
      },
      {
        oznaka: "07",
        ime: "Navodila za sestavljanje",
        opis: "Slikovni vodič in video po korakih — brez lepila in brez orodja."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // KRATEK PREGLED 14 KORAKOV SESTAVLJANJA (uporabljen zlasti v v3 Delavnica)
  // --------------------------------------------------------------------------
  korakiSestavljanja: [
    { st: "01", del: "Dno in sprednji nožici", opis: "Okrogli nožici z oznako 1 klikneta v dno ohišja." },
    { st: "02", del: "Leva in desna stena", opis: "Steni z oznakama 2 in 3 zdrsneta od zgoraj na rob dna." },
    { st: "03", del: "Sprednja in zadnja stena", opis: "Sprednja stena z luknjo za cev in zadnja z žlebom za kabel ter štirimi zadnjimi nožicami." },
    { st: "04", del: "Optika in mehanizem", opis: "Že sestavljen svetlobni modul, jeziček zaskoka, puša, projekcijska cev in objemka." },
    { st: "05", del: "Pokrov, kolo in zaponki", opis: "Položiš pokrov, vstaviš kolo z osjo, zapreš vratca in zakleneš z obema zaponkama." }
  ],

  // --------------------------------------------------------------------------
  // O NAS
  // --------------------------------------------------------------------------
  oNas: {
    naslov: "O naju",
    uvod: "Sva dijaško podjetje dveh dijakov SERŠ Maribor v programu JA Slovenija.",
    zgodba:
      "MindGlow sva začela razvijati, ker sva si zjutraj na nočni omarici želela nekaj mirnega in toplega — brez še enega zaslona in brez telefona v roki. Ohišje, kolo na klik in celoten komplet za sestavljanje razvijava sama, proizvodnjo pa delava skupaj. Izdelek še izpopolnjujeva, zato še ni naprodaj.",
    ekipa: [
      {
        ime: "Izak Batagelj",
        vloga: "direktor, marketing, proizvodnja"
      },
      {
        ime: "Žan Žižek",
        vloga: "finance, nabava, proizvodnja"
      }
    ],
    sola: "SERŠ Maribor · program JA Slovenija"
  },

  // --------------------------------------------------------------------------
  // POGOSTA VPRAŠANJA
  // --------------------------------------------------------------------------
  vprasanja: [
    {
      v: "Kdaj bo MindGlow naprodaj in kolikšna bo cena?",
      o: "Izdelek še razvijava in testirava, zato še ni naprodaj. Predviden začetek prodaje je [DATUM], cena pa bo [CENA]. Ko bo komplet pripravljen, bova obvestila vse, ki se boste vpisali na seznam."
    },
    {
      v: "Ali za sestavljanje potrebujem lepilo ali orodje?",
      o: "Ne. Komplet sestaviš brez lepila in brez orodja po videu in priloženih navodilih. Vsak del ima na notranji strani številko koraka in gre na svoje mesto samo na en način. Svetlobni modul z LED in projekcijsko cev z lečo sestaviva midva že vnaprej."
    },
    {
      v: "Ali projektor sveti samo na steno?",
      o: "Projektor lahko postaviš na dva načina: na sprednjih dveh nožicah je rahlo nagnjen navzgor in sveti na steno, če pa ga postaviš na štiri zadnje nožice, sveti naravnost na strop. Sliko izostriš s potegom projekcijske cevi."
    },
    {
      v: "Kako napišem in zamenjam svoje misli?",
      o: "V kompletu dobiš 2 prazni kolesi, 2 že izrezani prosojni foliji, papirnato predlogo in tanek flomaster. Na vsako kolo napišeš do 12 kratkih misli. Kolo pozneje zamenjaš skozi vratca na vrhu brez razstavljanja ohišja (ko je lučka ugasnjena vsaj 5 minut)."
    },
    {
      v: "Ali MindGlow potrebuje telefon, aplikacijo ali baterije?",
      o: "Ne. Nima zaslona, aplikacije ali brezžične povezave. Priklopiš ga v običajen USB-priključek, prižgeš s stikalom na kablu in kolo zavrtiš z roko."
    },
    {
      v: "Iz kakšnega materiala je narejen?",
      o: "Ohišje je 3D-tiskano v videzu orehovega lesa, prožni pritrdilni deli (nožice, zaponki, objemka) pa so iz trpežnega 3D-tiskanega materiala, da spoji zanesljivo držijo."
    }
  ],

  // --------------------------------------------------------------------------
  // OBRAZEC »OBVESTI ME, KO BO NA VOLJO«
  // --------------------------------------------------------------------------
  obrazec: {
    naslov: "Obvesti me, ko bo na voljo",
    uvod: "Izdelek še razvijava. Pusti svoje ime in e-naslov, pa ti javiva, ko bo MindGlow pripravljen.",
    imeLabel: "Ime",
    imePlaceholder: "Tvoje ime",
    emailLabel: "E-naslov",
    emailPlaceholder: "ime@primer.si",
    soglasje:
      "Strinjam se, da mi MindGlow enkrat pošlje obvestilo, ko bo izdelek na voljo. Podatkov ne deliva naprej.",
    gumb: "Obvesti me",
    niPovezanSporocilo:
      "Obrazec še ni povezan, zato tvoji podatki niso bili nikamor poslani niti shranjeni. Ko odpreva prijave, bova to objavila na [INSTAGRAM] ali pa nama piši na [E-NASLOV].",
    opombaBrezPovezave:
      "Opomba: obrazec je trenutno v pripravi in še ne pošilja podatkov.",
    napakaPolja: "Vpiši ime, veljaven e-naslov in potrdi soglasje."
  },

  // --------------------------------------------------------------------------
  // NOGA IN ZASEBNOST
  // --------------------------------------------------------------------------
  noga: {
    opomba: "MindGlow · dijaško podjetje SERŠ Maribor (JA Slovenija) · Predlog spletne strani",
    kontakt: "Kontakt: [E-NASLOV] · Instagram: [INSTAGRAM]",
    zasebnostOznaka: "Zasebnost",
    pregledOznaka: "Vse 4 predloge"
  },

  zasebnost: {
    naslov: "Zasebnost",
    uvod: "Ta stran je predlog spletne strani za dijaško podjetje MindGlow (SERŠ Maribor, program JA Slovenija). Spoštujeva tvojo zasebnost.",
    tocke: [
      {
        naslov: "Brez piškotkov in sledilnikov",
        besedilo: "Stran ne uporablja piškotkov, analitike, oglasnih skript ali zunanjih sledilnikov. Tudi pisave so shranjene lokalno."
      },
      {
        naslov: "Polje »Napiši svojo misel«",
        besedilo: "Besedilo, ki ga vpišeš v predogled na steni, se obdela samo v tvojem brskalniku. Nikamor se ne pošilja in se po zaprtju strani izbriše."
      },
      {
        naslov: "Obrazec »Obvesti me, ko bo na voljo«",
        besedilo: "Obrazec trenutno še ni povezan s strežnikom, zato se vneseni podatki nikamor ne pošiljajo niti ne shranjujejo. Ko bo obrazec aktiven, bova tukaj jasno zapisala upravljavca, namen hrambe in način izbrisa podatkov."
      },
      {
        naslov: "Kontakt",
        besedilo: "Za vsa vprašanja glede zasebnosti ali projekta nama lahko pišeš na [E-NASLOV]."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // OKVIRI ZA FOTOGRAFIJE (sliko dodaš tako, da datoteko shraniš v mapo assets/)
  // --------------------------------------------------------------------------
  slike: {
    hero: {
      datoteka: "../assets/projektor-omarica.jpg",
      napis: "[FOTO: projektor na nočni omarici, 4:5]",
      razmerje: "4 / 5",
      alt: "Projektor MindGlow na nočni omarici v topli svetlobi"
    },
    projekcija: {
      datoteka: "../assets/projekcija-stena.jpg",
      napis: "[FOTO: topla misel projicirana na steno v mraku, 16:10]",
      razmerje: "16 / 10",
      alt: "Projekcija tople misli na steni v zatemnjeni sobi"
    },
    komplet: {
      datoteka: "../assets/komplet-deli.jpg",
      napis: "[FOTO: razstavljen komplet in 2 prazni kolesi na mizi, 4:3]",
      razmerje: "4 / 3",
      alt: "Razstavljeni deli kompleta MindGlow in prazni kolesi na delovni mizi"
    },
    ekipa: {
      datoteka: "../assets/izak-in-zan.jpg",
      napis: "[FOTO: Izak in Žan ob prototipu v delavnici, 4:3]",
      razmerje: "4 / 3",
      alt: "Izak Batagelj in Žan Žižek ob razvoju projektorja MindGlow"
    }
  }
};

/*
 * Pomožna funkcija za obrazec »Obvesti me« (skupna vsem 4 verzijam).
 * Če je naslovObrazca prazen, podatkov nikamor ne pošilja in jih ne shranjuje.
 */
window.MINDGLOW_FORM = function initMindGlowForm(formEl, statusEl) {
  if (!formEl || !statusEl) return;
  var cfg = window.MINDGLOW.nastavitve;
  var txt = window.MINDGLOW.obrazec;
  var imeInput = formEl.querySelector('[name="ime"]');
  var emailInput = formEl.querySelector('[name="email"]');
  var soglasjeInput = formEl.querySelector('[name="soglasje"]');

  [imeInput, emailInput, soglasjeInput].forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", function () { el.removeAttribute("aria-invalid"); });
    el.addEventListener("change", function () { el.removeAttribute("aria-invalid"); });
  });

  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    var ime = (imeInput?.value || "").trim();
    var email = (emailInput?.value || "").trim();
    var soglasje = Boolean(soglasjeInput?.checked);

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var firstBad = null;

    if (!ime) {
      imeInput?.setAttribute("aria-invalid", "true");
      firstBad = firstBad || imeInput;
    }
    if (!emailOk) {
      emailInput?.setAttribute("aria-invalid", "true");
      firstBad = firstBad || emailInput;
    }
    if (!soglasje) {
      soglasjeInput?.setAttribute("aria-invalid", "true");
      firstBad = firstBad || soglasjeInput;
    }

    if (firstBad) {
      statusEl.textContent = txt.napakaPolja;
      statusEl.dataset.state = "error";
      statusEl.hidden = false;
      firstBad.focus();
      return;
    }

    if (!cfg.naslovObrazca) {
      statusEl.textContent = txt.niPovezanSporocilo;
      statusEl.dataset.state = "info";
      statusEl.hidden = false;
      // Podatkov nikamor ne pošiljamo niti ne shranjujemo.
      return;
    }

    // Ko bo naslovObrazca nastavljen v content.js, obrazec pošlje zahtevek.
    statusEl.textContent = "Pošiljam …";
    statusEl.dataset.state = "info";
    statusEl.hidden = false;

    fetch(cfg.naslovObrazca, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ime: ime, email: email, soglasje: true })
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        statusEl.textContent = "Hvala! Zabeležila sva tvoj e-naslov in ti javiva, ko bo MindGlow na voljo.";
        statusEl.dataset.state = "ok";
        formEl.reset();
      })
      .catch(function () {
        statusEl.textContent = "Pošiljanje žal ni uspelo. Poskusi znova ali nama piši na " + cfg.enaslov + ".";
        statusEl.dataset.state = "error";
      });
  });
};

/*
 * Pomožna funkcija za prazne foto-okvire:
 * Ko datoteko shraniš v mapo assets/, se samodejno prikaže namesto napisa.
 */
window.MINDGLOW_PHOTO = function renderPhotoFrame(key, extraClass) {
  var item = window.MINDGLOW.slike[key];
  if (!item) return "";
  var fileName = item.datoteka.replace("../", "");
  var loadingAttr = key === "hero" ? "eager" : "lazy";
  return (
    '<figure class="photo-frame ' + (extraClass || "") + '" style="--photo-ratio:' + item.razmerje + '">' +
      '<img class="photo-frame__img" src="' + item.datoteka + '" alt="' + item.alt + '" loading="' + loadingAttr + '" decoding="async" onload="this.closest(\'.photo-frame\').classList.add(\'has-photo\')" onerror="this.remove()">' +
      '<figcaption class="photo-frame__placeholder">' +
        '<span class="photo-frame__label">' + item.napis + '</span>' +
        '<span class="photo-frame__hint">' + fileName + '</span>' +
      '</figcaption>' +
    '</figure>'
  );
};
