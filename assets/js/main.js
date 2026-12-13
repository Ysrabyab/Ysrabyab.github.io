/* =========================================================
   Baybars Yardım — Engineering Portfolio
   assets/js/main.js
   Vanilla JS, no dependencies.
   Responsibilities:
     1) Turkish / English content switching (no runtime translation API)
     2) Mobile navigation (keyboard + accessibility aware)
     3) Active section highlighting
     4) Scroll reveal animation (respects prefers-reduced-motion)
     5) Header state and footer year
   Content is defined in index.html (Turkish by default) and burned in
   here for English. Add a key to both dictionaries when adding content.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. Bilingual content dictionary ---------- */
  var I18N = {
    tr: {
      "meta.title": "Baybars Yardım — Elektronik, Gömülü Sistemler ve Yazılım Portföyü",
      "meta.description": "Baybars Yardım'ın mühendislik portföyü: ESP32 tabanlı gömülü sistem projeleri, açık kaynak Arduino kütüphanesi, Python geliştirme, elektronik devre ve PCB tasarımı, İHA sistemleri araştırması.",

      "a11y.skip": "İçeriğe geç",

      "brand.role": "Elektronik · Gömülü Sistemler · Yazılım",

      "nav.aria": "Ana menü",
      "nav.home": "Ana Sayfa",
      "nav.about": "Hakkımda",
      "nav.projects": "Projeler",
      "nav.skills": "Yetkinlikler",
      "nav.contact": "İletişim",
      "nav.menu": "Menü",
      "nav.open": "Menüyü aç",
      "nav.close": "Menüyü kapat",
      "lang.aria": "Dil seçimi",

      "hero.eyebrow": "Bağımsız mühendislik ve Ar-Ge",
      "hero.title": "Mühendislik Fikirlerini Çalışan Sistemlere Dönüştürmek.",
      "hero.lead": "Baybars Yardım — elektronik, gömülü sistemler ve yazılım geliştirme odaklı, donanım ile yazılımı birlikte ele alan projeler yürütüyorum.",
      "hero.cta.projects": "Projeleri incele",
      "hero.cta.github": "GitHub profili",
      "hero.chips.aria": "Kullanılan teknolojiler",
      "chip.pcb": "PCB tasarımı",
      "hero.diagram": "Katmanlı sistem diyagramı: sensörler, mikrodenetleyici ve aktüatörler",
      "hero.caption": "Sensörden aktüatöre uzanan katmanlı bir yaklaşım: donanım, gömülü yazılım ve üst seviye kontrol.",

      "diagram.sensors": "Sensörler",
      "diagram.sensorsSub": "giriş / ölçüm",
      "diagram.io": "Arayüzler",
      "diagram.ioSub": "I²C · SPI · UART",
      "diagram.mcu": "ESP32",
      "diagram.mcuSub": "mikrodenetleyici",
      "diagram.mcuNote": "kontrol mantığı",
      "diagram.actuators": "Aktüatörler",
      "diagram.actuatorsSub": "çıkış / hareket",
      "diagram.drivers": "Sürücüler",
      "diagram.driversSub": "servo · röle · PWM",
      "diagram.host": "Python · PC",
      "diagram.hostSub": "veri / kontrol",

      "about.eyebrow": "Hakkımda",
      "about.title": "Donanım ve yazılımı birlikte ele alan bir mühendislik yaklaşımı",
      "about.p1": "Elektronik ve elektrik mühendisliği konularına ilgi duyuyorum; çalışmalarım ağırlıklı olarak gömülü sistem geliştirme, mikrodenetleyici tabanlı projeler ve Python programlama üzerine yoğunlaşıyor. Bir problemi ele alırken devre tarafındaki kararlarla yazılım tarafındaki kararları aynı bütünün parçaları olarak değerlendiriyorum.",
      "about.p2": "Projelerimi kendi araştırma ve geliştirme sürecim içinde yürütüyorum: donanım prototipleri kuruyor, gömülü yazılımı yazıyor ve sistemin sahada nasıl davrandığını test ederek ilerliyorum. Bazı projeler prototip ve geliştirme aşamasında; yalnızca yayına hazır olan çalışmaları tamamlanmış olarak sunuyorum.",
      "about.f1": "Elektronik ve elektrik mühendisliği ilgi alanları",
      "about.f2": "Gömülü sistem geliştirme ve Python programlama",
      "about.f3": "Mikrodenetleyici tabanlı projeler ve donanım–yazılım entegrasyonu",
      "about.f4": "Bağımsız araştırma ve geliştirme çalışmaları",
      "about.cardTitle": "Çalışma biçimi",
      "about.m1.k": "Odak",
      "about.m1.v": "Gömülü sistemler · elektronik · otomasyon",
      "about.m2.k": "Diller",
      "about.m2.v": "Python · C / C++ (Arduino ekosistemi)",
      "about.m3.k": "Platformlar",
      "about.m4.k": "Yaklaşım",
      "about.m4.v": "Prototiple, ölç, geliştir, belgele",
      "about.cardNote": "Bu portföy, geliştirme sürecindeki çalışmaları da şeffaf biçimde gösterir; her proje kartında mevcut durum bilgisi yer alır.",

      "projects.eyebrow": "Projeler",
      "projects.title": "Geliştirdiğim sistemler ve araştırma başlıkları",
      "projects.lead": "Aşağıdaki kartlar yayınlanmış, geliştirilmekte olan ve araştırma aşamasındaki çalışmaları içerir. Durum etiketleri her projenin gerçek durumunu gösterir.",
      "projects.tags.aria": "Kullanılan teknolojiler",
      "projects.note": "Geliştirme ve araştırma aşamasındaki başlıklar tamamlanmış ürün olarak sunulmaz; tamamlanan çalışmalar yayına alındıkça güncellenir.",

      "p1.status": "Yayında",
      "p1.meta": "Açık kaynak Arduino kütüphanesi · ESP32-C3",
      "p1.desc": "ESP32-C3 platformunda 1.47 inç LCD ekranın kullanımını kolaylaştırmayı amaçlayan, Arduino ekosistemi için hazırlanmış açık kaynak kütüphane.",
      "p1.alt": "ESP32-C3 üzerinde 1.47 inç LCD ekranın sürülmesini gösteren teknik yerleşim şeması",
      "p1.link": "Depoyu görüntüle",

      "p2.status": "Geliştirme / Prototip",
      "p2.meta": "Gömülü sistemler ve otomasyon · ESP32, Python, sensörler, RFID",
      "p2.title": "Akıllı Sera Sistemi",
      "p2.desc": "Sera koşullarının izlenmesi ve temel otomasyon görevlerinin yürütülmesine yönelik, prototip odaklı bir akıllı sera otomasyon projesi. Sensör verisi toplama, RFID tabanlı tanımlama ve Python tarafında veri işleme üzerine çalışılıyor.",
      "p2.alt": "Sera otomasyonu için sensör düğümleri ve kontrol birimini gösteren şema",
      "p2.link": "GitHub profilinde",
      "tag.sensors": "Sensörler",

      "p3.status": "Geliştirme",
      "p3.meta": "Elektronik ve İHA odaklı geliştirme · Arduino, nRF24L01, servo ve kumanda elektroniği",
      "p3.title": "RC Uçak Geliştirme",
      "p3.desc": "Uzaktan kumandalı bir uçak için kumanda–alıcı hattı, kanal yönetimi ve servo kontrol elektroniği üzerine yürütülen geliştirme çalışması.",
      "p3.alt": "RC uçak için kumanda, alıcı ve servo kanallarını gösteren bağlantı şeması",
      "p3.link": "GitHub profilinde",
      "tag.servo": "Servo kontrolü",
      "tag.electronics": "Elektronik",

      "p4.status": "Araştırma",
      "p4.meta": "Araştırma ve geliştirme · uçuş kontrolü, gömülü sistemler, konumlandırma, otonom sistemler",
      "p4.title": "İHA Sistemleri Araştırması",
      "p4.desc": "İnsansız hava araçlarında uçuş kontrolü, gömülü sistem mimarileri, konumlandırma yöntemleri ve otonom sistemler üzerine yürütülen araştırma başlıklarının derlendiği çalışma.",
      "p4.alt": "İHA araştırması için rota noktaları ve konum referanslarını gösteren koordinat şeması",
      "p4.link": "GitHub profilinde",
      "tag.uavsys": "İHA sistemleri",
      "tag.flightctl": "Uçuş kontrolü",
      "tag.control": "Kontrol sistemleri",
      "tag.autonomy": "Otonomi",

      "skills.eyebrow": "Yetkinlikler",
      "skills.title": "Teknik yetkinlikler ve gelişen ilgi alanları",
      "skills.lead": "Etkin olarak kullandığım çalışma alanları ile üzerinde gelişmeye devam ettiğim ilgi alanları ayrı biçimde işaretlenmiştir.",
      "skills.legend.core": "Etkin çalışma alanı",
      "skills.legend.focus": "Gelişmekte olan ilgi alanı",
      "skills.c1": "Programlama",
      "skills.c2": "Gömülü Sistemler",
      "skills.c3": "Elektronik",
      "skills.c4": "Mühendislik İlgi Alanları",
      "skills.python": "Python",
      "skills.cpp": "C / C++ (Arduino ekosistemi)",
      "skills.mcu": "Mikrodenetleyiciler",
      "skills.sensor": "Sensör entegrasyonu",
      "skills.circuit": "Elektronik devre tasarımı",
      "skills.pcb": "PCB tasarımı",
      "skills.proto": "Donanım prototipleme",
      "skills.uav": "İHA sistemleri",
      "skills.automation": "Endüstriyel otomasyon",
      "skills.control": "Kontrol sistemleri",
      "skills.robotics": "Robotik",
      "skills.note": "Bu liste kullanılan araç ve konu başlıklarını gösterir; herhangi bir kurum veya sertifika beyanı içermez.",

      "contact.eyebrow": "İletişim",
      "contact.title": "Projeler, iş birlikleri ve teknik sorular",
      "contact.lead": "Teknik konular, proje iş birlikleri veya sorular için aşağıdaki kanallardan ulaşabilirsiniz.",
      "contact.github.note": "Açık kaynak projeler ve kaynak kodu",
      "contact.email.title": "E-posta",
      "contact.email.note": "Yer tutucu adres — yayına almadan önce README'deki adımlarla güncelleyin.",
      "contact.channels.title": "Kanallar",
      "contact.channels.text": "GitHub üzerinden iletişim",
      "contact.channels.note": "Diğer iletişim kanalları hazır olduğunda bu bölüme eklenecektir.",

      "footer.aria": "Alt bilgi menüsü",
      "footer.role": "Elektronik · Gömülü sistemler · Yazılım geliştirme",
      "footer.repo": "Kaynak kodu",
      "footer.built": "GitHub Pages üzerinde yayınlanır"
    },

    en: {
      "meta.title": "Baybars Yardım — Electronics, Embedded Systems and Software Portfolio",
      "meta.description": "Engineering portfolio of Baybars Yardım: ESP32-based embedded systems projects, an open-source Arduino library, Python development, electronic circuit and PCB design, and UAV systems research.",

      "a11y.skip": "Skip to content",

      "brand.role": "Electronics · Embedded Systems · Software",

      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.menu": "Menu",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.aria": "Language selection",

      "hero.eyebrow": "Independent engineering and R&D",
      "hero.title": "Engineering Ideas Into Working Systems.",
      "hero.lead": "Baybars Yardım — I work on projects focused on electronics, embedded systems and software development, treating hardware and software as parts of the same system.",
      "hero.cta.projects": "Explore projects",
      "hero.cta.github": "GitHub profile",
      "hero.chips.aria": "Technologies used",
      "chip.pcb": "PCB design",
      "hero.diagram": "Layered system diagram: sensors, microcontroller and actuators",
      "hero.caption": "A layered approach from sensor to actuator: hardware, embedded software and host-level control.",

      "diagram.sensors": "Sensors",
      "diagram.sensorsSub": "input / measurement",
      "diagram.io": "Interfaces",
      "diagram.ioSub": "I²C · SPI · UART",
      "diagram.mcu": "ESP32",
      "diagram.mcuSub": "microcontroller",
      "diagram.mcuNote": "control logic",
      "diagram.actuators": "Actuators",
      "diagram.actuatorsSub": "output / motion",
      "diagram.drivers": "Drivers",
      "diagram.driversSub": "servo · relay · PWM",
      "diagram.host": "Python · PC",
      "diagram.hostSub": "data / control",

      "about.eyebrow": "About",
      "about.title": "An engineering approach that treats hardware and software together",
      "about.p1": "I am interested in electronics and electrical engineering; my work focuses mainly on embedded systems development, microcontroller-based projects and Python programming. When approaching a problem, I evaluate circuit-level decisions and software-level decisions as parts of the same whole.",
      "about.p2": "I carry out my projects within my own research and development process: building hardware prototypes, writing the embedded software, and testing how the system behaves in practice. Some projects are at prototype and development stage; only work that is ready for release is presented as completed.",
      "about.f1": "Electronics and electrical engineering interests",
      "about.f2": "Embedded systems development and Python programming",
      "about.f3": "Microcontroller-based projects and hardware–software integration",
      "about.f4": "Independent research and development work",
      "about.cardTitle": "Working approach",
      "about.m1.k": "Focus",
      "about.m1.v": "Embedded systems · electronics · automation",
      "about.m2.k": "Languages",
      "about.m2.v": "Python · C / C++ (Arduino ecosystem)",
      "about.m3.k": "Platforms",
      "about.m4.k": "Approach",
      "about.m4.v": "Prototype, measure, improve, document",
      "about.cardNote": "This portfolio also shows work in progress transparently; every project card states its current status.",

      "projects.eyebrow": "Projects",
      "projects.title": "Systems I am developing and research topics",
      "projects.lead": "The cards below cover published work, projects under development and research topics. Status labels reflect the actual state of each project.",
      "projects.tags.aria": "Technologies used",
      "projects.note": "Topics under development or research are not presented as finished products; completed work is updated as it is released.",

      "p1.status": "Published",
      "p1.meta": "Open-source Arduino library · ESP32-C3",
      "p1.desc": "An open-source library for the Arduino ecosystem, intended to make using a 1.47 inch LCD display on the ESP32-C3 platform easier.",
      "p1.alt": "Technical layout diagram showing a 1.47 inch LCD display driven by an ESP32-C3",
      "p1.link": "View repository",

      "p2.status": "Development / Prototype",
      "p2.meta": "Embedded systems and automation · ESP32, Python, sensors, RFID",
      "p2.title": "Smart Greenhouse System",
      "p2.desc": "A prototype-oriented smart greenhouse automation project aimed at monitoring greenhouse conditions and running basic automation tasks. Current work covers sensor data acquisition, RFID-based identification and data handling on the Python side.",
      "p2.alt": "Diagram showing sensor nodes and a control unit for greenhouse automation",
      "p2.link": "On GitHub profile",
      "tag.sensors": "Sensors",

      "p3.status": "Development",
      "p3.meta": "Electronics and UAV-related development · Arduino, nRF24L01, servos and control electronics",
      "p3.title": "RC Aircraft Development",
      "p3.desc": "Development work on the transmitter–receiver link, channel management and servo control electronics for a radio-controlled aircraft.",
      "p3.alt": "Wiring diagram showing transmitter, receiver and servo channels for an RC aircraft",
      "p3.link": "On GitHub profile",
      "tag.servo": "Servo control",
      "tag.electronics": "Electronics",

      "p4.status": "Research",
      "p4.meta": "Research and development · flight control, embedded systems, positioning, autonomous systems",
      "p4.title": "UAV Systems Research",
      "p4.desc": "A collection of research topics on flight control, embedded system architectures, positioning methods and autonomous systems for unmanned aerial vehicles.",
      "p4.alt": "Coordinate diagram showing waypoints and position references for UAV research",
      "p4.link": "On GitHub profile",
      "tag.uavsys": "UAV systems",
      "tag.flightctl": "Flight control",
      "tag.control": "Control systems",
      "tag.autonomy": "Autonomy",

      "skills.eyebrow": "Skills",
      "skills.title": "Technical skills and developing interests",
      "skills.lead": "Areas I actively work in are marked separately from interests I am still developing.",
      "skills.legend.core": "Active working area",
      "skills.legend.focus": "Developing interest",
      "skills.c1": "Programming",
      "skills.c2": "Embedded Systems",
      "skills.c3": "Electronics",
      "skills.c4": "Engineering Interests",
      "skills.python": "Python",
      "skills.cpp": "C / C++ (Arduino ecosystem)",
      "skills.mcu": "Microcontrollers",
      "skills.sensor": "Sensor integration",
      "skills.circuit": "Electronic circuit design",
      "skills.pcb": "PCB design",
      "skills.proto": "Hardware prototyping",
      "skills.uav": "UAV systems",
      "skills.automation": "Industrial automation",
      "skills.control": "Control systems",
      "skills.robotics": "Robotics",
      "skills.note": "This list shows tools and subject areas; it does not state any institutional certification.",

      "contact.eyebrow": "Contact",
      "contact.title": "Projects, collaboration and technical questions",
      "contact.lead": "You can reach me through the channels below for technical topics, project collaboration or questions.",
      "contact.github.note": "Open-source projects and source code",
      "contact.email.title": "Email",
      "contact.email.note": "Placeholder address — update it using the steps in the README before publishing.",
      "contact.channels.title": "Channels",
      "contact.channels.text": "Contact via GitHub",
      "contact.channels.note": "Further contact channels will be added here once they are available.",

      "footer.aria": "Footer navigation",
      "footer.role": "Electronics · Embedded systems · Software development",
      "footer.repo": "Source code",
      "footer.built": "Published on GitHub Pages"
    }
  };

  var SUPPORTED = ["tr", "en"];
  var STORAGE_KEY = "portfolio-lang";
  var DEFAULT_LANG = "tr";

  var html = document.documentElement;
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("primaryNav");
  var navToggle = document.getElementById("navToggle");
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(lang, key) {
    var dict = I18N[lang] || I18N[DEFAULT_LANG];
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  }

  /* ---------- Language ---------- */
  function storedLang() {
    var fromUrl = null;
    try {
      fromUrl = new URLSearchParams(window.location.search).get("lang");
    } catch (err) {
      fromUrl = null;
    }
    if (fromUrl && SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;

    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      saved = null;
    }
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;

    return DEFAULT_LANG;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyLanguage(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;

    html.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(lang, el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(lang, el.getAttribute("data-i18n-alt")));
    });

    var title = t(lang, "meta.title");
    var description = t(lang, "meta.description");
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', lang === "tr" ? "tr_TR" : "en_US");
    setMeta('meta[property="og:locale:alternate"]', lang === "tr" ? "en_US" : "tr_TR");
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    if (navToggle) syncNavToggleLabel();

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (err) {
        /* storage unavailable (private mode) — language still applies for this session */
      }
      try {
        var url = new URL(window.location.href);
        if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
        else url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      } catch (err) {
        /* ignore */
      }
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  /* ---------- Mobile navigation ---------- */
  function isNavOpen() {
    return !!nav && nav.classList.contains("is-open");
  }

  function syncNavToggleLabel() {
    if (!navToggle) return;
    navToggle.setAttribute("aria-label", t(html.getAttribute("lang"), isNavOpen() ? "nav.close" : "nav.open"));
  }

  function closeNav() {
    if (!nav) return;
    nav.classList.remove("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    syncNavToggleLabel();
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = !isNavOpen();
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      syncNavToggleLabel();
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isNavOpen()) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!isNavOpen()) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 880 && isNavOpen()) closeNav();
    });
  }

  /* ---------- Header state ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Active section highlight ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      activeObserver.observe(section);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Init ---------- */
  applyLanguage(storedLang(), false);
})();
