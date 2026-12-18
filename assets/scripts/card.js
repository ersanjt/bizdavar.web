(function () {
  var LOCALES = ["fa", "tr", "en", "ru", "ar"];
  var GEO_MAP = {
    TR: "tr",
    IR: "fa",
    RU: "ru", BY: "ru", KZ: "ru", KG: "ru", AM: "ru", AZ: "ru",
    AE: "ar", SA: "ar", QA: "ar", KW: "ar", BH: "ar", OM: "ar",
    EG: "ar", IQ: "ar", JO: "ar", LB: "ar", SY: "ar", YE: "ar",
    LY: "ar", MA: "ar", DZ: "ar", TN: "ar", PS: "ar", SD: "ar"
  };
  var current = {};
  var restoreTimer = 0;

  var COPY = {
    fa: {
      common: {
        eyebrow: "کارت ویزیت",
        save: "ذخیره در مخاطبین",
        share: "ارسال به روبه‌رو",
        shareCopy: "کپی لینک کارت",
        copied: "لینک کپی شد",
        copyFail: "کپی نشد",
        hint: "دوربین گوشی طرف مقابل را روی کد بگیرید تا کارت باز شود.",
        hintAlt: "اگر اشتراک نزدیک گوشی باز نشد، لینک کارت کپی می‌شود.",
        passTitle: "گوشی را مقابل این کد بگیرید",
        zoom: "بزرگ‌نمایی کد",
        dialogTitle: "دوربین را روی کد بگیرید",
        dialogBody: "فاصله را کم و زیاد کنید تا دوربین گوشی مقابل کد را بخواند.",
        close: "بستن",
        langLabel: "زبان کارت",
        turkey: "ترکیه",
        iran: "ایران",
        email: "ایمیل",
        emailCompany: "ایمیل شرکت",
        linkedin: "لینکدین",
        website: "وب‌سایت",
        instagram: "اینستاگرام",
        mobile: "موبایل",
        field: "خدمات فنی",
        toCompany: "کارت شرکت",
        toFounder: "کارت ارسان",
        toExec: "کارت آرشام",
        founderLink: "ارسان · بنیان‌گذار",
        execLink: "آرشام · مدیر اجرایی",
        waTurkey: "واتساپ ترکیه",
        waIran: "واتساپ ایران",
        waField: "واتساپ خدمات فنی",
        waMobile: "واتساپ",
        wa: "سلام، کارت ویزیت شما را دیدم."
      },
      ersan: {
        title: "کارت ویزیت ارسان جاهد تبریزی | بنیان‌گذار بیزدوار",
        description: "کارت ویزیت دیجیتال ارسان جاهد تبریزی، بنیان‌گذار Bizdavar Group.",
        name: "ارسان جاهد تبریزی",
        local: "Ersan J. Tabrizi",
        role: "بنیان‌گذار",
        places: "ایران · ترکیه",
        photoAlt: "پرتره ارسان جاهد تبریزی",
        shareTitle: "ارسان جاهد تبریزی",
        shareText: "کارت ویزیت ارسان جاهد تبریزی، بنیان‌گذار Bizdavar Group"
      },
      arsham: {
        title: "کارت ویزیت آرشام | مدیر اجرایی بیزدوار",
        description: "کارت ویزیت دیجیتال آرشام، مدیر اجرایی Bizdavar Group.",
        name: "آرشام",
        local: "Arsham",
        role: "مدیر اجرایی",
        places: "تبریز",
        photoAlt: "پرتره آرشام",
        shareTitle: "آرشام",
        shareText: "کارت ویزیت آرشام، مدیر اجرایی Bizdavar Group"
      },
      company: {
        title: "کارت ویزیت بیزدوار گروپ",
        description: "کارت ویزیت دیجیتال Bizdavar Group. بنیان‌گذار ارسان جاهد تبریزی و مدیر اجرایی آرشام.",
        name: "بیزدوار گروپ",
        local: "Bizdavar Group",
        role: "خدمات دیجیتال، محصولات و تامین صنعتی",
        places: "از ۲۰۱۳ · ایران، ترکیه، ارمنستان، دبی",
        since: "از ۲۰۱۳",
        shareTitle: "کارت ویزیت بیزدوار گروپ",
        shareText: "کارت ویزیت Bizdavar Group",
        wa: "سلام، از کارت ویزیت بیزدوار پیام می‌دهم."
      }
    },
    tr: {
      common: {
        eyebrow: "Dijital kart",
        save: "Rehbere kaydet",
        share: "Yakına gönder",
        shareCopy: "Kart linkini kopyala",
        copied: "Link kopyalandı",
        copyFail: "Kopyalanamadı",
        hint: "Kartın açılması için karşıdaki kamerayı koda doğrultun.",
        hintAlt: "Yakın paylaşım açılmazsa kartın linki kopyalanır.",
        passTitle: "Telefonu bu koda tutun",
        zoom: "Kodu büyüt",
        dialogTitle: "Kamerayı koda doğrultun",
        dialogBody: "Karşıdaki telefon kodu okuyana kadar mesafeyi ayarlayın.",
        close: "Kapat",
        langLabel: "Kart dili",
        turkey: "Türkiye",
        iran: "İran",
        email: "E-posta",
        emailCompany: "Şirket e-postası",
        linkedin: "LinkedIn",
        website: "Web sitesi",
        instagram: "Instagram",
        mobile: "Mobil",
        field: "Teknik servis",
        toCompany: "Şirket kartı",
        toFounder: "Ersan’ın kartı",
        toExec: "Arsham’ın kartı",
        founderLink: "Ersan · Kurucu",
        execLink: "Arsham · İcra Müdürü",
        waTurkey: "Türkiye WhatsApp",
        waIran: "İran WhatsApp",
        waField: "Teknik servis WhatsApp",
        waMobile: "WhatsApp",
        wa: "Merhaba, kartvizitinizi gördüm."
      },
      ersan: {
        title: "Ersan J. Tabrizi | Kurucu, Bizdavar",
        description: "Bizdavar Group kurucusu Ersan J. Tabrizi’nin dijital kartviziti.",
        name: "Ersan J. Tabrizi",
        local: "ارسان جاهد تبریزی",
        role: "Kurucu",
        places: "İran · Türkiye",
        photoAlt: "Ersan J. Tabrizi portresi",
        shareTitle: "Ersan J. Tabrizi",
        shareText: "Bizdavar Group kurucusu Ersan J. Tabrizi’nin kartviziti"
      },
      arsham: {
        title: "Arsham | İcra Müdürü, Bizdavar",
        description: "Bizdavar Group icra müdürü Arsham’ın dijital kartviziti.",
        name: "Arsham",
        local: "آرشام",
        role: "İcra Müdürü",
        places: "Tebriz",
        photoAlt: "Arsham portresi",
        shareTitle: "Arsham",
        shareText: "Bizdavar Group icra müdürü Arsham’ın kartviziti"
      },
      company: {
        title: "Bizdavar Group kartviziti",
        description: "Bizdavar Group dijital kartviziti. Kurucu Ersan J. Tabrizi, icra müdürü Arsham.",
        name: "Bizdavar Group",
        local: "",
        role: "Dijital hizmetler, ürünler ve endüstriyel tedarik",
        places: "2013’ten beri · İran, Türkiye, Ermenistan, Dubai",
        since: "2013’ten beri",
        shareTitle: "Bizdavar Group",
        shareText: "Bizdavar Group kartviziti",
        wa: "Merhaba, Bizdavar kartvizitinden yazıyorum."
      }
    },
    en: {
      common: {
        eyebrow: "Digital card",
        save: "Save contact",
        share: "Share nearby",
        shareCopy: "Copy card link",
        copied: "Link copied",
        copyFail: "Could not copy",
        hint: "Point the other phone’s camera at the code to open the card.",
        hintAlt: "If nearby sharing does not open, the card link is copied.",
        passTitle: "Hold a phone to this code",
        zoom: "Enlarge code",
        dialogTitle: "Point the camera at the code",
        dialogBody: "Move closer or farther until the other phone reads the code.",
        close: "Close",
        langLabel: "Card language",
        turkey: "Turkey",
        iran: "Iran",
        email: "Email",
        emailCompany: "Company email",
        linkedin: "LinkedIn",
        website: "Website",
        instagram: "Instagram",
        mobile: "Mobile",
        field: "Field service",
        toCompany: "Company card",
        toFounder: "Ersan’s card",
        toExec: "Arsham’s card",
        founderLink: "Ersan · Founder",
        execLink: "Arsham · Executive Manager",
        waTurkey: "Turkey WhatsApp",
        waIran: "Iran WhatsApp",
        waField: "Field service WhatsApp",
        waMobile: "WhatsApp",
        wa: "Hello, I saw your card."
      },
      ersan: {
        title: "Ersan J. Tabrizi | Founder, Bizdavar",
        description: "Digital card for Ersan J. Tabrizi, founder of Bizdavar Group.",
        name: "Ersan J. Tabrizi",
        local: "ارسان جاهد تبریزی",
        role: "Founder",
        places: "Iran · Turkey",
        photoAlt: "Portrait of Ersan J. Tabrizi",
        shareTitle: "Ersan J. Tabrizi",
        shareText: "Digital card for Ersan J. Tabrizi, founder of Bizdavar Group"
      },
      arsham: {
        title: "Arsham | Executive Manager, Bizdavar",
        description: "Digital card for Arsham, executive manager at Bizdavar Group.",
        name: "Arsham",
        local: "آرشام",
        role: "Executive Manager",
        places: "Tabriz",
        photoAlt: "Portrait of Arsham",
        shareTitle: "Arsham",
        shareText: "Digital card for Arsham, executive manager at Bizdavar Group"
      },
      company: {
        title: "Bizdavar Group card",
        description: "Digital card for Bizdavar Group. Founder Ersan J. Tabrizi, executive manager Arsham.",
        name: "Bizdavar Group",
        local: "",
        role: "Digital services, products, and industrial supply",
        places: "Since 2013 · Iran, Turkey, Armenia, Dubai",
        since: "Since 2013",
        shareTitle: "Bizdavar Group",
        shareText: "Bizdavar Group digital card",
        wa: "Hello, I’m writing from the Bizdavar card."
      }
    },
    ru: {
      common: {
        eyebrow: "Визитка",
        save: "Сохранить контакт",
        share: "Отправить рядом",
        shareCopy: "Копировать ссылку",
        copied: "Ссылка скопирована",
        copyFail: "Не удалось скопировать",
        hint: "Наведите камеру другого телефона на код, чтобы открыть карточку.",
        hintAlt: "Если обмен рядом не открылся, ссылка на карточку копируется.",
        passTitle: "Поднесите телефон к коду",
        zoom: "Увеличить код",
        dialogTitle: "Наведите камеру на код",
        dialogBody: "Меняйте расстояние, пока другой телефон не прочитает код.",
        close: "Закрыть",
        langLabel: "Язык карточки",
        turkey: "Турция",
        iran: "Иран",
        email: "Почта",
        emailCompany: "Почта компании",
        linkedin: "LinkedIn",
        website: "Сайт",
        instagram: "Instagram",
        mobile: "Мобильный",
        field: "Техслужба",
        toCompany: "Карточка компании",
        toFounder: "Карточка Эрсана",
        toExec: "Карточка Аршама",
        founderLink: "Эрсан · Основатель",
        execLink: "Аршам · Исполнительный директор",
        waTurkey: "WhatsApp Турция",
        waIran: "WhatsApp Иран",
        waField: "WhatsApp техслужбы",
        waMobile: "WhatsApp",
        wa: "Здравствуйте, я увидел вашу визитку."
      },
      ersan: {
        title: "Эрсан Дж. Тебризи | Основатель Bizdavar",
        description: "Цифровая визитка Эрсана Джахеда Тебризи, основателя Bizdavar Group.",
        name: "Эрсан Дж. Тебризи",
        local: "Ersan J. Tabrizi",
        role: "Основатель",
        places: "Иран · Турция",
        photoAlt: "Портрет Эрсана Дж. Тебризи",
        shareTitle: "Эрсан Дж. Тебризи",
        shareText: "Визитка Эрсана Дж. Тебризи, основателя Bizdavar Group"
      },
      arsham: {
        title: "Аршам | Исполнительный директор Bizdavar",
        description: "Цифровая визитка Аршама, исполнительного директора Bizdavar Group.",
        name: "Аршам",
        local: "Arsham",
        role: "Исполнительный директор",
        places: "Тебриз",
        photoAlt: "Портрет Аршама",
        shareTitle: "Аршам",
        shareText: "Визитка Аршама, исполнительного директора Bizdavar Group"
      },
      company: {
        title: "Визитка Bizdavar Group",
        description: "Цифровая визитка Bizdavar Group. Основатель Эрсан Дж. Тебризи, исполнительный директор Аршам.",
        name: "Bizdavar Group",
        local: "",
        role: "Цифровые услуги, продукты и промышленные поставки",
        places: "С 2013 · Иран, Турция, Армения, Дубай",
        since: "С 2013",
        shareTitle: "Bizdavar Group",
        shareText: "Визитка Bizdavar Group",
        wa: "Здравствуйте, пишу с визитки Bizdavar."
      }
    },
    ar: {
      common: {
        eyebrow: "بطاقة عمل",
        save: "حفظ في جهات الاتصال",
        share: "إرسال للمقابل",
        shareCopy: "نسخ رابط البطاقة",
        copied: "تم نسخ الرابط",
        copyFail: "تعذّر النسخ",
        hint: "وجّه كاميرا الهاتف المقابل إلى الرمز لفتح البطاقة.",
        hintAlt: "إذا لم تُفتح المشاركة القريبة، يُنسخ رابط البطاقة.",
        passTitle: "قرّب الهاتف من هذا الرمز",
        zoom: "تكبير الرمز",
        dialogTitle: "وجّه الكاميرا إلى الرمز",
        dialogBody: "قرّب أو أبعد حتى يقرأ الهاتف المقابل الرمز.",
        close: "إغلاق",
        langLabel: "لغة البطاقة",
        turkey: "تركيا",
        iran: "إيران",
        email: "البريد",
        emailCompany: "بريد الشركة",
        linkedin: "لينكدإن",
        website: "الموقع",
        instagram: "إنستغرام",
        mobile: "الجوال",
        field: "الخدمة الفنية",
        toCompany: "بطاقة الشركة",
        toFounder: "بطاقة أرسان",
        toExec: "بطاقة أرشام",
        founderLink: "أرسان · المؤسس",
        execLink: "أرشام · المدير التنفيذي",
        waTurkey: "واتساب تركيا",
        waIran: "واتساب إيران",
        waField: "واتساب الخدمة الفنية",
        waMobile: "واتساب",
        wa: "مرحبا، رأيت بطاقتكم."
      },
      ersan: {
        title: "أرسان جاهد تبريزي | مؤسس بيزدوار",
        description: "البطاقة الرقمية لأرسان جاهد تبريزي، مؤسس Bizdavar Group.",
        name: "أرسان جاهد تبريزي",
        local: "Ersan J. Tabrizi",
        role: "المؤسس",
        places: "إيران · تركيا",
        photoAlt: "صورة أرسان جاهد تبريزي",
        shareTitle: "أرسان جاهد تبريزي",
        shareText: "بطاقة أرسان جاهد تبريزي، مؤسس Bizdavar Group"
      },
      arsham: {
        title: "أرشام | المدير التنفيذي في بيزدوار",
        description: "البطاقة الرقمية لأرشام، المدير التنفيذي في Bizdavar Group.",
        name: "أرشام",
        local: "Arsham",
        role: "المدير التنفيذي",
        places: "تبريز",
        photoAlt: "صورة أرشام",
        shareTitle: "أرشام",
        shareText: "بطاقة أرشام، المدير التنفيذي في Bizdavar Group"
      },
      company: {
        title: "بطاقة Bizdavar Group",
        description: "البطاقة الرقمية لـ Bizdavar Group. المؤسس أرسان جاهد تبريزي والمدير التنفيذي أرشام.",
        name: "مجموعة بيزدوار",
        local: "Bizdavar Group",
        role: "خدمات رقمية ومنتجات وتوريد صناعي",
        places: "منذ ۲۰۱۳ · إيران، تركيا، أرمينيا، دبي",
        since: "منذ ۲۰۱۳",
        shareTitle: "Bizdavar Group",
        shareText: "بطاقة Bizdavar Group",
        wa: "مرحبا، أكتب من بطاقة بيزدوار."
      }
    }
  };

  function valid(lang) {
    return LOCALES.indexOf(lang) !== -1;
  }

  function queryLang() {
    var lang = new URLSearchParams(location.search).get("lang");
    return valid(lang) ? lang : "";
  }

  function cookieLang() {
    var match = document.cookie.match(/(?:^|;\s*)bd_locale=(fa|tr|en|ru|ar)(?:;|$)/);
    return match ? match[1] : "";
  }

  function navigatorLang() {
    var nav = String(navigator.language || "").toLowerCase();
    if (nav.indexOf("tr") === 0) return "tr";
    if (nav.indexOf("fa") === 0) return "fa";
    if (nav.indexOf("ru") === 0) return "ru";
    if (nav.indexOf("ar") === 0) return "ar";
    if (nav.indexOf("en") === 0) return "en";
    return "";
  }

  function remember(lang, manual) {
    try {
      localStorage.setItem("bizdavar_locale", lang);
      if (manual) localStorage.setItem("bizdavar_locale_manual", "1");
    } catch (err) { /* private mode */ }
    if (!manual) return;
    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = "bd_locale=" + lang + "; path=/; max-age=31536000; SameSite=Lax" + secure;
  }

  function syncLocale() {
    var chosen = queryLang();
    if (chosen) {
      remember(chosen, true);
      return chosen;
    }
    try {
      if (localStorage.getItem("bizdavar_locale_manual") === "1") {
        var stored = localStorage.getItem("bizdavar_locale");
        if (valid(stored)) return stored;
      }
      var cached = sessionStorage.getItem("bizdavar_geo_locale");
      if (valid(cached)) return cached;
    } catch (err) { /* ignore */ }
    var cookie = cookieLang();
    if (cookie) return cookie;
    return navigatorLang() || "fa";
  }

  function manualLock() {
    if (queryLang()) return true;
    if (cookieLang()) return true;
    try {
      return localStorage.getItem("bizdavar_locale_manual") === "1";
    } catch (err) {
      return false;
    }
  }

  function stringsFor(lang) {
    var card = document.body.getAttribute("data-card") || "company";
    var pack = COPY[lang] || COPY.fa;
    var cardPack = pack[card] || pack.company;
    var strings = {};
    [pack.common, cardPack].forEach(function (bucket) {
      Object.keys(bucket).forEach(function (key) {
        strings[key] = bucket[key];
      });
    });
    return strings;
  }

  function shareKey() {
    return navigator.share ? "share" : "shareCopy";
  }

  function apply(lang) {
    if (!valid(lang)) lang = "fa";
    current = stringsFor(lang);
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" || lang === "ar" ? "rtl" : "ltr";
    document.title = current.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", current.description);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!Object.prototype.hasOwnProperty.call(current, key)) return;
      el.textContent = current[key];
      if (el.hasAttribute("data-i18n-hide-empty")) el.hidden = !current[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (current[key]) el.setAttribute("aria-label", current[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (current[key]) el.alt = current[key];
    });
    var hint = document.querySelector("[data-share-hint]");
    if (hint && !navigator.share) hint.textContent = current.hintAlt;
    var label = document.querySelector("[data-share-label]");
    if (label) label.textContent = current[shareKey()];
    var shareBtn = document.querySelector("[data-share]");
    if (shareBtn) {
      shareBtn.setAttribute("data-share-title", current.shareTitle || document.title);
      shareBtn.setAttribute("data-share-text", current.shareText || "");
    }
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var number = el.getAttribute("data-wa");
      el.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(current.wa || "");
    });
    document.querySelectorAll(".vc__name, .vc__local").forEach(function (el) {
      var text = el.textContent;
      var rtl = /[\u0600-\u06FF\u0750-\u077F]/.test(text);
      el.removeAttribute("dir");
      el.textContent = "";
      var bdi = document.createElement("bdi");
      bdi.dir = rtl ? "rtl" : "ltr";
      bdi.textContent = text;
      el.appendChild(bdi);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    root.classList.remove("vc-boot");
  }

  function choose(lang) {
    remember(lang, true);
    apply(lang);
  }

  function fetchAbortSignal(ms) {
    if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
      return AbortSignal.timeout(ms);
    }
    var controller = new AbortController();
    setTimeout(function () { controller.abort(); }, ms);
    return controller.signal;
  }

  function detectCountry() {
    var jobs = [
      function () {
        return fetch("https://ipapi.co/country_code/", { signal: fetchAbortSignal(2500) }).then(function (res) {
          if (!res.ok) throw new Error("ipapi");
          return res.text();
        }).then(function (text) {
          var code = String(text || "").trim().toUpperCase();
          return code.length === 2 ? code : "";
        });
      },
      function () {
        return fetch("https://ipwho.is/", { signal: fetchAbortSignal(2500) }).then(function (res) {
          if (!res.ok) throw new Error("ipwho");
          return res.json();
        }).then(function (data) {
          return data && data.success ? String(data.country_code || "").toUpperCase() : "";
        });
      }
    ];
    return jobs.reduce(function (chain, job) {
      return chain.then(function (code) {
        if (code) return code;
        return job().catch(function () { return ""; });
      });
    }, Promise.resolve(""));
  }

  function applyGeo() {
    if (manualLock()) return;
    detectCountry().then(function (country) {
      if (manualLock()) return;
      var lang = GEO_MAP[country] || (country ? "en" : "");
      if (!lang) return;
      try { sessionStorage.setItem("bizdavar_geo_locale", lang); } catch (err) { /* ignore */ }
      try {
        localStorage.setItem("bizdavar_locale", lang);
        localStorage.removeItem("bizdavar_locale_manual");
      } catch (err2) { /* ignore */ }
      if (document.documentElement.lang !== lang) apply(lang);
    }).catch(function () { /* keep the language already on screen */ });
  }

  function legacyCopy(url) {
    var input = document.createElement("textarea");
    input.value = url;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.inset = "0";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.focus();
    input.select();
    var done = false;
    try { done = document.execCommand("copy"); } catch (err) { done = false; }
    document.body.removeChild(input);
    return done;
  }

  function startCopy(url) {
    var synced = legacyCopy(url);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(url).then(function () {
        return true;
      }).catch(function () {
        return synced;
      });
    }
    return Promise.resolve(synced);
  }

  function flash(ok) {
    var node = document.querySelector("[data-share-label]");
    if (!node) return;
    node.textContent = ok ? current.copied : current.copyFail;
    clearTimeout(restoreTimer);
    restoreTimer = setTimeout(function () {
      node.textContent = current[shareKey()];
    }, 1600);
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      choose(btn.getAttribute("data-lang"));
    });
  });

  var shareBtn = document.querySelector("[data-share]");
  if (shareBtn) {
    shareBtn.addEventListener("click", function (event) {
      var url = shareBtn.getAttribute("data-share-url") || location.href.split("?")[0];
      var payload = {
        title: shareBtn.getAttribute("data-share-title") || document.title,
        text: shareBtn.getAttribute("data-share-text") || "",
        url: url
      };
      event.preventDefault();
      var pendingCopy = startCopy(url);
      if (!navigator.share) {
        pendingCopy.then(flash);
        return;
      }
      navigator.share(payload).catch(function (err) {
        if (err && err.name === "AbortError") return;
        pendingCopy.then(flash);
      });
    });
  }

  var dialog = document.getElementById("qrDialog");
  if (dialog && dialog.showModal) {
    document.querySelectorAll("[data-qr-open]").forEach(function (node) {
      node.addEventListener("click", function () {
        dialog.showModal();
      });
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    var closeBtn = dialog.querySelector("[data-qr-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }
  }

  apply(syncLocale());
  applyGeo();
})();
