/**
 * Russian + Arabic locales — clone English base, then overlay home/nav/SEO/Liqui Moly.
 * Loaded after locale-seo.js (see site-loader.js).
 */
(function () {
  if (!window.BIZDAVAR_LOCALES || !window.BIZDAVAR_LOCALES.en) return;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function deepMerge(target, src) {
    if (!src || typeof src !== 'object') return target;
    Object.keys(src).forEach(function (key) {
      var val = src[key];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        if (!target[key] || typeof target[key] !== 'object') target[key] = {};
        deepMerge(target[key], val);
      } else {
        target[key] = val;
      }
    });
    return target;
  }

  var commonLang = {
    langFa: 'فارسی',
    langTr: 'Türkçe',
    langEn: 'English',
    langRu: 'Русский',
    langAr: 'العربية'
  };

  var pageSeoRu = {
    home: {
      crumb: 'Главная',
      seoTitle: 'Bizdavar Group | веб-дизайн, цифровой маркетинг и промышленные поставки',
      seoDescription: 'Веб-дизайн, цифровой маркетинг и промышленные поставки. Бесплатная консультация — по всему миру.',
      seoKeywords: 'Bizdavar, веб-дизайн Стамбул, цифровой маркетинг, FXGuard, VEGA, Prosense, Liqui Moly, Fast Web Studio'
    },
    about: {
      crumb: 'О нас',
      seoTitle: 'О Bizdavar | цифровые услуги и промышленные поставки с 2013',
      seoDescription: 'Bizdavar Group с 2013 — веб-дизайн, цифровой маркетинг, продукты FXGuard и поставки VEGA, Prosense и Liqui Moly в 11 странах.',
      seoKeywords: 'о Bizdavar, цифровое агентство, промышленные поставки'
    },
    gallery: {
      crumb: 'Галерея',
      seoTitle: 'Фотогалерея Bizdavar | выставки, производство и R&D',
      seoDescription: 'Реальные фото Bizdavar: стенд Imen Sahand Padideh, инкубатор Университета Тебриза, линия сборки и R&D нагревательного мата BizPad.',
      seoKeywords: 'галерея Bizdavar, выставка Imen Sahand Padideh, инкубатор Тебриз, BizPad'
    },
    services: {
      crumb: 'Услуги',
      seoTitle: 'Веб-дизайн для США и ЕС | от $99 — Bizdavar',
      seoDescription: 'Английские сайты, web app и маркетинг для клиентов в США и ЕС. Счёт в USD или EUR. Сайт за 5 дней от $99 / ~€90, Stripe, пересечение CET/EST. Бесплатная оценка.',
      seoKeywords: 'веб-дизайн США, веб-дизайн ЕС, сайт от $99, EUR web design, Fast Web Studio, Bizdavar'
    },
    fieldTech: {
      crumb: 'Технические услуги',
      seoTitle: 'Технические услуги | CCTV, проводка и скрытое освещение — Тебриз',
      seoDescription: 'Установка CCTV, проводка и скрытое освещение в Тебризе — осмотр, план, монтаж и гарантия. WhatsApp техслужбы: +98 936 411 5151.',
      seoKeywords: 'CCTV Тебриз, проводка, скрытое освещение, Bizdavar'
    },
    products: {
      crumb: 'Продукты',
      seoTitle: 'Купить VEGA, Prosense и FXGuard | продукты Bizdavar',
      seoDescription: 'Каталог Bizdavar: датчики VEGA, детекторы Prosense, Liqui Moly, Teltonika и FXGuard WhatsApp CRM. Прозрачная цена и расчёт в WhatsApp.',
      seoKeywords: 'купить VEGA, Prosense, FXGuard, Fast Web Studio, Liqui Moly, Bizdavar'
    },
    supply: {
      crumb: 'Поставки и дистрибуция'
    },
    contact: {
      crumb: 'Контакты',
      seoTitle: 'Расчёт сайта USD/EUR или международная поставка | Bizdavar',
      seoDescription: 'Английский сайт и реклама — Zoom/Meet, счёт в USD или EUR. VEGA, Prosense и Gamak по всему миру по-прежнему через WhatsApp.',
      seoKeywords: 'расчёт сайта USD, счёт EUR, веб-дизайн США, запрос VEGA, Bizdavar'
    },
    autoMoto: {
      crumb: 'Мото и тормоза',
      h1: 'Auto-Moto',
      lead: 'Это два разных магазина. Экипировку берите в мотомагазине, колодки и диски — в магазине тормозов.',
      motoTitle: 'Магазин мотоэкипировки',
      motoDesc: 'Шлемы, куртки, перчатки, штаны, ботинки, интеркомы и защита. Цена на карточке в долларах, с международной доставкой.',
      motoHelmet: 'Шлемы',
      motoJacket: 'Куртки',
      motoBoots: 'Ботинки',
      motoCta: 'Открыть мотомагазин',
      motoAlt: 'Логотип мотомагазина Bizdavar',
      brakeTitle: 'Магазин тормозов',
      brakeDesc: 'Колодки и диски подбираются по марке и модели автомобиля.',
      brakePads: 'Колодки',
      brakeDiscs: 'Диски',
      brakeFluid: 'Жидкость',
      brakeCta: 'Открыть магазин тормозов',
      brakeAlt: 'Логотип магазина тормозов Bizdavar',
      seoTitle: 'Auto-Moto | мотоэкипировка и тормозные детали | Bizdavar',
      seoDescription: 'Два отдельных магазина. Мотоэкипировка стоит в долларах с международной доставкой. В магазине тормозов колодки и диски подбирают по марке и модели автомобиля.',
      seoKeywords: 'Auto-Moto, мотоэкипировка, тормозные колодки, тормозные диски, Bizdavar'
    },
    motorcycle: {
      crumb: 'Мотоэкипировка',
      h1: 'Мотоэкипировка',
      lead: 'Шлемы, куртки, перчатки, брюки, мотоботы и интерком. Цена на карточке — в долларах США, с международной доставкой.',
      helmet: 'Шлемы',
      jacket: 'Куртки',
      gloves: 'Перчатки',
      pants: 'Брюки',
      boots: 'Мотоботы',
      intercom: 'Интерком',
      hub: 'Auto-Moto',
      brakes: 'Магазин тормозов',
      searchPh: 'Поиск: шлем, куртка, мотоботы…',
      logoAlt: 'Логотип мотомагазина Bizdavar',
      linksAria: 'Ссылки мотомагазина и тормозов',
      guideCatalog: 'Каталог поставок Bizdavar',
      guideCatalogDesc: 'Мотоэкипировка и промышленные бренды',
      guideLiqui: 'Масла и присадки Liqui Moly',
      guideLiquiDesc: 'Моторное масло и сервис четырёхтактных',
      guideQuote: 'Запрос мотоэкипировки',
      guideQuoteDesc: 'Размер одежды и пункт доставки',
      seoTitle: 'Мотоэкипировка | шлем, куртка, мотоботы | Bizdavar',
      seoDescription: 'Каталог мотоэкипировки Bizdavar: шлемы, куртки, перчатки, мотоботы, интерком и защита. Цена на карточке — в долларах США, с международной доставкой. Если цены нет — только запрос.',
      seoKeywords: 'мотоэкипировка, мотошлем, мотокуртка, мотоботы, интерком, Bizdavar'
    },
    carParts: {
      crumb: 'Тормоза',
      seoTitle: 'Тормозные колодки и диски | запрос в WhatsApp | Bizdavar',
      seoDescription: 'Колодки и диски для иномарок. Цены на сайте нет: сначала WhatsApp +98 930 588 0135, почта info@bizdavar.com тоже открыта. Затем проформа.',
      seoKeywords: 'тормозные колодки, тормозные диски, купить колодки, BMW, Mercedes, Bizdavar'
    },
    liquiMoly: {
      crumb: 'Продукция Liqui Moly',
      seoTitle: 'Купить масло Liqui Moly | Octane Plus и Top Tec | Bizdavar',
      seoDescription: 'Оригинальный каталог Liqui Moly: масла Top Tec и Molygen, Octane Plus, дизельные присадки, антифриз, тормозная жидкость и автохимия. Цены в USD, проформа и консультация.',
      seoKeywords: 'купить Liqui Moly, моторное масло Liqui Moly, Octane Plus, Top Tec 5W-30, Molygen, присадка в бензин, присадка в дизель, антифриз, тормозная жидкость, Bizdavar'
    },
    vega: {
      crumb: 'Продукция VEGA',
      seoTitle: 'Купить датчики VEGA | VEGAPULS — расчёт',
      seoDescription: 'VEGAPULS 6X, VEGAPULS C 11, VEGABAR 39 и VEGAPOINT оригинал до проекта по всему миру. Точный order code, прозрачная проформа и консультация в WhatsApp.',
      seoKeywords: 'купить VEGA, VEGAPULS 6X, VEGAPULS C 11, VEGAPULS C 23, VEGAPULS 11, VEGAPULS 21, VEGAPULS 31, VEGABAR 39, VEGASWING 51, VEGAPOINT, датчик уровня, Bizdavar'
    },
    uwt: {
      crumb: 'Продукция UWT',
      seoTitle: 'Купить датчики уровня UWT | Rotonivo и NivoRadar — Bizdavar',
      seoDescription: 'Оригинальные уровнемеры UWT Германия для силосов и резервуаров. Rotonivo, Vibranivo, NivoRadar и NivoGuide — консультация, проформа и логистика — Bizdavar Group.',
      seoKeywords: 'UWT, Rotonivo, NivoRadar, Vibranivo, датчик уровня силоса, Bizdavar'
    },
    prosense: {
      crumb: 'Продукция Prosense',
      seoTitle: 'Каталог газовых детекторов Prosense | PQ и SafeVader',
      seoDescription: 'Оригинальные газовые и пламенные детекторы Prosense с сертификатами SIL. Запрос PQ, SafeVader и PPS+ в WhatsApp — прозрачная проформа от Bizdavar.',
      seoKeywords: 'купить Prosense, газовый детектор, PQ Series, SafeVader, PPS+, Bizdavar'
    },
    portfolio: {
      crumb: 'Портфолио',
      seoTitle: 'Портфолио | веб-дизайн, цифровые продукты и промышленные поставки — Bizdavar',
      seoDescription: 'Портфолио Bizdavar Group: веб-дизайн, цифровой маркетинг, SMM, продукты FXGuard и Fast Web Studio, поставки VEGA, Prosense и Liqui Moly.',
      seoKeywords: 'портфолио Bizdavar, веб-дизайн, цифровой маркетинг, FXGuard, Fast Web Studio, VEGA'
    },
    fast: {
      crumb: 'Fast Web Studio',
      seoTitle: 'Английский сайт за 5 дней от $99 / ~€90 | Fast Web Studio',
      seoDescription: 'Корпоративный, магазин и лендинг для бизнеса США и ЕС за 5 рабочих дней. $99 / $199 / $299 — Stripe, хостинг с учётом GDPR, счёт USD или EUR.',
      seoKeywords: 'сайт за 5 дней, веб-дизайн США, веб-дизайн ЕС, Fast Web Studio, Stripe, Bizdavar'
    },
    customWebApp: {
      crumb: 'Web & app',
      seoTitle: 'Кастомный web и приложения | Bizdavar',
      seoDescription: 'Web app, панели и кастомные системы — когда Fast недостаточно. Разработка Bizdavar.',
      seoKeywords: 'web app, кастомная разработка, Bizdavar'
    },
    blog: {
      crumb: 'Блог',
      seoTitle: 'Блог Bizdavar | веб-дизайн, маркетинг и промышленные гайды',
      seoDescription: 'Английские сайты со счётом USD/EUR, кампании Google/Meta, SEO и оригинальные VEGA и Prosense по всему миру — плюс бесплатные тест скорости, ссылки WhatsApp и UTM.',
      seoKeywords: 'блог Bizdavar, веб-дизайн США, цифровой маркетинг ЕС, Fast Web Studio, VEGA Иран, бесплатные инструменты'
    },
    privacy: {
      crumb: 'Конфиденциальность',
      seoTitle: 'Политика конфиденциальности | Bizdavar Group',
      seoDescription: 'Политика конфиденциальности сайта Bizdavar Group — данные формы контакта, язык и определение региона.',
      seoKeywords: 'политика конфиденциальности, privacy, Bizdavar'
    },
    teltonika: {
      crumb: 'Teltonika',
      seoTitle: 'Купить GPS-трекер Teltonika | FMB920 от $29 — Bizdavar',
      seoDescription: 'Поставка оригинальных GPS и Fleet Telematics Teltonika. FMB920 от $29, FMC650, DualCam, EYE Mesh — консультация и логистика — Bizdavar Group.',
      seoKeywords: 'Teltonika, GPS трекер, FMB920 цена, fleet telematics, Bizdavar'
    },
    gamak: {
      crumb: 'Gamak',
      seoTitle: 'Купить электродвигатель Gamak | IE2/IE3 — Bizdavar Group',
      seoDescription: 'Оригинальные промышленные электродвигатели Gamak из Турции. GM/GMB, IE2/IE3, фланец B3/B5 — техконсультация, проформа и логистика — Bizdavar Group.',
      seoKeywords: 'Gamak, электродвигатель, IE2 IE3, промышленный мотор, Bizdavar'
    },
    enpo: {
      crumb: 'Пневматика',
      seoTitle: 'Промышленная пневматика | цилиндры, клапаны и подготовка воздуха — Bizdavar',
      seoDescription: 'Серии промышленной пневматики: подготовка воздуха, цилиндры, клапаны, магнитные датчики и захваты. Запрос точной модели — Bizdavar Group.',
      seoKeywords: 'промышленная пневматика, цилиндр, клапан, подготовка воздуха, Bizdavar'
    },
    digiSystem: {
      crumb: 'Digi System',
      seoTitle: 'Купить Digi System | торговые весы и POS | Bizdavar',
      seoDescription: 'Поставка весов и POS Digi System — SM-6000, W-5600SRX, LX-5600 и AW-5600. Подбор модели, прозрачная проформа и логистика — Bizdavar Group.',
      seoKeywords: 'Digi System, DIGI, SM-6000, POS, торговые весы, Bizdavar'
    },
    teraoka: {
      crumb: 'Teraoka',
      seoTitle: 'Купить Teraoka Seiko | весы и POS — Bizdavar Group',
      seoDescription: 'Поставка весов, этикетирования и POS Teraoka Seiko — многоязычная консультация, проформа и международная логистика — Bizdavar Group.',
      seoKeywords: 'Teraoka, весы, POS, этикетирование, Bizdavar'
    },
    marvispace: {
      crumb: 'MarviSpace',
      seoTitle: 'Кейс магазина кожаных изделий | разработка и веб-дизайн — Bizdavar',
      seoDescription: 'Кейс программирования и дизайна интернет-магазина кожи: каталог, корзина и админ-панель — marvispace.com — Bizdavar Group.',
      seoKeywords: 'магазин кожи, разработка e-commerce, кейс веб-дизайна, MarviSpace, Bizdavar'
    },
    bzDiamond: {
      crumb: 'BZ Diamond',
      seoTitle: 'Кейс дизайна магазина WooCommerce | веб и SEO — Bizdavar',
      seoDescription: 'Кейс интернет-магазина: WooCommerce, корпоративная почта, SEO и техподдержка — услуги веб-дизайна Bizdavar Group.',
      seoKeywords: 'WooCommerce магазин, кейс веб-дизайна, SEO, Bizdavar'
    },
    supplifyTrade: {
      crumb: 'Supplify Trade',
      seoTitle: 'Кейс B2B сайта международной торговли | SEO — Bizdavar',
      seoDescription: 'Кейс корпоративного B2B сайта: sourcing и международная торговля, структура контента, SEO и техподдержка — Bizdavar Group.',
      seoKeywords: 'B2B веб-дизайн, международная торговля, кейс сайта, SEO, Bizdavar'
    },
    kayaOne: {
      crumb: 'Kaya One',
      seoTitle: 'Кейс сайта промышленной торговли | корпоративный сайт — Bizdavar',
      seoDescription: 'Кейс корпоративного сайта для торговли и промышленных решений: структура контента, SEO и техподдержка — Bizdavar Group.',
      seoKeywords: 'корпоративный веб-дизайн, промышленная торговля, кейс сайта, Bizdavar'
    },
    asilFeed: {
      crumb: 'ASIL',
      seoTitle: 'Кейс сайта ASIL | сервер и корпоративная почта — Bizdavar',
      seoDescription: 'Кейс: дизайн сайта, сервер и корпоративная почта для ASIL — бренда кормов для лошадей и скота в Дубае — Bizdavar Group.',
      seoKeywords: 'веб-дизайн, сервер, корпоративная почта, ASIL, корма для лошадей, Bizdavar'
    },
    shop: {
      crumb: 'Магазин в дирхамах',
      seoTitle: 'Магазин в дирхамах | Каталог пока пуст — Bizdavar',
      seoDescription: 'Список магазина Bizdavar в дирхамах сейчас пуст. Цена в дирхамах пишется только для позиции, внесённой в этот список.',
      seoKeywords: 'магазин дирхам, AED, Bizdavar'
    },
    smmTurk: {
      crumb: 'SMM Turk',
      seoTitle: 'Кейс панели SMM | UI и SEO — Bizdavar',
      seoDescription: 'Кейс панели и веб-дизайна SMM: интерфейс, страницы конверсии, SEO и техподдержка — Bizdavar Group.',
      seoKeywords: 'дизайн панели SMM, кейс веб-дизайна, цифровой маркетинг, Bizdavar'
    },
    marviSociety: {
      crumb: 'Marvi Society',
      seoTitle: 'Кейс iOS-приложения | Marvi Society — Bizdavar',
      seoDescription: 'Кейс разработки iOS: Marvi Society — закрытый клуб, связывающий креаторов с площадками Стамбула. Дизайн, разработка и публикация в App Store — Bizdavar.',
      seoKeywords: 'iOS приложение, App Store, Marvi Society, мобильная разработка, Bizdavar'
    },
    fxguardExchange: {
      crumb: 'FXGuard Exchange',
      seoTitle: 'Кейс FXGuard Exchange | платформа обмена томан–лира — Bizdavar',
      seoDescription: 'Кейс дизайна FXGuard Exchange — обмен IRR ↔ TRY, живые курсы, KYC и отслеживание заказов. Разработано Bizdavar Group.',
      seoKeywords: 'FXGuard Exchange, томан лира, финтех, курсы валют, Bizdavar'
    },
    biztejarat: {
      crumb: 'BizTejarat',
      seoTitle: 'Кейс промышленного SMM | B2B-контент — Bizdavar',
      seoDescription: 'Прошлый кейс Instagram SMM: промышленный B2B-контент — проект больше не активен. Выполнено Bizdavar Group.',
      seoKeywords: 'промышленный SMM, B2B контент, Instagram, Bizdavar'
    },
    biztab: {
      crumb: 'BizTab',
      seoTitle: 'BizTab | бесконтактный настенный термометр — продукт Bizdavar',
      seoDescription: 'BizTab — первый бесконтактный настенный термометр, разработанный в Тебризе командой Bizdavar. Погрешность менее 0,3°C, одобрен Университетом Тебриза.',
      seoKeywords: 'BizTab, бесконтактный термометр, IoT, Bizdavar, Тебриз'
    },
    bizpad: {
      crumb: 'BizPad',
      seoTitle: 'BizPad | грелка Padideh — продукт Bizdavar',
      seoDescription: 'BizPad — переносная грелка Padideh для дома, автомобиля и лежанок питомцев. Разработана в технологическом инкубаторе Университета Тебриза. 5–12 В.',
      seoKeywords: 'BizPad, грелка, Padideh, Bizdavar, Тебриз'
    },
    uwt: {
      crumb: 'UWT',
      seoTitle: 'Поставка датчиков уровня UWT | Rotonivo и NivoRadar — Bizdavar',
      seoDescription: 'Оригинальные датчики уровня UWT из Германии для силосов и резервуаров. Rotonivo, Vibranivo, NivoRadar и NivoGuide — техконсультация, проформа и логистика — Bizdavar Group.',
      seoKeywords: 'UWT, Rotonivo, NivoRadar, Vibranivo, датчик уровня силоса, Bizdavar'
    },
    bizsanitizerV5: {
      crumb: 'BizClean V5',
      seoTitle: 'BizClean V5 | автоматический санитайзер рук — Bizdavar',
      seoDescription: 'BizClean V5 — автоматический санитайзер рук с ультразвуковым датчиком. Разработан командой Bizdavar в период COVID-19, доступен на Digikala.',
      seoKeywords: 'BizClean V5, санитайзер рук, Bizdavar, Digikala'
    },
    bizseat: {
      crumb: 'BizSeat',
      seoTitle: 'BizSeat — это BizPad | нагревательный мат',
      seoDescription: 'BizSeat не отдельный продукт: это торговое имя того же нагревательного мата BizPad 1399. Основная страница — BizPad.',
      seoKeywords: 'BizSeat, BizPad, нагревательный мат, Bizdavar, Digikala'
    },
    bizpad: {
      crumb: 'BizPad',
      seoTitle: 'BizPad | нагревательный мат — основной продукт 1399',
      seoDescription: 'BizPad — основной нагревательный мат Padideh для дома, автокресла и лежанки животных. Карточка Digikala — тот же товар.',
      seoKeywords: 'BizPad, нагревательный мат, Padideh, Университет Тебриза, Imen Sahand Padideh, Bizdavar'
    },
    fxguard: {
      crumb: 'FXGuard',
      seoTitle: 'FXGuard | котируйте курс в WhatsApp — от $49/мес — Bizdavar',
      seoDescription: 'FXGuard — панель обменных, переводных и финансовых столов на корпоративном WhatsApp. Cloud Start $49/мес, Business от $249 с пакетом FX, лицензия от $4 000. Демо с гидом — без общего пароля.',
      seoKeywords: 'FXGuard, WhatsApp CRM, обмен, курсы, Bizdavar, fxguard.io'
    },
    fxguardAccounting: {
      crumb: 'FXGuard Accounting',
      seoTitle: 'FXGuard Accounting | скоро — бухгалтерия suite FXGuard — Bizdavar',
      seoDescription: 'FXGuard Accounting скоро — бухгалтерия для обменников и SME рядом с WhatsApp CRM. Лист ожидания открыт. Разработка Bizdavar.',
      seoKeywords: 'FXGuard Accounting, бухгалтерия, лист ожидания, Bizdavar, fxguard.io'
    },
    bizswap: {
      crumb: 'BizSwap',
      seoTitle: 'BizSwap | пресейл и своп токенов Web3 — продукт Bizdavar',
      seoDescription: 'BizSwap — подключение кошелька, on-chain swap, пресейл токена, slippage и админ-панель BEP-20. Разработано командой Bizdavar.',
      seoKeywords: 'BizSwap, DeFi, Web3, token swap, presale, BEP-20, Bizdavar'
    },
    articleDigitalMarketing: {
      crumb: 'Цифровой маркетинг',
      seoTitle: 'Как цифровой маркетинг увеличивает продажи? | Bizdavar',
      seoDescription: 'Практический цифровой маркетинг для роста продаж: CRO, рекламные кампании, SEO и автоматизация. Руководство Bizdavar Group.',
      seoKeywords: 'цифровой маркетинг, рост продаж, CRO, SEO, Bizdavar'
    },
    articleWhatIsDm: {
      crumb: 'Что такое цифровой маркетинг',
      seoTitle: 'Что такое цифровой маркетинг? | Полное руководство — Bizdavar',
      seoDescription: 'Что такое цифровой маркетинг: SEO, Google Ads, SMM, контент и измерение лидов — путь Bizdavar по всему миру.',
      seoKeywords: 'что такое цифровой маркетинг, SEO, Google Ads, SMM, CRO, Bizdavar'
    },
    articleSmm: {
      crumb: 'SMM',
      seoTitle: 'Управление соцсетями (SMM) | Bizdavar',
      seoDescription: 'Стратегия SMM: контент, календарь публикаций, дизайн и таргетированная реклама. Руководство Bizdavar Group.',
      seoKeywords: 'SMM, управление соцсетями, Instagram, LinkedIn, Bizdavar'
    },
    articleFastStudio: {
      crumb: 'Fast Studio',
      seoTitle: 'Английский сайт за 5 дней — Fast Studio для США и ЕС | Bizdavar',
      seoDescription: 'Fast Web Studio от $99 / ~€90: английский LTR, Stripe, Zoom/Meet и счёт в USD или EUR.',
      seoKeywords: 'Fast Web Studio, сайт за 5 дней, веб-дизайн США, счёт EUR, Bizdavar'
    },
    articleWebsiteSpeed5Days: {
      crumb: 'Чеклист 5 дней',
      seoTitle: 'Чеклист запуска сайта за 5 дней | Bizdavar',
      seoDescription: 'Практический чеклист для запуска сайта за 5 дней с Fast Web Studio.',
      seoKeywords: 'быстрый сайт, Fast Studio, Bizdavar'
    },
    articleCustomWebApp: {
      crumb: 'Custom web & app',
      seoTitle: 'Кастомный web и приложения — как выбрать | Bizdavar',
      seoDescription: 'Когда хватает Fast, а когда нужен кастомный web app или мобильное приложение.',
      seoKeywords: 'web app, кастомный проект, Bizdavar'
    },
    articleIndustrialSensors: {
      crumb: 'Датчики VEGA',
      seoTitle: 'Выбор промышленных датчиков VEGA — гайд поставки | Bizdavar',
      seoDescription: 'Гайд по датчикам VEGA, насосам P-Series и SafeVader. Техконсультация и международная поставка — Bizdavar Group.',
      seoKeywords: 'датчик VEGA, промышленное оборудование, Bizdavar'
    },
    articleAboutBizdavar: {
      crumb: 'О Bizdavar Group',
      seoTitle: 'Что такое Bizdavar Group? — история, команда, 11 стран | Полный гайд',
      seoDescription: 'Профиль Bizdavar Group: основатель Ersan Jahed Tabrizi, 100+ проектов, финтех, веб-дизайн и поставки VEGA/Prosense в 11 странах.',
      seoKeywords: 'Bizdavar Group, история, Ersan Jahed Tabrizi'
    },
    articleVegaSupplyIran: {
      crumb: 'Поставка VEGA по всему миру',
      seoTitle: 'Поставка датчиков VEGA по всему миру международно | Bizdavar',
      seoDescription: 'Как закупить оригинальные датчики VEGA для проектов по всему миру — консультация, проформа и международная логистика Bizdavar.',
      seoKeywords: 'купить VEGA Иран, поставка VEGA, VEGAPULS, Bizdavar Стамбул'
    },
    articleMultilingualWeb: {
      crumb: 'Многоязычный сайт',
      seoTitle: 'Многоязычные сайты по всему миру | Bizdavar',
      seoDescription: 'Сайты fa/tr/en с hreflang и локальным доверием — гайд Bizdavar для бизнеса на двух рынках.',
      seoKeywords: 'многоязычный сайт, hreflang, Bizdavar'
    }
  };

  var pageSeoAr = {
    home: {
      crumb: 'الرئيسية',
      seoTitle: 'Bizdavar Group | تصميم مواقع وتسويق رقمي وتوريد صناعي',
      seoDescription: 'تصميم مواقع، تسويق رقمي وتوريد صناعي. استشارة مجانية — إيران، تركيا، أرمينيا ودبي.',
      seoKeywords: 'Bizdavar, تصميم مواقع إسطنبول, تسويق رقمي, FXGuard, VEGA, Prosense, Liqui Moly, Fast Web Studio'
    },
    about: {
      crumb: 'من نحن',
      seoTitle: 'عن Bizdavar | خدمات رقمية وتوريد صناعي منذ ٢٠١٣',
      seoDescription: 'Bizdavar Group منذ ٢٠١٣ — تصميم مواقع، تسويق رقمي، منتجات FXGuard وتوريد VEGA وProsense وLiqui Moly في ١١ دولة.',
      seoKeywords: 'عن Bizdavar, وكالة رقمية, توريد صناعي'
    },
    gallery: {
      crumb: 'معرض الصور',
      seoTitle: 'معرض صور بيزدوار | معارض وإنتاج وبحث',
      seoDescription: 'صور حقيقية لبيزدوار: جناح إيمن سهند پديده، حاضنة جامعة تبريز، خط الإنتاج وأبحاث حصيرة BizPad الحرارية.',
      seoKeywords: 'معرض بيزدوار, معرض إيمن سهند پديده, حاضنة تبريز, BizPad'
    },
    services: {
      crumb: 'الخدمات',
      seoTitle: 'تصميم مواقع لأمريكا وأوروبا | من ٩٩$ — Bizdavar',
      seoDescription: 'مواقع إنجليزية وويب آب وتسويق رقمي لعملاء US/EU بفاتورة دولار أو يورو. موقع خلال ٥ أيام من ٩٩$ / ~€90 وStripe وتداخل CET/EST. عرض مجاني.',
      seoKeywords: 'تصميم مواقع أمريكا, تصميم مواقع أوروبا, موقع من 99 دولار, Fast Web Studio, Bizdavar'
    },
    fieldTech: {
      crumb: 'خدمات فنية',
      seoTitle: 'خدمات فنية | كاميرات وتمديدات وإضاءة مخفية — تبريز',
      seoDescription: 'تركيب كاميرات مراقبة وتمديدات وإضاءة مخفية في تبريز — معاينة وخطة وتركيب مع ضمان. واتساب فني: +98 936 411 5151.',
      seoKeywords: 'كاميرات تبريز, تمديدات, إضاءة مخفية, Bizdavar'
    },
    products: {
      crumb: 'المنتجات',
      seoTitle: 'شراء VEGA وProsense وFXGuard | منتجات Bizdavar',
      seoDescription: 'كتالوج Bizdavar: حساسات VEGA وكواشف Prosense وLiqui Moly وTeltonika وFXGuard WhatsApp CRM. سعر واضح وعرض واتساب.',
      seoKeywords: 'شراء VEGA, Prosense, FXGuard, Fast Web Studio, Liqui Moly, Bizdavar'
    },
    supply: {
      crumb: 'توريد وتوزيع'
    },
    contact: {
      crumb: 'اتصل بنا',
      seoTitle: 'عرض موقع USD/EUR أو توريد إيران | Bizdavar',
      seoDescription: 'عرض موقع وإعلانات إنجليزية — Zoom/Meet وفاتورة USD أو EUR. VEGA وProsense وGamak لإيران ما زالت عبر واتساب.',
      seoKeywords: 'عرض موقع USD, فاتورة EUR, تصميم مواقع أمريكا, استعلام VEGA, بيزدوار'
    },
    autoMoto: {
      crumb: 'دراجات نارية وفرامل',
      h1: 'أوتو-موتو',
      lead: 'هذان متجران منفصلان. خذوا معدات الدراجة النارية من متجر الدراجات النارية، والفحمات والأقراص من متجر الفرامل.',
      motoTitle: 'متجر الدراجات النارية',
      motoDesc: 'خوذات وسترات وقفازات وبناطيل وبوت وإنتركم وحماية. السعر على البطاقة بالدولار، للتسليم الدولي.',
      motoHelmet: 'خوذة',
      motoJacket: 'سترة',
      motoBoots: 'بوت',
      motoCta: 'ادخلوا متجر الدراجات النارية',
      motoAlt: 'شعار متجر الدراجات النارية في بيزدوار',
      brakeTitle: 'متجر الفرامل',
      brakeDesc: 'اختاروا فحمات وأقراص الفرامل حسب ماركة السيارة وموديلها.',
      brakePads: 'فحمات',
      brakeDiscs: 'أقراص',
      brakeFluid: 'سائل الفرامل',
      brakeCta: 'ادخلوا متجر الفرامل',
      brakeAlt: 'شعار متجر الفرامل في بيزدوار',
      seoTitle: 'أوتو-موتو | معدات دراجات نارية وقطع فرامل | Bizdavar',
      seoDescription: 'متجران منفصلان. معدات الدراجة النارية سعرها بالدولار للتسليم الدولي. في متجر الفرامل تُختار الفحمات والأقراص حسب ماركة السيارة وموديلها.',
      seoKeywords: 'أوتو-موتو, معدات دراجات نارية, فحمات فرامل, أقراص فرامل, Bizdavar'
    },
    motorcycle: {
      crumb: 'معدات الدراجات النارية',
      h1: 'معدات الدراجات النارية',
      lead: 'خوذات وسترات وقفازات وبناطيل وبوت وإنتركم. السعر على البطاقة بالدولار الأمريكي للتسليم الدولي.',
      helmet: 'خوذات',
      jacket: 'سترات',
      gloves: 'قفازات',
      pants: 'بناطيل',
      boots: 'بوت',
      intercom: 'إنتركم',
      hub: 'أوتو-موتو',
      brakes: 'متجر الفرامل',
      searchPh: 'بحث: خوذة، سترة، بوت…',
      logoAlt: 'شعار متجر الدراجات النارية في بيزدوار',
      linksAria: 'روابط متجر الدراجة النارية والفرامل',
      guideCatalog: 'كتالوج توريد بيزدوار',
      guideCatalogDesc: 'معدات الدراجات النارية والعلامات الصناعية',
      guideLiqui: 'زيوت وإضافات Liqui Moly',
      guideLiquiDesc: 'زيت المحرك وخدمة رباعية الأشواط',
      guideQuote: 'استعلام معدات الدراجة النارية',
      guideQuoteDesc: 'مقاس الملابس ووجهة التسليم',
      seoTitle: 'معدات الدراجات النارية | خوذة وسترة وبوت | Bizdavar',
      seoDescription: 'كتالوج معدات الدراجات النارية من بيزدوار: خوذات وسترات وقفازات وبوت وإنتركم وحماية. السعر على البطاقة بالدولار الأمريكي للتسليم الدولي. إن لم يوجد سعر فالاستعلام فقط.',
      seoKeywords: 'معدات دراجات نارية, خوذة دراجة نارية, سترة دراجة نارية, بوت دراجة نارية, إنتركم, بيزدوار'
    },
    carParts: {
      crumb: 'فرامل',
      seoTitle: 'شراء فحمات وأقراص الفرامل | استعلام واتساب | Bizdavar',
      seoDescription: 'فحمات وأقراص فرامل للسيارات الأجنبية من بيزدوار. السعر غير منشور. الاستعلام أولاً عبر واتساب +98 930 588 0135 أو البريد info@bizdavar.com ثم فاتورة مبدئية.',
      seoKeywords: 'فحمات فرامل, أقراص فرامل, شراء فحمات, BMW, Mercedes, بيزدوار'
    },
    liquiMoly: {
      crumb: 'منتجات Liqui Moly',
      seoTitle: 'شراء زيت Liqui Moly | Octane Plus و Top Tec | Bizdavar',
      seoDescription: 'كتالوج Liqui Moly الأصلي: زيوت Top Tec وMolygen، Octane Plus، إضافات الديزل، مضاد التجمد، زيت الفرامل والعناية بالسيارة. أسعار بالدولار وفاتورة مبدئية واستشارة.',
      seoKeywords: 'شراء Liqui Moly, زيت محرك Liqui Moly, Octane Plus, Top Tec 5W-30, Molygen, إضافة بنزين, إضافة ديزل, مضاد تجمد, زيت فرامل, Bizdavar'
    },
    vega: {
      crumb: 'منتجات VEGA',
      seoTitle: 'شراء حساسات VEGA | عرض VEGAPULS',
      seoDescription: 'VEGAPULS 6X وVEGAPULS C 11 وVEGABAR 39 وVEGAPOINT أصلية إلى مشروعك في إيران. رمز طلب دقيق وفاتورة مبدئية واستشارة عبر واتساب.',
      seoKeywords: 'شراء VEGA, VEGAPULS 6X, VEGAPULS C 11, VEGAPULS C 23, VEGAPULS 11, VEGAPULS 21, VEGAPULS 31, VEGABAR 39, VEGASWING 51, VEGAPOINT, حساس مستوى, Bizdavar'
    },
    uwt: {
      crumb: 'منتجات UWT',
      seoTitle: 'شراء حساسات مستوى UWT | Rotonivo وNivoRadar — Bizdavar',
      seoDescription: 'حساسات مستوى UWT الألمانية الأصلية للصوامع والخزانات. Rotonivo وVibranivo وNivoRadar وNivoGuide — استشارة وفاتورة مبدئية ولوجستيات — Bizdavar Group.',
      seoKeywords: 'UWT, Rotonivo, NivoRadar, Vibranivo, حساس مستوى صومعة, Bizdavar'
    },
    prosense: {
      crumb: 'منتجات Prosense',
      seoTitle: 'كتالوج كواشف غاز Prosense | PQ وSafeVader',
      seoDescription: 'كواشف غاز ولهب Prosense الأصلية بشهادات SIL. استعلام PQ وSafeVader وPPS+ عبر واتساب — فاتورة مبدئية شفافة من Bizdavar.',
      seoKeywords: 'شراء Prosense, كاشف غاز, PQ Series, SafeVader, PPS+, Bizdavar'
    },
    portfolio: {
      crumb: 'الأعمال',
      seoTitle: 'الأعمال | تصميم مواقع ومنتجات رقمية وتوريد صناعي — Bizdavar',
      seoDescription: 'أعمال Bizdavar Group: تصميم مواقع، تسويق رقمي، SMM، منتجات FXGuard وFast Web Studio، وتوريد VEGA وProsense وLiqui Moly.',
      seoKeywords: 'أعمال Bizdavar, تصميم مواقع, تسويق رقمي, FXGuard, Fast Web Studio, VEGA'
    },
    fast: {
      crumb: 'Fast Web Studio',
      seoTitle: 'موقع إنجليزي خلال ٥ أيام من ٩٩$ / ~€90 | Fast Web Studio',
      seoDescription: 'موقع شركات ومتجر ولاندينغ لأعمال أمريكا وأوروبا خلال ٥ أيام عمل. $99 / $199 / $299 — Stripe واستضافة تراعي GDPR وفاتورة USD أو EUR.',
      seoKeywords: 'تصميم مواقع ٥ أيام, تصميم مواقع أمريكا, تصميم مواقع أوروبا, Fast Web Studio, Stripe, Bizdavar'
    },
    customWebApp: {
      crumb: 'ويب وتطبيق',
      seoTitle: 'تطوير ويب وتطبيق مخصص | Bizdavar',
      seoDescription: 'ويب أب، لوحات وأنظمة مخصصة — عندما لا يكفي Fast. تطوير Bizdavar.',
      seoKeywords: 'تطبيق ويب, تطوير مخصص, Bizdavar'
    },
    blog: {
      crumb: 'المدونة',
      seoTitle: 'مدونة Bizdavar | تصميم مواقع وتسويق وأدلة صناعية',
      seoDescription: 'مواقع إنجليزية بفاتورة USD/EUR وحملات Google/Meta وSEO وتوريد VEGA وProsense الأصلي لإيران — مع أدوات مجانية لاختبار السرعة وروابط واتساب وUTM.',
      seoKeywords: 'مدونة Bizdavar, تصميم مواقع أمريكا, تسويق رقمي أوروبا, Fast Web Studio, VEGA إيران, أدوات مجانية'
    },
    privacy: {
      crumb: 'الخصوصية',
      seoTitle: 'سياسة الخصوصية | Bizdavar Group',
      seoDescription: 'سياسة خصوصية موقع Bizdavar Group — بيانات نموذج الاتصال واللغة واكتشاف المنطقة.',
      seoKeywords: 'سياسة الخصوصية, privacy, Bizdavar'
    },
    teltonika: {
      crumb: 'Teltonika',
      seoTitle: 'شراء جهاز تتبع Teltonika | FMB920 من ٢٩$ — Bizdavar',
      seoDescription: 'توريد GPS وFleet Telematics من Teltonika الأصلية. FMB920 من ٢٩$، FMC650، DualCam، EYE Mesh — استشارة ولوجستيات — Bizdavar Group.',
      seoKeywords: 'Teltonika, جهاز تتبع GPS, سعر FMB920, fleet telematics, Bizdavar'
    },
    gamak: {
      crumb: 'Gamak',
      seoTitle: 'شراء محرك Gamak | السعودية والعراق ولبنان وسوريا',
      seoDescription: 'محركات Gamak أصلية من إزمير، للمصانع في السعودية والعراق ولبنان وسوريا والإمارات والأردن. ثلاثي الطور بفئات IE2 وIE3 وIE4، وشفة B3/B5، ومحركات مقاومة للانفجار. واتساب أو اتصال: +90 501 067 6486.',
      seoKeywords: 'محرك كهربائي Gamak, شراء محرك صناعي, محرك ثلاثي الطور, IE3, محرك السعودية, محرك العراق, محرك لبنان, محرك سوريا, Bizdavar'
    },
    enpo: {
      crumb: 'هواء مضغوط',
      seoTitle: 'معدات هواء مضغوط صناعية | أسطوانات وصمامات وتجهيز هواء — بيزدوار',
      seoDescription: 'سلاسل هواء مضغوط صناعية: تجهيز الهواء، الأسطوانات، الصمامات، الحساسات المغناطيسية والقوابض. استفسار بالموديل الدقيق من Bizdavar Group.',
      seoKeywords: 'هواء مضغوط, أسطوانة, صمام, تجهيز هواء, بيزدوار'
    },
    digiSystem: {
      crumb: 'Digi System',
      seoTitle: 'شراء Digi System | موازين وPOS للتجزئة | Bizdavar',
      seoDescription: 'توريد موازين وPOS من Digi System — SM-6000، W-5600SRX، LX-5600 وAW-5600. اختيار الموديل وفاتورة شفافة ولوجستيات — Bizdavar Group.',
      seoKeywords: 'Digi System, DIGI, SM-6000, POS, موازين تجزئة, Bizdavar'
    },
    teraoka: {
      crumb: 'Teraoka',
      seoTitle: 'شراء Teraoka Seiko | موازين وPOS — Bizdavar Group',
      seoDescription: 'توريد موازين وتوسيم وPOS من Teraoka Seiko — استشارة متعددة اللغات وفاتورة مبدئية ولوجستيات دولية — Bizdavar Group.',
      seoKeywords: 'Teraoka, موازين, POS, توسيم, Bizdavar'
    },
    marvispace: {
      crumb: 'MarviSpace',
      seoTitle: 'نموذج متجر جلدي | برمجة وتصميم ويب — Bizdavar',
      seoDescription: 'نموذج برمجة وتصميم متجر إلكتروني للمنتجات الجلدية: كتالوج مخصص وسلة ولوحة إدارة — marvispace.com — Bizdavar Group.',
      seoKeywords: 'متجر جلدي, تطوير متجر إلكتروني, نموذج تصميم مواقع, MarviSpace, Bizdavar'
    },
    bzDiamond: {
      crumb: 'BZ Diamond',
      seoTitle: 'نموذج تصميم متجر WooCommerce | ويب وSEO — Bizdavar',
      seoDescription: 'نموذج متجر إلكتروني: WooCommerce، بريد مؤسسي، SEO ودعم فني — خدمات تصميم الويب من Bizdavar Group.',
      seoKeywords: 'متجر WooCommerce, نموذج تصميم مواقع, SEO, Bizdavar'
    },
    supplifyTrade: {
      crumb: 'Supplify Trade',
      seoTitle: 'نموذج موقع B2B للتجارة الدولية | SEO — Bizdavar',
      seoDescription: 'نموذج موقع B2B مؤسسي: sourcing وتجارة دولية، هيكل محتوى، SEO ودعم فني — Bizdavar Group.',
      seoKeywords: 'تصميم ويب B2B, تجارة دولية, نموذج موقع, SEO, Bizdavar'
    },
    kayaOne: {
      crumb: 'Kaya One',
      seoTitle: 'نموذج موقع تجارة صناعية | موقع مؤسسي — Bizdavar',
      seoDescription: 'نموذج موقع مؤسسي للتجارة والحلول الصناعية: هيكل محتوى، SEO ودعم فني — Bizdavar Group.',
      seoKeywords: 'تصميم ويب مؤسسي, تجارة صناعية, نموذج موقع, Bizdavar'
    },
    asilFeed: {
      crumb: 'ASIL',
      seoTitle: 'نموذج موقع ASIL | خادم وبريد الشركة — Bizdavar',
      seoDescription: 'نموذج عمل: تصميم موقع وتشغيل خادم وبريد مؤسسي لعلامة ASIL لأعلاف الخيول والمواشي في دبي — Bizdavar Group.',
      seoKeywords: 'تصميم مواقع, تشغيل خادم, بريد مؤسسي, ASIL, أعلاف خيول, Bizdavar'
    },
    shop: {
      crumb: 'متجر بالدرهم',
      seoTitle: 'متجر بالدرهم | القائمة فارغة حالياً — Bizdavar',
      seoDescription: 'قائمة متجر درهم بيزدوار فارغة الآن. يُكتب سعر الدرهم فقط للصنف المسجّل في هذه القائمة.',
      seoKeywords: 'متجر درهم, AED, Bizdavar'
    },
    smmTurk: {
      crumb: 'SMM Turk',
      seoTitle: 'نموذج لوحة SMM | واجهة وSEO — Bizdavar',
      seoDescription: 'نموذج لوحة وتصميم ويب لخدمات SMM: واجهة، صفحات تحويل، SEO ودعم فني — Bizdavar Group.',
      seoKeywords: 'تصميم لوحة SMM, نموذج تصميم مواقع, تسويق رقمي, Bizdavar'
    },
    marviSociety: {
      crumb: 'Marvi Society',
      seoTitle: 'نموذج تطبيق iOS | Marvi Society — Bizdavar',
      seoDescription: 'نموذج تطوير تطبيق iOS: Marvi Society — نادٍ بدعوة يربط صنّاع المحتوى بأماكن إسطنبول. تصميم وتطوير ونشر على App Store — Bizdavar.',
      seoKeywords: 'تطبيق iOS, App Store, Marvi Society, تطوير موبايل, Bizdavar'
    },
    fxguardExchange: {
      crumb: 'FXGuard Exchange',
      seoTitle: 'نموذج FXGuard Exchange | منصة صرف تومان–ليرة — Bizdavar',
      seoDescription: 'نموذج تصميم FXGuard Exchange — صرف IRR ↔ TRY بأسعار حية وKYC وتتبع الطلبات. تطوير Bizdavar Group.',
      seoKeywords: 'FXGuard Exchange, تومان ليرة, fintech, أسعار صرف, Bizdavar'
    },
    biztejarat: {
      crumb: 'BizTejarat',
      seoTitle: 'نموذج SMM صناعي | محتوى B2B — Bizdavar',
      seoDescription: 'نموذج سابق لإدارة Instagram: محتوى منتجات صناعية B2B — المشروع لم يعد نشطاً. نفذته Bizdavar Group.',
      seoKeywords: 'SMM صناعي, محتوى B2B, إدارة Instagram, Bizdavar'
    },
    biztab: {
      crumb: 'BizTab',
      seoTitle: 'BizTab | مقياس حرارة جداري بلا تلامس — منتج Bizdavar',
      seoDescription: 'BizTab — أول مقياس حرارة جداري بلا تلامس صُمم في تبريز بواسطة فريق Bizdavar. خطأ أقل من ٠٫٣°م، معتمد من جامعة تبريز.',
      seoKeywords: 'BizTab, مقياس حرارة بلا تلامس, IoT, Bizdavar, تبريز'
    },
    bizpad: {
      crumb: 'BizPad',
      seoTitle: 'BizPad | وسادة تدفئة Padideh — منتج Bizdavar',
      seoDescription: 'BizPad — وسادة تدفئة Padideh محمولة للمنزل والسيارة وأسرة الحيوانات. صُممت في حاضنة جامعة تبريز. 5–12 فولت.',
      seoKeywords: 'BizPad, وسادة تدفئة, Padideh, Bizdavar, تبريز'
    },
    uwt: {
      crumb: 'UWT',
      seoTitle: 'توريد حساسات مستوى UWT | Rotonivo وNivoRadar — Bizdavar',
      seoDescription: 'حساسات مستوى UWT أصلية من ألمانيا للصوامع والخزانات. Rotonivo وVibranivo وNivoRadar وNivoGuide — استشارة فنية وفاتورة أولية ولوجستيات — Bizdavar Group.',
      seoKeywords: 'UWT, Rotonivo, NivoRadar, Vibranivo, حساس مستوى, Bizdavar'
    },
    bizsanitizerV5: {
      crumb: 'BizClean V5',
      seoTitle: 'BizClean V5 | معقم يدين آلي — Bizdavar',
      seoDescription: 'BizClean V5 — معقم يدين آلي بمستشعر فوق صوتي. صممه فريق Bizdavar خلال COVID-19، متوفر على Digikala.',
      seoKeywords: 'BizClean V5, معقم يدين, Bizdavar, Digikala'
    },
    bizseat: {
      crumb: 'BizSeat',
      seoTitle: 'BizSeat هو BizPad | وسادة التدفئة',
      seoDescription: 'BizSeat ليس خطاً منفصلاً — إنه اسم بيع وسادة التدفئة BizPad لعام ١٣٩٩. الصفحة الرئيسية BizPad.',
      seoKeywords: 'BizSeat, BizPad, وسادة تدفئة, Bizdavar, ديجي‌كالا'
    },
    bizpad: {
      crumb: 'BizPad',
      seoTitle: 'BizPad | وسادة تدفئة — حاضنة تبريز التقنية',
      seoDescription: 'BizPad (بیز پد) — وسادة التدفئة پدیده. صُممت وأُنتجت في حاضنة التكنولوجيا بجامعة تبريز بالتعاون مع ایمن سهند پدیده. ٥–١٢ فولت، محمولة للمنزل والسيارة.',
      seoKeywords: 'BizPad, وسادة تدفئة, پدیده, جامعة تبريز, ایمن سهند پدیده, Bizdavar'
    },
    fxguard: {
      crumb: 'FXGuard',
      seoTitle: 'FXGuard | سعّر على واتساب — من ٤٩$/شهر — Bizdavar',
      seoDescription: 'FXGuard لوحة تشغيل لمكاتب الصرافة والحوالات والمالية على واتساب الشركة. Cloud Start ٤٩$/شهر، Business من ٢٤٩$ مع حزمة FX، ترخيص من ٤٬٠٠٠$. عرض موجَّه — بلا كلمة مرور عامة.',
      seoKeywords: 'FXGuard, WhatsApp CRM, صرافة, أسعار, Bizdavar, fxguard.io'
    },
    fxguardAccounting: {
      crumb: 'FXGuard Accounting',
      seoTitle: 'FXGuard Accounting | قريباً — محاسبة suite FXGuard — Bizdavar',
      seoDescription: 'FXGuard Accounting قريباً — محاسبة لفرق الصرافة والشركات الصغيرة بجانب WhatsApp CRM. قائمة الانتظار مفتوحة. تطوير Bizdavar.',
      seoKeywords: 'FXGuard Accounting, محاسبة, قائمة انتظار, Bizdavar, fxguard.io'
    },
    bizswap: {
      crumb: 'BizSwap',
      seoTitle: 'BizSwap | بيع مسبق ومبادلة توكن Web3 — منتج Bizdavar',
      seoDescription: 'BizSwap — ربط محفظة، مبادلة on-chain، بيع مسبق للتوكن، slippage ولوحة إدارة BEP-20. تطوير فريق Bizdavar.',
      seoKeywords: 'BizSwap, DeFi, Web3, token swap, presale, BEP-20, Bizdavar'
    },
    articleDigitalMarketing: {
      crumb: 'التسويق الرقمي',
      seoTitle: 'كيف يزيد التسويق الرقمي المبيعات؟ | Bizdavar',
      seoDescription: 'تسويق رقمي عملي لنمو المبيعات: CRO، حملات إعلانية، SEO وأتمتة. دليل Bizdavar Group.',
      seoKeywords: 'تسويق رقمي, نمو المبيعات, CRO, SEO, Bizdavar'
    },
    articleWhatIsDm: {
      crumb: 'ما هو التسويق الرقمي',
      seoTitle: 'ما هو التسويق الرقمي؟ | دليل كامل — Bizdavar',
      seoDescription: 'ما هو التسويق الرقمي: سيو وإعلانات جوجل وSMM والمحتوى وقياس العملاء — مسار بيزدوار لإيران وتركيا.',
      seoKeywords: 'ما هو التسويق الرقمي, سيو, إعلانات جوجل, SMM, CRO, بيزدوار'
    },
    articleSmm: {
      crumb: 'SMM',
      seoTitle: 'إدارة وسائل التواصل (SMM) | Bizdavar',
      seoDescription: 'استراتيجية SMM: إنشاء محتوى، تقويم نشر، تصميم وإعلانات مستهدفة. دليل Bizdavar Group.',
      seoKeywords: 'SMM, إدارة وسائل التواصل, Instagram, LinkedIn, Bizdavar'
    },
    articleFastStudio: {
      crumb: 'Fast Studio',
      seoTitle: 'موقع إنجليزي خلال ٥ أيام — Fast Studio لأمريكا وأوروبا | Bizdavar',
      seoDescription: 'Fast Web Studio من ٩٩$ / ~€90: مواقع إنجليزية LTR وStripe وZoom وفاتورة USD أو EUR.',
      seoKeywords: 'Fast Web Studio, موقع خلال ٥ أيام, تصميم مواقع أمريكا, فاتورة يورو, بيزدوار'
    },
    articleWebsiteSpeed5Days: {
      crumb: 'قائمة ٥ أيام',
      seoTitle: 'قائمة إطلاق موقع خلال ٥ أيام | Bizdavar',
      seoDescription: 'قائمة عملية للإطلاق خلال ٥ أيام مع Fast Web Studio.',
      seoKeywords: 'موقع سريع, Fast Studio, Bizdavar'
    },
    articleCustomWebApp: {
      crumb: 'ويب وتطبيق مخصص',
      seoTitle: 'ويب وتطبيق مخصص — دليل الاختيار | Bizdavar',
      seoDescription: 'متى يكفي Fast ومتى تحتاج ويب أب أو تطبيق مخصص.',
      seoKeywords: 'ويب أب, مشروع مخصص, Bizdavar'
    },
    articleIndustrialSensors: {
      crumb: 'حساسات VEGA',
      seoTitle: 'اختيار حساسات VEGA الصناعية — دليل التوريد | Bizdavar',
      seoDescription: 'دليل حساسات VEGA ومضخات P-Series وSafeVader. استشارة فنية وتوريد دولي — Bizdavar Group.',
      seoKeywords: 'حساس VEGA, معدات صناعية, Bizdavar'
    },
    articleAboutBizdavar: {
      crumb: 'عن Bizdavar Group',
      seoTitle: 'ما هي Bizdavar Group؟ — التاريخ والفريق و١١ دولة | دليل كامل',
      seoDescription: 'ملف Bizdavar Group: المؤسس Ersan Jahed Tabrizi، أكثر من ١٠٠ مشروع، fintech وتصميم ويب وتوريد VEGA/Prosense في ١١ دولة.',
      seoKeywords: 'Bizdavar Group, التاريخ, Ersan Jahed Tabrizi'
    },
    articleVegaSupplyIran: {
      crumb: 'توريد VEGA لإيران',
      seoTitle: 'توريد حساسات VEGA إلى كل الدول دوليًا | Bizdavar',
      seoDescription: 'كيف تشتري حساسات VEGA الأصلية لمشاريع في كل الدول — استشارة وفاتورة مبدئية ولوجستيات من مكتب Bizdavar في إسطنبول.',
      seoKeywords: 'شراء VEGA إيران, توريد VEGA, VEGAPULS, Bizdavar إسطنبول'
    },
    articleMultilingualWeb: {
      crumb: 'موقع متعدد اللغات',
      seoTitle: 'مواقع متعددة اللغات لإيران وتركيا | Bizdavar',
      seoDescription: 'مواقع fa/tr/en مع hreflang وثقة محلية — دليل Bizdavar للأعمال ذات السوقين.',
      seoKeywords: 'موقع متعدد اللغات, hreflang, Bizdavar'
    }
  };

  var conversionsRu = {
    fabLabel: 'Бесплатная консультация',
    fabAria: 'Бесплатная консультация в WhatsApp',
    waDefault: 'Здравствуйте, пишу с сайта bizdavar.com.',
    waVega: 'Здравствуйте, запрос цены на датчики VEGA — bizdavar.com',
    waUwt: 'Здравствуйте, запрос цены на датчики UWT — bizdavar.com',
    waProsense: 'Здравствуйте, запрос цены на Prosense — bizdavar.com',
    waFast: 'Здравствуйте, хочу консультацию по Fast Web Studio — bizdavar.com',
    waLiqui: 'Здравствуйте, запрос цены на Liqui Moly — bizdavar.com',
    waGamak: 'Здравствуйте, запрос цены на моторы Gamak — bizdavar.com',
    waFxguard: 'Здравствуйте, хочу демо FXGuard CRM — bizdavar.com',
    waContact: 'Здравствуйте, пишу с сайта bizdavar.com.'
  };

  var conversionsAr = {
    fabLabel: 'استشارة مجانية',
    fabAria: 'استشارة مجانية عبر واتساب',
    waDefault: 'مرحباً، أراسل من موقع bizdavar.com.',
    waVega: 'مرحباً، أطلب عرض سعر لحساسات VEGA — bizdavar.com',
    waUwt: 'مرحباً، أطلب عرض سعر لحساسات UWT — bizdavar.com',
    waProsense: 'مرحباً، أطلب عرض سعر Prosense — bizdavar.com',
    waFast: 'مرحباً، أريد استشارة حول Fast Web Studio — bizdavar.com',
    waLiqui: 'مرحباً، أطلب سعر Liqui Moly — bizdavar.com',
    waGamak: 'مرحباً، أطلب عرض سعر محركات Gamak — bizdavar.com',
    waFxguard: 'مرحباً، أريد تجربة FXGuard CRM — bizdavar.com',
    waContact: 'مرحباً، أراسل من موقع bizdavar.com.'
  };

  var contactPageRu = {
    connectTitle: 'Каналы связи',
    websites: 'Сайты',
    title: 'Контакты',
    mapImgAlt: 'Международное сотрудничество — Bizdavar Group',
    heroTitle: 'Готовы к бесплатной консультации',
    heroDesc: 'Заполните форму ниже или свяжитесь с командой Bizdavar напрямую.',
    formTitle: 'Форма обратной связи',
    formDesc: 'Поля со звёздочкой обязательны.',
    subtitle: 'Заполните форму или напишите в WhatsApp — ответ в рабочие часы',
    firstName: 'Имя',
    lastName: 'Фамилия',
    placeholderFirstName: 'Ваше имя',
    placeholderLastName: 'Ваша фамилия',
    email: 'Email',
    phone: 'Телефон / WhatsApp',
    service: 'Тип услуги',
    servicePlaceholder: 'Выберите…',
    message: 'Ваше сообщение',
    messagePlaceholder: 'Кратко опишите ваш запрос…',
    privacyBefore: 'Я согласен с',
    privacyLink: 'политикой конфиденциальности',
    privacyAfter: '.',
    submit: 'Отправить в WhatsApp',
    submitEmail: 'Отправить запрос',
    formWhatsappHint: 'Сообщение откроется в WhatsApp — быстрее, чем email.',
    formNote: 'Данные используются только для ответа на ваш запрос.',
    formSending: 'Отправка…',
    formSuccess: 'Сообщение отправлено. Мы свяжемся с вами в ближайшее время.',
    formError: 'Ошибка отправки. Повторите попытку или напишите на info@bizdavar.com.',
    geoText: 'Консультация на русском из Стамбула и Дубая — Zoom/Meet или WhatsApp. Счёт в USD или EUR.',
    waTr: 'WhatsApp Турция',
    waIr: 'WhatsApp персидский'
  };

  var contactPageAr = {
    connectTitle: 'قنوات التواصل',
    websites: 'المواقع',
    title: 'اتصل بنا',
    mapImgAlt: 'تعاون دولي — Bizdavar Group',
    heroTitle: 'جاهزون للاستشارة المجانية',
    heroDesc: 'املأ النموذج أدناه أو تواصل مباشرة مع فريق Bizdavar.',
    formTitle: 'نموذج طلب التواصل',
    formDesc: 'الحقول المميزة بـ * إلزامية.',
    subtitle: 'املأ النموذج أو راسلنا على واتساب — الرد خلال ساعات العمل',
    firstName: 'الاسم',
    lastName: 'اسم العائلة',
    placeholderFirstName: 'اسمك',
    placeholderLastName: 'اسم العائلة',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف / واتساب',
    service: 'نوع الخدمة',
    servicePlaceholder: 'اختر…',
    message: 'رسالتك',
    messagePlaceholder: 'صف احتياجك باختصار…',
    privacyBefore: 'أوافق على',
    privacyLink: 'سياسة الخصوصية',
    privacyAfter: '.',
    submit: 'إرسال عبر واتساب',
    submitEmail: 'إرسال الطلب',
    formWhatsappHint: 'تُفتح رسالتك مباشرة في واتساب — أسرع من البريد.',
    formNote: 'تُستخدم معلوماتك فقط للرد على طلبك.',
    formSending: 'جارٍ الإرسال…',
    formSuccess: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.',
    formError: 'فشل الإرسال. حاول مرة أخرى أو راسل info@bizdavar.com.',
    geoText: 'استشارة بالعربية من دبي وإسطنبول — Zoom/Meet أو واتساب. فاتورة بالدولار أو اليورو.',
    waTr: 'واتساب تركيا',
    waIr: 'واتساب فارسي'
  };

  var homeRu = {
    heroBadge: 'Bizdavar Group — цифровое агентство',
    heroTitle: 'Развивайте бизнес с',
    heroTitleSpan: 'умными цифровыми',
    heroTitleEnd: 'решениями',
    heroDesc: 'Сайты Fast Web Studio, цифровой маркетинг, FXGuard, поставки VEGA, Gamak, Teltonika, мотоэкипировка и автозапчасти — офисы в Турции, Армении, Дубае и других странах.',
    viewServices: 'Смотреть услуги',
    heroFast: 'Сайт от $99 — 5 дней',
    heroIndustrial: 'Промышленный запрос',
    heroVisualAlt: 'Радарный датчик уровня на промышленном резервуаре — поставки Bizdavar',
    heroDigitalAlt: 'Студия веб-дизайна и цифровая панель Bizdavar',
    heroChipVega: 'Каталог VEGA',
    heroChipMoto: 'Мотомагазин',
    heroChipFast: 'Сайт от $99',
    statProjectsValue: '+100',
    statCountriesValue: '11',
    statYearsValue: '2013',
    statFastValue: '5 дней',
    statFast: 'Сдача сайта',
    marqueeAria: 'Промышленные и цифровые бренды Bizdavar',
    marqueeLabel: 'Бренды, которые мы поставляем и создаём',
    pathEyebrow: 'Три пути сотрудничества',
    pathTitle: 'С чего начать?',
    pathDesc: 'Промпоставки, продукты Bizdavar или цифровые услуги — выберите путь',
    pathSupplyAlt: 'КИП, готовый к поставке на объект по всему миру',
    pathProductsAlt: 'WhatsApp CRM и программные продукты Bizdavar',
    pathDigitalAlt: 'Студия сайтов, приложений и цифрового маркетинга',
    svcDmImgAlt: 'Цифровой маркетинг и реклама',
    svcWebImgAlt: 'Английский сайт Fast Web Studio',
    svcSmmImgAlt: 'Ведение соцсетей',
    svcAppsImgAlt: 'Разработка приложений и систем',
    svcServerImgAlt: 'Управление серверами и инфраструктурой',
    svcFieldImgAlt: 'Камеры и электрика в Тебризе',
    fastImgAlt: 'Английский сайт за пять рабочих дней',
    intentNavLabel: 'Быстрый запрос поставки',
    intentVega: 'Купить VEGA',
    intentProsense: 'Детектор Prosense',
    intentLiqui: 'Liqui Moly',
    intentTeltonika: 'Трекер Teltonika',
    intentGamak: 'Двигатель Gamak',
    intentDigi: 'Весы Digi',
    intentTeraoka: 'Весы Teraoka',
    intentMoto: 'Мотоэкипировка',
    intentCar: 'Автозапчасти',
    intentOstrich: 'Страусиная кожа',
    intentQuote: 'Бесплатный запрос',
    leadPathsEyebrow: 'Быстрый старт',
    leadPathsTitle: 'Как вы хотите с нами работать?',
    leadPathsDesc: 'Выберите путь — обычно отвечаем в течение 24 часов',
    leadPaths: [
      { icon: 'desktop', title: 'Сайт и онлайн-продажи', desc: 'Fast Web Studio — от $99, сдача за 5 дней, WhatsApp и форма лидов', cta: 'Смотреть тарифы', url: '/ru/pages/fast' },
      { icon: 'factory', title: 'Промышленные поставки', desc: 'VEGA, Gamak, Teltonika, мотоэкипировка и автозапчасти — запрос с техконсультацией', cta: 'Промышленный запрос', url: '/ru/pages/contact?service=industrial' },
      { icon: 'phone', title: 'Бесплатная консультация', desc: 'Веб, маркетинг, FXGuard CRM или кастомный проект — без обязательств', cta: 'Связаться', url: '/ru/pages/contact' }
    ],
    heroCard: 'Цифровой маркетинг · Веб-дизайн · Промышленность',
    statProjects: 'Цифровых проектов',
    statCountries: 'Активных стран',
    statYears: 'Год основания',
    featSectionTitle: 'Почему Bizdavar',
    featFast: 'Быстрая поставка',
    featFastDesc: 'Английские сайты от $99 / ~€90 за 5 дней',
    featGlobal: 'Глобальный охват',
    featGlobalDesc: 'Проекты по всему миру',
    featIndustrial: 'Промышленная экспертиза',
    featIndustrialDesc: 'VEGA, Gamak, Teltonika, мотоэкипировка и автозапчасти',
    featResults: 'Измеримый результат',
    featResultsDesc: 'Рост конверсии и бренда',
    svcEyebrow: 'Экспертные услуги',
    svcTitle: 'Комплексные решения Bizdavar Group',
    svcDesc: 'Шесть направлений — цифровые, софт и технический монтаж (Тебриз)',
    svcDmDesc: 'Стратегия, рекламные кампании, SEO и CRO для роста онлайн-продаж.',
    svcWebDesc: 'Корпоративные сайты, магазины и лендинги — быстрая сдача через Fast Web Studio.',
    svcSmmDesc: 'Контент, ведение страниц и таргетированная реклама в соцсетях.',
    svcAppsDesc: 'Android, iOS, веб-приложения и корпоративные системы.',
    svcServerDesc: 'Настройка, безопасность, бэкапы, мониторинг и миграция серверов.',
    svcFieldDesc: 'CCTV, проводка и скрытое освещение — Тебриз.',
    svcIndDesc: 'Датчики VEGA, двигатели Gamak, мотоэкипировка и автозапчасти — техконсультация.',
    svcPlans: 'Тарифы и цены',
    fastTitle: 'Профессиональный сайт за 5 дней!',
    fastDesc: 'Запуститесь на этой неделе — Fast Web Studio',
    fastBtn: 'Смотреть тарифы',
    aboutTag: 'О нас',
    aboutTitle: 'Bizdavar Group — партнёр роста вашего бизнеса',
    aboutP1: 'Большинство клиентов по всему миру покупают промпоставки: VEGA, Prosense, Liqui Moly. Рядом делаем сайты, маркетинг и ПО вроде FXGuard.',
    aboutP2: 'Цифровая инфраструктура, домены, SSL и безопасность — тоже наши услуги. Международный хостинг и домены через <a href="https://netinode.net/" class="service-card__link" target="_blank" rel="noopener noreferrer">Netinode</a>.',
    aboutHeroImage: 'assets/images/content/home-about.webp',
    aboutHeroAlt: 'Промышленные датчики и цифровая панель на рабочем столе Bizdavar',
    aboutMore: 'Подробнее о Bizdavar',
    aboutInfra: 'Управление инфраструктурой',
    ownedEyebrow: 'Сделано Bizdavar',
    ownedTitle: 'Что делаем сами',
    ownedDesc: 'WhatsApp CRM и BizSwap — живые продукты. Произведённое железо — в достижениях компании.',
    ownedCta: 'Все продукты',
    ownedAchievements: 'Достижения и производство',
    clientsTitle: 'Услуги и продукты на практике',
    clientsDesc: 'Веб-дизайн, продукты FXGuard и Fast Web Studio, промышленные поставки',
    clientsAll: 'Смотреть всё портфолио',
    blogTitle: 'Последние статьи',
    blogAll: 'Все материалы блога',
    faqTitle: 'Частые вопросы',
    ctaTitle: 'Нужен сайт, FXGuard или поставка VEGA?',
    ctaDesc: 'Консультация на русском — форма, Zoom/Meet или WhatsApp. Счёт в USD или EUR.',
    ctaForm: 'Запросить расчёт',
    faqs: [
      { q: 'С какого года работает Bizdavar Group?', a: 'С 2013 года, основатель — Эрсан Джахед Табризи. Более 100 проектов в 11 странах.' },
      { q: 'Какие услуги предоставляет Bizdavar?', a: 'Шесть направлений: цифровой маркетинг, веб и web app, мобильные приложения и системы, серверы, SMM и технический монтаж (CCTV, проводка, освещение). Продукты и промышленные бренды — на странице продуктов.' },
      { q: 'Сколько занимает разработка сайта?', a: 'С Fast Web Studio — от 5 рабочих дней, тарифы от $99 до $299.' },
      { q: 'Как проверить надёжность Bizdavar?', a: 'LinkedIn основателя, портфолио, сертификаты Google и info@bizdavar.com.' },
      { q: 'Какие промышленные бренды вы поставляете?', a: 'VEGA, UWT, Prosense, Liqui Moly, Blue Print, Gamak, Teraoka, мотоэкипировка, автозапчасти и иранская страусиная кожа.' }
    ]
  };

  var homeAr = {
    heroBadge: 'Bizdavar Group — وكالة تسويق رقمي',
    heroTitle: 'نمِّ عملك مع',
    heroTitleSpan: 'حلول رقمية',
    heroTitleEnd: 'ذكية',
    heroDesc: 'مواقع Fast Web Studio وتسويق رقمي وFXGuard وتوريد VEGA وGamak وTeltonika ومعدات الدراجات وقطع السيارات — مكاتب في إيران وتركيا وأرمينيا ودبي.',
    viewServices: 'عرض الخدمات',
    heroFast: 'موقع من $99 — ٥ أيام',
    heroIndustrial: 'عرض سعر صناعي',
    heroVisualAlt: 'حساس مستوى راداري على خزان صناعي — توريد بيزدوار',
    heroDigitalAlt: 'استوديو تصميم المواقع ولوحة رقمية من بيزدوار',
    heroChipVega: 'كتالوج VEGA',
    heroChipMoto: 'متجر الدراجات',
    heroChipFast: 'موقع من ٩٩ دولاراً',
    statProjectsValue: '+١٠٠',
    statCountriesValue: '١١',
    statYearsValue: '٢٠١٣',
    statFastValue: '٥ أيام',
    statFast: 'تسليم الموقع',
    marqueeAria: 'علامات بيزدوار الصناعية والرقمية',
    marqueeLabel: 'علامات نوفرها ونبنيها',
    pathEyebrow: 'ثلاثة مسارات للتعاون',
    pathTitle: 'من أين نبدأ؟',
    pathDesc: 'توريد صناعي أو منتجات بيزدوار أو خدمات رقمية — اختر المسار المناسب',
    pathSupplyAlt: 'أجهزة قياس جاهزة للتسليم إلى مشروع في إيران',
    pathProductsAlt: 'WhatsApp CRM ومنتجات برمجيات بيزدوار',
    pathDigitalAlt: 'استوديو المواقع والتطبيقات والتسويق الرقمي',
    svcDmImgAlt: 'تسويق رقمي وإعلانات',
    svcWebImgAlt: 'تصميم موقع إنجليزي Fast Web Studio',
    svcSmmImgAlt: 'إدارة شبكات اجتماعية',
    svcAppsImgAlt: 'تطوير تطبيقات وأنظمة',
    svcServerImgAlt: 'إدارة الخوادم والبنية التحتية',
    svcFieldImgAlt: 'كاميرات وتمديدات في تبريز',
    fastImgAlt: 'موقع إنجليزي خلال خمسة أيام عمل',
    intentNavLabel: 'طلب توريد سريع',
    intentVega: 'شراء VEGA',
    intentProsense: 'كاشف Prosense',
    intentLiqui: 'Liqui Moly',
    intentTeltonika: 'متعقب Teltonika',
    intentGamak: 'محرك Gamak',
    intentDigi: 'ميزان Digi',
    intentTeraoka: 'ميزان Teraoka',
    intentMoto: 'معدات الدراجات النارية',
    intentCar: 'قطع السيارات',
    intentOstrich: 'جلد النعام',
    intentQuote: 'عرض سعر مجاني',
    leadPathsEyebrow: 'بداية سريعة',
    leadPathsTitle: 'كيف تريد العمل معنا؟',
    leadPathsDesc: 'اختر المسار — نرد عادةً خلال ٢٤ ساعة',
    leadPaths: [
      { icon: 'desktop', title: 'موقع ومبيعات أونلاين', desc: 'Fast Web Studio — من $99، تسليم خلال ٥ أيام، واتساب ونموذج leads', cta: 'عرض الباقات', url: '/ar/pages/fast' },
      { icon: 'factory', title: 'توريد صناعي', desc: 'VEGA وGamak وTeltonika ومعدات الدراجات وقطع السيارات — عرض سعر مع استشارة فنية', cta: 'استعلام صناعي', url: '/ar/pages/contact?service=industrial' },
      { icon: 'phone', title: 'استشارة مجانية', desc: 'ويب، تسويق، FXGuard CRM أو مشروع مخصص — بدون التزام', cta: 'اتصل بنا', url: '/ar/pages/contact' }
    ],
    heroCard: 'تسويق رقمي · تصميم ويب · صناعي',
    statProjects: 'مشاريع رقمية',
    statCountries: 'دول نشطة',
    statYears: 'سنة التأسيس',
    featSectionTitle: 'لماذا بيزدوار',
    featFast: 'تسليم سريع',
    featFastDesc: 'مواقع إنجليزية من ٩٩$ / ~€90 خلال ٥ أيام',
    featGlobal: 'انتشار عالمي',
    featGlobalDesc: 'مشاريع إيران وتركيا والعالم',
    featIndustrial: 'خبرة صناعية',
    featIndustrialDesc: 'VEGA وGamak وTeltonika ومعدات الدراجات وقطع السيارات',
    featResults: 'نتائج قابلة للقياس',
    featResultsDesc: 'نمو التحويل والعلامة',
    svcEyebrow: 'خدمات متخصصة',
    svcTitle: 'حلول شاملة من Bizdavar Group',
    svcDesc: 'ستة محاور — رقمي وبرمجي وتركيبات فنية (تبريز)',
    svcDmDesc: 'استراتيجية وحملات وإعلانات وSEO وتحسين التحويل لنمو المبيعات.',
    svcWebDesc: 'مواقع شركات ومتاجر ولاندينغ — تسليم سريع عبر Fast Web Studio.',
    svcSmmDesc: 'إنتاج محتوى وإدارة صفحات وإعلانات مستهدفة على الشبكات.',
    svcAppsDesc: 'Android وiOS وتطبيقات ويب وأنظمة مؤسسية.',
    svcServerDesc: 'إعداد وأمان ونسخ احتياطي ومراقبة وترحيل خوادم.',
    svcFieldDesc: 'كاميرات وتمديدات وإضاءة مخفية — تبريز.',
    svcIndDesc: 'حساسات VEGA ومحركات Gamak ومعدات الدراجات وقطع السيارات مع استشارة فنية.',
    svcPlans: 'الباقات والأسعار',
    fastTitle: 'موقع احترافي خلال ٥ أيام!',
    fastDesc: 'انطلق هذا الأسبوع — Fast Web Studio',
    fastBtn: 'عرض الباقات',
    aboutTag: 'من نحن',
    aboutTitle: 'Bizdavar Group — شريك نمو أعمالك',
    aboutP1: 'معظم عملائنا في إيران يشترون التوريد الصناعي: VEGA وProsense وLiqui Moly. إلى جانبه نبني المواقع والتسويق وبرمجيات مثل FXGuard.',
    aboutP2: 'البنية الرقمية والنطاقات وSSL والأمان جزء من خدماتنا أيضاً — استضافة ونطاقات دولية عبر <a href="https://netinode.net/" class="service-card__link" target="_blank" rel="noopener noreferrer">Netinode</a>.',
    aboutHeroImage: 'assets/images/content/home-about.webp',
    aboutHeroAlt: 'حساسات صناعية ولوحة رقمية على مكتب عمل بيزدوار',
    aboutMore: 'المزيد عن Bizdavar',
    aboutInfra: 'إدارة البنية',
    ownedEyebrow: 'صنع بيزدوار',
    ownedTitle: 'ما نصنعه بأنفسنا',
    ownedDesc: 'WhatsApp CRM وBizSwap — منتجات حية. العتاد المُنتَج في إنجازات الشركة.',
    ownedCta: 'عرض كل المنتجات',
    ownedAchievements: 'إنجازات وإنتاج',
    clientsTitle: 'الخدمات والمنتجات عملياً',
    clientsDesc: 'تصميم مواقع ومنتجات FXGuard وFast Web Studio وتوريد العلامات الصناعية',
    clientsAll: 'عرض كل الأعمال',
    blogTitle: 'أحدث المقالات',
    blogAll: 'كل مقالات المدونة',
    faqTitle: 'الأسئلة الشائعة',
    ctaTitle: 'تحتاج موقعاً أو FXGuard أو توريد VEGA؟',
    ctaDesc: 'استشارة بالعربية — النموذج أو Zoom/Meet أو واتساب. الفاتورة بالدولار أو اليورو.',
    ctaForm: 'طلب عرض سعر',
    faqs: [
      { q: 'منذ متى تعمل مجموعة Bizdavar؟', a: 'منذ ٢٠١٣، أسسها إرسان جاهد تبريزي — أكثر من ١٠٠ مشروع في ١١ دولة.' },
      { q: 'ما الخدمات التي تقدمها Bizdavar؟', a: 'ستة محاور: تسويق رقمي، ويب وweb app، تطبيقات وأنظمة، خوادم، SMM وتركيبات فنية (كاميرات وتمديدات وإضاءة). المنتجات والعلامات الصناعية في صفحة المنتجات.' },
      { q: 'كم يستغرق تصميم الموقع؟', a: 'مع Fast Web Studio التسليم من ٥ أيام عمل، باقات من $99 إلى $299.' },
      { q: 'كيف أتحقق من موثوقية Bizdavar؟', a: 'LinkedIn المؤسس، الأعمال، شهادات Google وinfo@bizdavar.com.' },
      { q: 'ما العلامات الصناعية التي تورّدونها؟', a: 'VEGA وUWT وProsense وLiqui Moly وBlue Print وGamak وTeraoka ومعدات الدراجات وقطع السيارات وجلد النعام الإيراني.' }
    ]
  };

  var homeSectionsRu = {
    trustMetrics: [
      { value: '+100', label: 'Цифровых проектов' },
      { value: '11', label: 'Активных стран' },
      { value: '12+', label: 'Лет опыта' },
      { value: '35', label: 'Проектов и брендов' }
    ],
    processSteps: [
      { num: '01', title: 'Анализ и консультация', desc: 'Цели бизнеса, аудитория и цифровые приоритеты — бесплатная первичная консультация.' },
      { num: '02', title: 'Проектирование решения', desc: 'Стратегия, выбор платформы и план исполнения под бюджет и сроки.' },
      { num: '03', title: 'Реализация и сдача', desc: 'Профессиональная реализация — от кампаний до сайтов и промышленных поставок.' },
      { num: '04', title: 'Поддержка и рост', desc: 'Непрерывная оптимизация, прозрачная отчётность и долгосрочное партнёрство.' }
    ],
    process: {
      eyebrow: 'Как мы работаем',
      title: 'Профессиональный процесс сотрудничества',
      desc: 'От первой консультации до сдачи и поддержки — понятный и отслеживаемый путь'
    },
    credibility: {
      eyebrow: 'Доверие и опыт',
      title: 'Почему Bizdavar Group?',
      desc: 'Проверенные данные из профессионального профиля, портфолио и истории поставок',
      projects: 'Веб- и платформенные проекты',
      countries: 'Страны',
      years: 'Лет опыта',
      founded: 'Основана',
      foundedDisplay: '2013',
      sources: 'Источники',
      founderLinkedin: 'LinkedIn основателя',
      founderSite: 'Личный сайт основателя',
      portfolio: 'Портфолио',
      fullAbout: 'Полная страница о нас'
    },
    geo: {
      summary: 'Услуги по всему миру — офисы в Турции, Армении, Дубае и других странах · многоязычная поддержка, WhatsApp и международная доставка.',
      hubs: [
        { city: 'Тебриз', country: '', role: 'Офис по всему миру · промышленные и цифровые проекты' },
        { city: 'Стамбул', country: 'Турция', role: 'Офис в Турции · финтех и международные операции' },
        { city: 'Ереван', country: 'Армения', role: 'Офис в Армении · Bizdavar Group LLC' },
        { city: 'Дубай', country: 'ОАЭ', role: 'Офис в Дубае · региональные операции' }
      ]
    },
    industrial: {
      eyebrow: 'Промышленное оборудование',
      title: 'Поставки надёжных брендов и оборудования',
      desc: 'Датчики, детекторы, моторы и насосы — технический подбор, прайс и международная логистика для B2B',
      ctaTitle: 'Нужна консультация по поставкам?',
      ctaDesc: 'Подбор модели, международная закупка, перевозка и таможня — команда Bizdavar',
      ctaBtn: 'Форма запроса поставки',
      ctaLink: 'Промышленные услуги',
      visualAlt: 'Экспортный ящик промышленного оборудования для проекта по всему миру',
      visualLead: 'От запроса до поставки на объект',
      visualNote: 'Назовите модель — проформа на фарси и логистика до объекта по всему миру.',
      step1: 'Подбор модели',
      step2: 'Проформа на фарси',
      step3: 'Международная доставка',
      products: [
        { name: 'VEGA', title: 'Датчики и КИП', desc: 'Уровень, давление, расход — нефть, нефтехимия и вода', badge: 'Германия', tags: ['VEGAPULS', 'VEGABAR', 'VEGAPOINT'], cta: 'Смотреть каталог' },
        { name: 'UWT', title: 'Уровень силоса и резервуара', desc: 'Сигнализаторы и радар для сыпучих и жидкостей — Rotonivo, Vibranivo, NivoRadar', badge: 'Германия', tags: ['Rotonivo', 'NivoRadar', 'Vibranivo'], cta: 'Каталог UWT' },
        { name: 'Prosense', title: 'Газовые и пламенные детекторы', desc: 'Стационарные и портативные системы с сертификацией SIL2', badge: 'Турция', tags: ['PQ+', 'SafeVader', 'PPS'], cta: 'Линейки продуктов' },
        { name: 'Teltonika', title: 'GPS и Fleet Telematics', desc: 'Трекеры флота, CAN/OBD, BLE, видео и IoT — FMB920 · FMC650 · FTC305', badge: 'Литва', tags: ['FMB920', 'FTC305', 'DualCam'], cta: 'Каталог Teltonika' },
        { name: 'Gamak', title: 'Промышленные электродвигатели', desc: 'Трёхфазные и однофазные моторы — поставка и техподдержка', badge: 'Турция', tags: ['IE2/IE3', 'Фланец', 'Под проект'], cta: 'О Gamak' },
        { name: 'Pneumatic', title: 'Промышленная пневматика', desc: 'Подготовка воздуха, цилиндры, клапаны и магнитные датчики', badge: 'Турция', tags: ['FRL', 'Цилиндр', 'Клапан'], cta: 'Каталог пневматики' },
        { name: 'Teraoka', title: 'Весы и магазинное оборудование', desc: 'Полная линейка Teraoka Seiko — весы, этикетирование, POS', badge: 'Япония', tags: ['Scales', 'Labeling', 'POS'], cta: 'Смотреть бренд' },
        { name: 'Liqui Moly', title: 'Масла и присадки', desc: 'Моторные масла, Octane Plus, дизельные присадки и автохимия — цены в USD', badge: 'Германия', tags: ['Octane Plus', 'Top Tec', '5W-30'], cta: 'Каталог и цены' },
        { name: 'Blue Print', title: 'Автозапчасти', desc: 'Фильтры, тормоза, сцепление и подвеска для азиатских авто — поставка по всему миру', badge: 'Германия', tags: ['Фильтры', 'Тормоза', 'Сцепление'], cta: 'Каталог Blue Print' },
        { name: 'Auto-Moto', title: 'Мотоэкипировка', desc: 'Шлемы, куртки, перчатки, штаны, ботинки, интеркомы и защита — цена на карточке в долларах с международной доставкой', badge: 'Новое', tags: ['Шлемы', 'Куртки', 'Ботинки'], cta: 'Каталог и запрос' },
        { name: 'Car Parts', title: 'Колодки и диски', desc: 'Колодки, диски и тормозные детали по марке и модели — цена в USD с доставкой', badge: 'Новое', tags: ['Колодки', 'Диски', 'Оригинал'], cta: 'Магазин тормозов' },
        { name: 'Ostrich', title: 'Страусиная кожа', desc: 'Выделываем по всему миру, от сырья до кожи, готовой к раскрою. Краст от $6.50 за квадратный фут, окрашенная от $8.50, нога от $6.', badge: 'Опт', tags: ['Краст', 'Окрашенная', 'Нога'], cta: 'Оптовый каталог' }
      ]
    }
  };

  var homeSectionsAr = {
    trustMetrics: [
      { value: '+١٠٠', label: 'مشاريع رقمية' },
      { value: '١١', label: 'دول نشطة' },
      { value: '١٢+', label: 'سنوات خبرة' },
      { value: '٣٥', label: 'مشاريع وعلامات' }
    ],
    processSteps: [
      { num: '٠١', title: 'تحليل واستشارة', desc: 'أهداف العمل والجمهور وأولويات رقمية — استشارة أولية مجانية.' },
      { num: '٠٢', title: 'تصميم الحل', desc: 'استراتيجية واختيار المنصة وخطة تنفيذ وفق الميزانية والجدول.' },
      { num: '٠٣', title: 'تنفيذ وتسليم', desc: 'تنفيذ احترافي — من الحملات إلى المواقع والتوريد الصناعي.' },
      { num: '٠٤', title: 'دعم ونمو', desc: 'تحسين مستمر وتقارير شفافة وشراكة طويلة الأمد.' }
    ],
    process: {
      eyebrow: 'طريقة عملنا',
      title: 'مسار تعاون احترافي',
      desc: 'من الاستشارة الأولى إلى التسليم والدعم — مسار واضح وقابل للمتابعة'
    },
    credibility: {
      eyebrow: 'الثقة والخبرة',
      title: 'لماذا Bizdavar Group؟',
      desc: 'بيانات موثقة من الملف المهني والأعمال وسجل التنفيذ',
      projects: 'مشاريع ويب ومنصات',
      countries: 'دول',
      years: 'سنوات خبرة',
      founded: 'تأسست',
      foundedDisplay: '٢٠١٣',
      sources: 'المصادر',
      founderLinkedin: 'LinkedIn المؤسس',
      founderSite: 'الموقع الشخصي للمؤسس',
      portfolio: 'الأعمال',
      fullAbout: 'صفحة من نحن كاملة'
    },
    geo: {
      summary: 'خدمات في إيران وتركيا و١١ دولة — مكاتب في إيران وتركيا وأرمينيا ودبي · دعم متعدد اللغات وواتساب وتسليم دولي.',
      hubs: [
        { city: 'تبريز', country: 'إيران', role: 'مكتب إيران · مشاريع صناعية ورقمية' },
        { city: 'إسطنبول', country: 'تركيا', role: 'مكتب تركيا · فنتك وعمليات دولية' },
        { city: 'يريفان', country: 'أرمينيا', role: 'مكتب أرمينيا · Bizdavar Group LLC' },
        { city: 'دبي', country: 'الإمارات', role: 'مكتب دبي · عمليات إقليمية' }
      ]
    },
    industrial: {
      eyebrow: 'معدات صناعية',
      title: 'توريد علامات ومعدات موثوقة',
      desc: 'حساسات وكواشف ومحركات ومضخات — اختيار فني وعروض أسعار ولوجستيات دولية لـ B2B',
      ctaTitle: 'تحتاج استشارة توريد؟',
      ctaDesc: 'اختيار الموديل والشراء الدولي والشحن والجمارك — فريق Bizdavar الفني',
      ctaBtn: 'نموذج استعلام التوريد',
      ctaLink: 'خدمات صناعية',
      visualAlt: 'صندوق تصدير لمعدات صناعية جاهزة لمشروع في إيران',
      visualLead: 'من الاستفسار حتى التسليم في الموقع',
      visualNote: 'حدّدوا الموديل — عرض سعر بالفارسية ولوجستيات حتى المشروع في إيران.',
      step1: 'اختيار الموديل',
      step2: 'عرض سعر بالفارسية',
      step3: 'تسليم دولي',
      products: [
        { name: 'VEGA', title: 'حساسات وأدوات دقيقة', desc: 'مستوى وضغط وتدفق — نفط وبتروكيماويات ومياه', badge: 'ألمانيا', tags: ['VEGAPULS', 'VEGABAR', 'VEGAPOINT'], cta: 'عرض الكتالوج' },
        { name: 'UWT', title: 'قياس مستوى الصوامع والخزانات', desc: 'مفاتيح مستوى ورادار للمواد الصلبة والسوائل — Rotonivo وVibranivo وNivoRadar', badge: 'ألمانيا', tags: ['Rotonivo', 'NivoRadar', 'Vibranivo'], cta: 'كتالوج UWT' },
        { name: 'Prosense', title: 'كواشف غاز ولهب', desc: 'أنظمة ثابتة ومحمولة بشهادة SIL2', badge: 'تركيا', tags: ['PQ+', 'SafeVader', 'PPS'], cta: 'سلاسل المنتجات' },
        { name: 'Teltonika', title: 'GPS وFleet Telematics', desc: 'متتبعات أساطيل وCAN/OBD وBLE وفيديو وIoT — FMB920 · FMC650 · FTC305', badge: 'ليتوانيا', tags: ['FMB920', 'FTC305', 'DualCam'], cta: 'كتالوج Teltonika' },
        { name: 'Gamak', title: 'محركات كهربائية صناعية', desc: 'محركات ثلاثية وأحادية الطور — توريد ودعم فني', badge: 'تركيا', tags: ['IE2/IE3', 'فلانش', 'حسب المشروع'], cta: 'معلومات Gamak' },
        { name: 'Pneumatic', title: 'معدات هواء مضغوط', desc: 'تجهيز الهواء والأسطوانات والصمامات والحساسات المغناطيسية', badge: 'تركيا', tags: ['FRL', 'أسطوانة', 'صمام'], cta: 'كتالوج الهواء المضغوط' },
        { name: 'Teraoka', title: 'موازين ومعدات متاجر', desc: 'توريد Teraoka Seiko الكامل — موازين وملصقات وPOS', badge: 'اليابان', tags: ['Scales', 'Labeling', 'POS'], cta: 'عرض العلامة' },
        { name: 'Liqui Moly', title: 'زيوت وإضافات', desc: 'زيوت محرك وOctane Plus وإضافات ديزل وعناية — أسعار بالدولار', badge: 'ألمانيا', tags: ['Octane Plus', 'Top Tec', '5W-30'], cta: 'الكتالوج والأسعار' },
        { name: 'Blue Print', title: 'قطع غيار السيارات', desc: 'فلاتر وفرامل وقابض ونظام تعليق للسيارات الآسيوية — توريد لكل الدول', badge: 'ألمانيا', tags: ['فلاتر', 'فرامل', 'قابض'], cta: 'كتالوج Blue Print' },
        { name: 'Auto-Moto', title: 'معدات الدراجات النارية', desc: 'خوذات وسترات وقفازات وبوت وإنتركم وحماية. السعر على البطاقة بالدولار للتسليم الدولي.', badge: 'جديد', tags: ['خوذة', 'سترة', 'بوت'], cta: 'الكتالوج والاستعلام' },
        { name: 'Car Parts', title: 'فحمات وأقراص الفرامل', desc: 'فحمات وأقراص وقطع فرامل حسب الماركة والموديل — السعر بالدولار', badge: 'جديد', tags: ['فحمات', 'أقراص', 'أصلي'], cta: 'متجر الفرامل' },
        { name: 'Ostrich', title: 'جلد النعام', desc: 'ندبغ هذا الجلد في إيران، من الجلد الخام حتى يصبح جاهزًا للقص. الكراست من 6.5 دولار للقدم المربع، والمصبوغ من 8.5، والساق من 6 دولارات.', badge: 'إيران', tags: ['كراست', 'مصبوغ', 'ساق'], cta: 'كتالوج الجملة' }
      ]
    }
  };

  var liquiPage = {
    ru: {
      sections: {
        trust: {
          eyebrow: 'Почему Bizdavar?',
          title: 'Надёжные поставки Liqui Moly с прозрачными ценами в USD',
          desc: 'От подбора масла и присадок до проформы и доставки — многоязычная поддержка.'
        },
        buy: {
          eyebrow: 'Путь покупки',
          title: 'От выбора продукта до доставки — 5 шагов',
          desc: 'Отображаемые цены в USD; итоговая сумма подтверждается в проформе.'
        },
        quote: {
          eyebrow: 'Как запросить цену',
          title: 'Чем точнее запрос — тем быстрее предложение',
          desc: 'Отправьте название продукта, SKU или модель автомобиля в WhatsApp.'
        },
        highlights: {
          eyebrow: 'Хиты продаж',
          title: 'От Octane Plus до моторных масел',
          desc: 'Ориентировочная цена в USD на каждой карточке — WhatsApp или форма запроса.'
        },
        catalog: {
          eyebrow: 'Полный каталог',
          title: 'Продукция Liqui Moly с ценами в USD',
          desc: 'Оригинальный каталог Liqui Moly — моторные масла, топливные присадки, антифриз и автохимия'
        },
        iran: {
          eyebrow: 'Применение',
          title: 'Для кого Liqui Moly?',
          desc: 'От СТО и автопарков до мотоциклов и личного использования — запрос и подлинные поставки под любую задачу.',
          note: 'Нет в списке? Пришлите модель авто, тип топлива и количество — подберём точное решение.'
        },
        supply: {
          eyebrow: 'Поставки Bizdavar',
          title: 'Услуги поставки Liqui Moly',
          desc: 'Ваш партнёр по поставкам — не просто прайс-лист'
        },
        faq: {
          eyebrow: 'FAQ',
          title: 'Частые вопросы покупателей',
          desc: 'Не нашли ответ? Напишите нам в WhatsApp.'
        }
      },
      rateNote: { strong: '', body: '' },
      officialNote: 'Технические данные основаны на <a href="https://www.liqui-moly.com/" target="_blank" rel="noopener noreferrer">официальном сайте Liqui Moly</a>. Для заказа — <a href="contact">связаться с Bizdavar</a> · <a href="articles/liqui-moly-supply-iran">гид Liqui Moly</a> · <a href="vega">VEGA</a> · <a href="prosense">Prosense</a>',
      cta: {
        title: 'Готовы заказать Liqui Moly?',
        desc: 'Пришлите название продукта или SKU — Octane Plus · Top Tec · Molygen · дизельные присадки',
        btnForm: 'Форма запроса',
        btnServices: 'Каталог продуктов'
      },
      sticky: { label: 'Запрос Liqui Moly', hint: 'Цены в USD · многоязычная консультация' },
      geoText: 'Оригинальные поставки Liqui Moly — прозрачные цены в USD, консультация и международная логистика масел, присадок и автохимии.',
      related: [
        { title: 'Продукция VEGA', desc: 'Промышленные датчики уровня и давления' },
        { title: 'Продукция Prosense', desc: 'Газовые и пламенные детекторы' },
        { title: 'Каталог продуктов', desc: 'B2B бренды поставок' },
        { title: 'Контакты', desc: 'Запрос цены Liqui Moly' }
      ]
    },
    ar: {
      sections: {
        trust: {
          eyebrow: 'لماذا Bizdavar؟',
          title: 'توريد موثوق لـ Liqui Moly بأسعار دولار شفافة',
          desc: 'من اختيار الزيت والإضافات إلى الفاتورة المبدئية والتسليم — دعم متعدد اللغات.'
        },
        buy: {
          eyebrow: 'مسار الشراء',
          title: 'من اختيار المنتج إلى التسليم — ٥ خطوات',
          desc: 'الأسعار المعروضة بالدولار؛ المبلغ النهائي يُعتمد في الفاتورة المبدئية.'
        },
        quote: {
          eyebrow: 'دليل الاستعلام',
          title: 'طلب أوضح = عرض أسرع',
          desc: 'أرسل اسم المنتج أو رمز SKU أو موديل السيارة عبر واتساب.'
        },
        highlights: {
          eyebrow: 'الأكثر طلباً',
          title: 'من Octane Plus إلى زيوت المحرك',
          desc: 'سعر تقريبي بالدولار على كل بطاقة — واتساب أو نموذج الاستعلام.'
        },
        catalog: {
          eyebrow: 'الكتالوج الكامل',
          title: 'منتجات Liqui Moly بأسعار بالدولار',
          desc: 'كتالوج Liqui Moly الأصلي — زيوت المحرك، إضافات الوقود، مضاد التجمد والعناية بالسيارة'
        },
        iran: {
          eyebrow: 'الاستخدامات',
          title: 'لمن Liqui Moly؟',
          desc: 'من الورش والأساطيل إلى الدراجات والاستخدام الشخصي — استعلام وتوريد أصلي لكل استخدام.',
          note: 'غير مدرج؟ أرسل موديل السيارة ونوع الوقود والكمية لنقترح الحل المناسب.'
        },
        supply: {
          eyebrow: 'توريد Bizdavar',
          title: 'خدمات توريد Liqui Moly',
          desc: 'شريك التوريد — وليس مجرد قائمة أسعار'
        },
        faq: {
          eyebrow: 'الأسئلة الشائعة',
          title: 'أسئلة المشترين الشائعة',
          desc: 'لم تجد إجابتك؟ راسلنا على واتساب.'
        }
      },
      rateNote: { strong: '', body: '' },
      officialNote: 'المعلومات الفنية مستندة إلى <a href="https://www.liqui-moly.com/" target="_blank" rel="noopener noreferrer">الموقع الرسمي لـ Liqui Moly</a>. للطلب — <a href="contact">تواصل مع Bizdavar</a> · <a href="articles/liqui-moly-supply-iran">دليل Liqui Moly</a> · <a href="vega">VEGA</a> · <a href="prosense">Prosense</a>',
      cta: {
        title: 'هل أنت مستعد لطلب Liqui Moly؟',
        desc: 'أرسل اسم المنتج أو رمز SKU — Octane Plus · Top Tec · Molygen · إضافات الديزل',
        btnForm: 'نموذج الاستعلام',
        btnServices: 'كتالوج المنتجات'
      },
      sticky: { label: 'استعلام Liqui Moly', hint: 'أسعار بالدولار · استشارة متعددة اللغات' },
      geoText: 'توريد أصلي لـ Liqui Moly — أسعار دولار شفافة واستشارة ولوجستيات دولية للزيوت والإضافات والعناية بالسيارة.',
      related: [
        { title: 'منتجات VEGA', desc: 'حساسات مستوى وضغط صناعية' },
        { title: 'منتجات Prosense', desc: 'كواشف غاز ولهب' },
        { title: 'كتالوج المنتجات', desc: 'علامات التوريد B2B' },
        { title: 'اتصل بنا', desc: 'استعلام سعر Liqui Moly' }
      ]
    }
  };

  var vegaPage = {
    ru: {
      sections: {
        trust: {
          eyebrow: 'Почему Bizdavar?',
          title: 'Надёжные поставки VEGA для технических и закупочных команд',
          desc: 'Мы не просто показываем каталог — сопровождаем от выбора модели до доставки.'
        },
        buy: {
          eyebrow: 'Путь покупки',
          title: 'От запроса до доставки — 5 понятных шагов',
          desc: 'Без сложностей — вы знаете каждый этап и остаётесь на связи.'
        },
        quote: {
          eyebrow: 'Гид по запросу',
          title: 'Чем точнее запрос — тем быстрее рекомендация',
          desc: 'Отправьте чек-лист ниже в WhatsApp или через форму — даже частичных данных достаточно.'
        },
        products: {
          eyebrow: 'Каталог продуктов',
          title: 'Востребованные продукты для региональных проектов',
          desc: 'Для запроса цены нажмите «Запросить цену» у каждого продукта. Техконсультация бесплатна.'
        },
        iran: {
          eyebrow: 'Региональное применение',
          title: 'VEGA в типовых отраслях',
          desc: 'Если вашей отрасли нет в списке — пришлите условия процесса, подберём подходящую модель.'
        },
        value: {
          eyebrow: 'Преимущества бренда',
          title: 'Почему инженеры выбирают VEGA',
          desc: 'Более 65 лет немецких инноваций — каждый год в мире устанавливают свыше 500 000 датчиков VEGA.'
        },
        principles: {
          eyebrow: 'Принципы измерения',
          title: 'Методы измерения VEGA',
          desc: 'Выбор правильного принципа измерения — рекомендуем лучший вариант под ваши условия.'
        },
        industries: {
          eyebrow: 'Глобальные отрасли',
          title: 'Решения VEGA для разных отраслей',
          desc: '15+ отраслей — от химии до энергетики и экологии'
        },
        supply: {
          eyebrow: 'Поставки Bizdavar',
          title: 'Услуги поставки VEGA от Bizdavar Group',
          desc: 'Ваш партнёр по поставкам — не просто поставщик'
        },
        faq: {
          eyebrow: 'FAQ',
          title: 'Частые вопросы покупателей',
          desc: 'Не нашли ответ? Свяжитесь с нами напрямую.'
        }
      },
      officialNote: 'Технические данные основаны на <a href="https://www.vega.com/en-ae" target="_blank" rel="noopener noreferrer">официальном сайте VEGA</a>. Для цены, order code и поставки — <a href="contact">свяжитесь с Bizdavar</a>.',
      cta: {
        title: 'Готовы запросить цену VEGA?',
        desc: 'Пришлите название продукта или условия процесса — бесплатная техконсультация и прозрачная проформа',
        btnForm: 'Форма запроса',
        btnServices: 'Каталог продуктов'
      },
      sticky: { label: 'Запрос VEGA', hint: 'Многоязычная консультация · быстрый ответ' },
      geoText: 'Оригинальные поставки датчиков VEGA — техконсультация международно, прозрачная проформа и логистика до промышленных проектов.',
      related: [
        { title: 'Продукция Prosense', desc: 'Газовые и пламенные детекторы' },
        { title: 'Каталог продуктов', desc: 'Бренды поставок' },
        { title: 'Контакты и запрос', desc: 'Бесплатная консультация' }
      ]
    },
    ar: {
      sections: {
        trust: {
          eyebrow: 'لماذا Bizdavar؟',
          title: 'توريد موثوق لـ VEGA لفرقك الفنية والمشتريات',
          desc: 'نحن لا نعرض كتالوجاً فحسب — نرافقك من اختيار الموديل حتى التسليم.'
        },
        buy: {
          eyebrow: 'مسار الشراء',
          title: 'من الاستعلام إلى التسليم — 5 خطوات واضحة',
          desc: 'بدون تعقيد — تعرف كل خطوة وتبقى على تواصل طوال العملية.'
        },
        quote: {
          eyebrow: 'دليل الاستعلام',
          title: 'استعلام أوضح = توصية أسرع',
          desc: 'أرسل قائمة التحقق أدناه عبر واتساب أو نموذج الاتصال — حتى التفاصيل الجزئية تساعد.'
        },
        products: {
          eyebrow: 'كتالوج المنتجات',
          title: 'المنتجات الأكثر طلباً للمشاريع الإقليمية',
          desc: 'استخدم زر «طلب عرض سعر» لكل منتج. الاستشارة الفنية مجانية.'
        },
        iran: {
          eyebrow: 'التطبيق الإقليمي',
          title: 'VEGA عبر الصناعات الشائعة',
          desc: 'إذا لم يكن قطاعك مدرجاً — أرسل ظروف العملية وسنقترح الموديل المناسب.'
        },
        value: {
          eyebrow: 'مزايا العلامة',
          title: 'لماذا يختار المهندسون VEGA؟',
          desc: 'أكثر من 65 عاماً من الابتكار الألماني — يُركَّب أكثر من 500,000 حساس VEGA حول العالم كل عام.'
        },
        principles: {
          eyebrow: 'مبادئ القياس',
          title: 'طرق القياس لدى VEGA',
          desc: 'اختيار مبدأ القياس الصحيح — نوصي بالأفضل وفق ظروفك.'
        },
        industries: {
          eyebrow: 'صناعات عالمية',
          title: 'حلول VEGA لمختلف الصناعات',
          desc: 'أكثر من 15 صناعة — من الكيماويات إلى الطاقة والبيئة'
        },
        supply: {
          eyebrow: 'توريد Bizdavar',
          title: 'خدمات توريد VEGA من مجموعة Bizdavar',
          desc: 'شريك التوريد — وليس مجرد بائع'
        },
        faq: {
          eyebrow: 'الأسئلة الشائعة',
          title: 'أسئلة المشترين الشائعة',
          desc: 'لم تجد إجابتك؟ تواصل معنا مباشرة.'
        }
      },
      officialNote: 'المعلومات الفنية مستندة إلى <a href="https://www.vega.com/en-ae" target="_blank" rel="noopener noreferrer">الموقع الرسمي لـ VEGA</a>. للتسعير ورمز الطلب والتوريد — <a href="contact">تواصل مع Bizdavar</a>.',
      cta: {
        title: 'هل أنت مستعد لطلب عرض سعر VEGA؟',
        desc: 'أرسل اسم المنتج أو ظروف العملية — استشارة فنية مجانية وفاتورة مبدئية شفافة',
        btnForm: 'نموذج الاستعلام',
        btnServices: 'كتالوج المنتجات'
      },
      sticky: { label: 'استعلام VEGA', hint: 'استشارة متعددة اللغات · رد سريع' },
      geoText: 'توريد أصلي لحساسات VEGA — استشارة فنية دوليًا، فاتورة مبدئية شفافة ولوجستيات إلى المشاريع الصناعية.',
      related: [
        { title: 'منتجات Prosense', desc: 'كواشف غاز ولهب' },
        { title: 'كتالوج المنتجات', desc: 'علامات التوريد' },
        { title: 'اتصل واستعلم', desc: 'استشارة مجانية' }
      ]
    }
  };

  var uwtPage = {
    ru: {
      sections: {
        trust: {
          eyebrow: 'Почему Bizdavar?',
          title: 'Надёжные поставки UWT для технических и закупочных команд',
          desc: 'Мы не просто показываем каталог — сопровождаем от выбора переключателя или радара до доставки.'
        },
        buy: {
          eyebrow: 'Путь покупки',
          title: 'От запроса до доставки — 5 понятных шагов',
          desc: 'Без сложностей — вы знаете каждый этап и остаётесь на связи.'
        },
        highlights: {
          eyebrow: 'Хиты продаж',
          title: 'Ключевые серии UWT для региональных проектов',
          desc: 'Rotonivo · Vibranivo · NivoRadar · NivoGuide — нажмите «Запросить цену» для каждой серии.'
        },
        catalog: {
          eyebrow: 'Полный каталог',
          title: 'Каталог измерения уровня UWT',
          desc: 'Point level, бесконтактный радар, guided radar и локальная индикация'
        },
        iran: {
          eyebrow: 'Региональное применение',
          title: 'UWT в типовых отраслях',
          desc: 'Если вашей отрасли нет в списке — пришлите тип материала и высоту силоса, подберём модель.'
        },
        industries: {
          eyebrow: 'Глобальные отрасли',
          title: 'Применение в разных отраслях',
          desc: 'Датчики уровня UWT для сыпучих материалов и жидкостей'
        },
        supply: {
          eyebrow: 'Поставки Bizdavar',
          title: 'Услуги поставки UWT',
          desc: 'Ваш партнёр по поставкам — не просто поставщик'
        },
        faq: {
          eyebrow: 'FAQ',
          title: 'Частые вопросы покупателей',
          desc: 'Не нашли ответ? Свяжитесь с нами напрямую.'
        }
      },
      officialNote: 'Технические данные основаны на <a href="https://www.uwtgroup.com/en/" target="_blank" rel="noopener noreferrer">официальном сайте UWT</a>. Для запроса — <a href="contact">свяжитесь с Bizdavar</a> · <a href="vega">VEGA</a> · <a href="prosense">Prosense</a>',
      cta: {
        title: 'Готовы запросить цену UWT?',
        desc: 'Пришлите тип материала, высоту силоса и точки min/max — Rotonivo · Vibranivo · NivoRadar',
        btnForm: 'Форма запроса',
        btnServices: 'Каталог продуктов'
      },
      sticky: { label: 'Запрос UWT' },
      geoText: 'Оригинальные датчики уровня UWT из Германии — техконсультация, проформа и логистика от Bizdavar Group.',
      related: [
        { title: 'Каталог VEGA', desc: 'Датчики уровня и давления' },
        { title: 'Prosense', desc: 'Газовые и пламенные детекторы' },
        { title: 'Каталог продуктов', desc: 'B2B бренды поставок' },
        { title: 'Контакты и запрос', desc: 'Бесплатная консультация' }
      ]
    },
    ar: {
      sections: {
        trust: {
          eyebrow: 'لماذا Bizdavar؟',
          title: 'توريد موثوق لـ UWT لفرقك الفنية والمشتريات',
          desc: 'نحن لا نعرض كتالوجاً فحسب — نرافقك من اختيار المفتاح أو الرادار حتى التسليم.'
        },
        buy: {
          eyebrow: 'مسار الشراء',
          title: 'من الاستعلام إلى التسليم — 5 خطوات واضحة',
          desc: 'بدون تعقيد — تعرف كل خطوة وتبقى على تواصل طوال العملية.'
        },
        highlights: {
          eyebrow: 'المنتجات الأكثر طلباً',
          title: 'سلسل UWT البارزة للمشاريع الإقليمية',
          desc: 'Rotonivo · Vibranivo · NivoRadar · NivoGuide — اضغط «طلب عرض سعر» لكل سلسلة.'
        },
        catalog: {
          eyebrow: 'الكتالوج الكامل',
          title: 'كتالوج قياس مستوى UWT',
          desc: 'مفتاح مستوى، رادار بلا تماس، رادار موجّه وعرض محلي'
        },
        iran: {
          eyebrow: 'التطبيق الإقليمي',
          title: 'UWT عبر الصناعات الشائعة',
          desc: 'إذا لم يكن قطاعك مدرجاً — أرسل نوع المادة وارتفاع الصومعة وسنقترح الموديل المناسب.'
        },
        industries: {
          eyebrow: 'صناعات عالمية',
          title: 'التطبيق في صناعات مختلفة',
          desc: 'حساسات مستوى UWT للمواد السائبة والسوائل'
        },
        supply: {
          eyebrow: 'توريد Bizdavar',
          title: 'خدمات توريد UWT',
          desc: 'شريك التوريد — وليس مجرد بائع'
        },
        faq: {
          eyebrow: 'الأسئلة الشائعة',
          title: 'أسئلة المشترين الشائعة',
          desc: 'لم تجد إجابتك؟ تواصل معنا مباشرة.'
        }
      },
      officialNote: 'المعلومات الفنية مستندة إلى <a href="https://www.uwtgroup.com/en/" target="_blank" rel="noopener noreferrer">الموقع الرسمي لـ UWT</a>. للاستعلام — <a href="contact">تواصل مع Bizdavar</a> · <a href="vega">VEGA</a> · <a href="prosense">Prosense</a>',
      cta: {
        title: 'هل أنت مستعد لطلب عرض سعر UWT؟',
        desc: 'أرسل نوع المادة وارتفاع الصومعة ونقاط min/max — Rotonivo · Vibranivo · NivoRadar',
        btnForm: 'نموذج الاستعلام',
        btnServices: 'كتالوج المنتجات'
      },
      sticky: { label: 'استعلام UWT' },
      geoText: 'توريد أصلي لحساسات مستوى UWT من ألمانيا — استشارة فنية وفاتورة أولية ولوجستيات من Bizdavar Group.',
      related: [
        { title: 'كتالوج VEGA', desc: 'حساسات مستوى وضغط' },
        { title: 'Prosense', desc: 'كواشف غاز ولهب' },
        { title: 'كتالوج المنتجات', desc: 'علامات توريد B2B' },
        { title: 'اتصل واستعلم', desc: 'استشارة مجانية' }
      ]
    }
  };

  var prosensePage = {
    ru: {
      sections: {
        trust: {
          eyebrow: 'Почему Bizdavar?',
          title: 'Надёжные поставки Prosense для технических и закупочных команд',
          desc: 'Мы не просто показываем каталог — сопровождаем от выбора газа и модели до доставки.'
        },
        buy: {
          eyebrow: 'Путь покупки',
          title: 'От запроса до доставки — 5 понятных шагов',
          desc: 'Без сложностей — вы знаете каждый этап и остаётесь на связи.'
        },
        quote: {
          eyebrow: 'Гид по запросу',
          title: 'Чем точнее запрос — тем быстрее рекомендация',
          desc: 'Отправьте чек-лист ниже в WhatsApp или через форму — даже частичных данных достаточно.'
        },
        highlights: {
          eyebrow: 'Хиты продаж',
          title: 'Ключевые серии Prosense',
          desc: 'SIL · M1 · EN-50545-1 · MPS — WhatsApp или форма запроса для каждого продукта.'
        },
        catalog: {
          eyebrow: 'Полный каталог',
          title: 'Все серии продукции Prosense',
          desc: '8 категорий — более 60 серий — стационарные, портативные, пламя, панели, паркинг, ПО и калибровка'
        },
        iran: {
          eyebrow: 'Отраслевое применение',
          title: 'Prosense в типовых отраслях',
          desc: 'Если вашей отрасли нет в списке — пришлите тип газа и условия монтажа, подберём подходящую модель.'
        },
        industries: {
          eyebrow: 'Глобальные отрасли',
          title: 'Применение в разных отраслях',
          desc: 'Индивидуальное решение газового детектирования для каждого промышленного сектора'
        },
        supply: {
          eyebrow: 'Поставки Bizdavar',
          title: 'Услуги поставки Prosense',
          desc: 'Ваш партнёр по поставкам — не просто поставщик'
        },
        faq: {
          eyebrow: 'FAQ',
          title: 'Частые вопросы покупателей',
          desc: 'Не нашли ответ? Напишите нам в WhatsApp.'
        }
      },
      officialNote: 'Технические данные основаны на <a href="https://www.prosense.com.tr/?lang=en" target="_blank" rel="noopener noreferrer">официальном сайте Prosense</a>. Для цены и поставки — <a href="contact">свяжитесь с Bizdavar</a> · <a href="vega">продукция VEGA</a>',
      cta: {
        title: 'Готовы запросить цену Prosense?',
        desc: 'Пришлите тип газа или серию модели — PQ · SafeVader · SOMA · PPS+ · панель S-DPX',
        btnForm: 'Форма запроса',
        btnServices: 'Каталог продуктов'
      },
      sticky: { label: 'Запрос Prosense', hint: 'Многоязычная техконсультация · быстрый ответ' },
      geoText: 'Оригинальные поставки детекторов Prosense — сертификаты SIL/M1/EN, консультация в WhatsApp и логистика для нефтегазовых и промышленных проектов.',
      related: [
        { title: 'Продукция VEGA', desc: 'Датчики уровня и давления' },
        { title: 'Teltonika GPS', desc: 'Fleet Telematics' },
        { title: 'Промышленные услуги', desc: 'B2B-консультации' },
        { title: 'Контакты', desc: 'Запрос цены' }
      ]
    },
    ar: {
      sections: {
        trust: {
          eyebrow: 'لماذا Bizdavar؟',
          title: 'توريد موثوق لـ Prosense لفرقك الفنية والمشتريات',
          desc: 'نحن لا نعرض كتالوجاً فحسب — نرافقك من اختيار الغاز والموديل حتى التسليم.'
        },
        buy: {
          eyebrow: 'مسار الشراء',
          title: 'من الاستعلام إلى التسليم — 5 خطوات واضحة',
          desc: 'بدون تعقيد — تعرف كل خطوة وتبقى على تواصل طوال العملية.'
        },
        quote: {
          eyebrow: 'دليل الاستعلام',
          title: 'استعلام أوضح = توصية أسرع',
          desc: 'أرسل قائمة التحقق أدناه عبر واتساب أو نموذج الاتصال — حتى التفاصيل الجزئية تساعد.'
        },
        highlights: {
          eyebrow: 'الأكثر طلباً',
          title: 'سلاسل Prosense المميزة',
          desc: 'SIL · M1 · EN-50545-1 · MPS — واتساب أو نموذج استعلام لكل منتج.'
        },
        catalog: {
          eyebrow: 'الكتالوج الكامل',
          title: 'جميع سلاسل منتجات Prosense',
          desc: '8 فئات — أكثر من 60 سلسلة — ثابت ومحمول ولهب ولوحات ومواقف وبرمجيات ومعايرة'
        },
        iran: {
          eyebrow: 'تطبيقات صناعية',
          title: 'Prosense عبر الصناعات الشائعة',
          desc: 'إذا لم يكن قطاعك مدرجاً — أرسل نوع الغاز وبيئة التركيب وسنقترح الموديل المناسب.'
        },
        industries: {
          eyebrow: 'صناعات عالمية',
          title: 'التطبيق عبر الصناعات',
          desc: 'حل كشف غاز مخصص لكل قطاع صناعي'
        },
        supply: {
          eyebrow: 'توريد Bizdavar',
          title: 'خدمات توريد Prosense',
          desc: 'شريك التوريد — وليس مجرد بائع'
        },
        faq: {
          eyebrow: 'الأسئلة الشائعة',
          title: 'أسئلة المشترين الشائعة',
          desc: 'لم تجد إجابتك؟ راسلنا على واتساب.'
        }
      },
      officialNote: 'المعلومات الفنية مستندة إلى <a href="https://www.prosense.com.tr/?lang=en" target="_blank" rel="noopener noreferrer">الموقع الرسمي لـ Prosense</a>. للتسعير والتوريد — <a href="contact">تواصل مع Bizdavar</a> · <a href="vega">منتجات VEGA</a>',
      cta: {
        title: 'هل أنت مستعد لطلب عرض سعر Prosense؟',
        desc: 'أرسل نوع الغاز أو سلسلة الموديل — PQ · SafeVader · SOMA · PPS+ · لوحة S-DPX',
        btnForm: 'نموذج الاستعلام',
        btnServices: 'كتالوج المنتجات'
      },
      sticky: { label: 'استعلام Prosense', hint: 'استشارة فنية متعددة اللغات · رد سريع' },
      geoText: 'توريد أصلي لكواشف Prosense — شهادات SIL/M1/EN واستشارة واتساب ولوجستيات لمشاريع النفط والغاز والصناعة.',
      related: [
        { title: 'منتجات VEGA', desc: 'حساسات مستوى وضغط' },
        { title: 'Teltonika GPS', desc: 'Fleet Telematics' },
        { title: 'خدمات صناعية', desc: 'استشارات B2B' },
        { title: 'اتصل بنا', desc: 'استعلام سعر' }
      ]
    }
  };

  var supplyBrandRu = {
    inquiryCta: 'Запрос цены и поставки',
    whyBuyCta: 'Почему Bizdavar?',
    quoteGuideCta: 'Чек-лист запроса',
    whatsappInquiry: 'Запрос в WhatsApp',
    whatsappShort: 'WhatsApp',
    requestInquiry: 'Запросить цену',
    inquiryCategory: 'Запрос по этой категории',
    inquirySeries: 'Запрос',
    useCaseLabel: 'Применение:',
    approxPrice: 'примерно',
    priceFrom: 'от',
    catalogSearch: 'Поиск в каталоге…',
    catalogSearchEmpty: 'По этому запросу ничего не найдено.',
    showMore: 'Показать ещё',
    catalogLoading: 'Загрузка каталога мототехники…',
    catalogCount: '{count} товаров в каталоге',
    catalogBrandAll: 'Все бренды',
    quotePrice: 'Запросить цену',
    priceIranLabel: 'Международная доставка',
    priceSellLabel: 'Цена по каталогу',
    techConsultCta: 'Запросить техконсультацию',
    navTrust: 'Почему Bizdavar',
    navBuy: 'Путь покупки',
    navQuote: 'Гид по запросу',
    navHighlights: 'Избранные продукты',
    navIran: 'Применение',
    navFaq: 'FAQ',
    navAria: 'Категории продуктов поставок',
    inquiryTemplate: 'Запрос: {product}',
    officialCatalog: 'Официальный каталог',
    orderCodeCta: 'Запрос кода заказа',
    productDetail: 'Детали, размер и цвет',
    productFacts: 'О товаре',
    sizesLabel: 'Размер',
    colorsLabel: 'Цвет',
    specsLabel: 'Характеристики',
    boxLabel: 'Комплектация',
    closeDetail: 'Закрыть',
    specBrand: 'Бренд',
    specCategory: 'Категория',
    specType: 'Тип',
    specSku: 'Артикул',
    specStock: 'Наличие',
    specDelivery: 'Доставка',
    specPriceUnit: 'Валюта',
    specPrice: 'Цена',
    stockIn: 'В наличии',
    stockOut: 'Нет в наличии',
    stockAsk: 'Нужен запрос',
    deliveryIranValue: 'Международная',
    currencyUsd: 'USD',
    priceQuoteValue: 'По запросу'
  };

  var supplyBrandAr = {
    inquiryCta: 'طلب السعر والتوريد',
    whyBuyCta: 'لماذا Bizdavar؟',
    quoteGuideCta: 'قائمة الاستعلام',
    whatsappInquiry: 'استعلام عبر واتساب',
    whatsappShort: 'واتساب',
    requestInquiry: 'طلب عرض سعر',
    inquiryCategory: 'استعلام هذه الفئة',
    inquirySeries: 'استعلام',
    useCaseLabel: 'الاستخدام:',
    approxPrice: 'تقريباً',
    priceFrom: 'من',
    catalogSearch: 'البحث في الكتالوج…',
    catalogSearchEmpty: 'لا توجد منتجات مطابقة.',
    showMore: 'عرض المزيد',
    catalogLoading: 'جارٍ تحميل كتالوج الدراجات النارية…',
    catalogCount: '{count} منتجًا في الكتالوج',
    catalogBrandAll: 'كل العلامات',
    quotePrice: 'طلب السعر',
    priceIranLabel: 'توصيل دولي',
    priceSellLabel: 'سعر الكتالوج',
    techConsultCta: 'طلب استشارة فنية',
    navTrust: 'لماذا Bizdavar',
    navBuy: 'مسار الشراء',
    navQuote: 'دليل الاستعلام',
    navHighlights: 'منتجات مميزة',
    navIran: 'الاستخدامات',
    navFaq: 'الأسئلة',
    navAria: 'فئات منتجات التوريد',
    inquiryTemplate: 'استعلام: {product}',
    officialCatalog: 'الكتالوج الرسمي',
    orderCodeCta: 'طلب رمز الطلب',
    productDetail: 'التفاصيل والمقاس واللون',
    productFacts: 'تفاصيل المنتج',
    sizesLabel: 'المقاس',
    colorsLabel: 'اللون',
    specsLabel: 'المواصفات',
    boxLabel: 'محتويات العلبة',
    closeDetail: 'إغلاق',
    specBrand: 'العلامة',
    specCategory: 'الفئة',
    specType: 'النوع',
    specSku: 'رمز المنتج',
    specStock: 'التوفر',
    specDelivery: 'التسليم',
    specPriceUnit: 'العملة',
    specPrice: 'السعر',
    stockIn: 'متوفر',
    stockOut: 'غير متوفر',
    stockAsk: 'يحتاج استعلام',
    deliveryIranValue: 'دولي',
    currencyUsd: 'دولار',
    priceQuoteValue: 'استعلام'
  };

  /* ─── Russian ─── */
  var ru = clone(window.BIZDAVAR_LOCALES.en);
  ru.lang = 'ru';
  ru.dir = 'ltr';
  ru.localeTag = 'ru_RU';
  ru.siteName = 'Bizdavar Group';
  deepMerge(ru.common, Object.assign({}, commonLang, {
    langLabel: 'Язык',
    breadcrumbAria: 'Навигация',
    inquiry: 'Запросить цену',
    contactForm: 'Форма связи',
    rights: 'Все права защищены',
    skipLink: 'Перейти к основному содержимому',
    freeConsult: 'Бесплатная консультация',
    freeConsultWa: 'Бесплатная консультация в WhatsApp',
    contact: 'Контакты',
    menu: 'Меню',
    whatsapp: 'WhatsApp',
    homeAria: 'Главная',
    mainNav: 'Главное меню',
    relatedPages: 'Связанные страницы',
    learnMore: 'Подробнее',
    readMore: 'Читать далее',
    viewAll: 'Смотреть всё',
    backToTop: 'Наверх',
    details: 'Подробности',
    view: 'Смотреть',
    articleLocaleNote: 'Статья отображается на выбранном языке.',
    closeMenu: 'Закрыть меню',
    openMenu: 'Открыть или закрыть меню',
    mobileNav: 'Мобильное меню',
    bottomNav: 'Нижняя навигация',
    openDrawer: 'Открыть меню',
    guidesTitle: 'Прочитайте перед запросом',
    guidesDesc: 'Гайды для закупки — код заказа, чек-лист и WhatsApp.',
    guideBuyProsense: 'Купить детектор Prosense',
    guideBuyProsenseDesc: 'PQ, SafeVader и SIL',
    offerMap: {
      aria: 'Три пути Bizdavar',
      lead: 'С чего начать?',
      servicesNum: '01',
      servicesTitle: 'Услуги',
      servicesDesc: 'Сайт Fast от $99. Маркетинг, приложения и выезд — отдельный запрос.',
      servicesGo: 'К услугам',
      productsNum: '02',
      productsTitle: 'Продукты Bizdavar',
      productsDesc: 'WhatsApp CRM, FXGuard Accounting и BizSwap',
      productsGo: 'К продуктам',
      supplyNum: '03',
      supplyTitle: 'Промышленные поставки',
      supplyDesc: 'VEGA, Prosense, Liqui Moly и Teltonika — проформа в USD/EUR из Стамбула',
      supplyGo: 'Открыть каталог'
    }
  }));
  deepMerge(ru.nav, {
    home: 'Главная',
    about: 'О нас',
    gallery: 'Галерея',
    services: 'Услуги',
    products: 'Продукты',
    portfolio: 'Портфолио',
    blog: 'Блог',
    tools: 'Инструменты',
    contact: 'Контакты',
    webDesign: 'Веб-дизайн',
    servicesAll: 'Все услуги',
    productsCatalog: 'Весь каталог',
    serviceDigital: 'Цифровой маркетинг',
    serviceDigitalDesc: 'Кампании, SEO и CRO',
    serviceWeb: 'Веб и web app',
    serviceWebDesc: 'Консультация по сайту и веб-приложению',
    serviceApps: 'Приложения и системы',
    serviceAppsDesc: 'Android, iOS и панели',
    serviceServer: 'Управление серверами',
    serviceServerDesc: 'VPS, безопасность и бэкапы',
    serviceSmm: 'SMM',
    serviceSmmDesc: 'Контент, reels и Paid Social',
    serviceField: 'Технические услуги',
    serviceFieldDesc: 'CCTV, проводка и освещение',
    serviceFieldFeaturedDesc: 'Тебриз — техническая команда',
    productsSupplyDesc: 'Консультация, подбор модели и проформа',
    productsSupplyLink: 'Промышленные бренды',
    productsHardware: 'Кожа и история компании',
    productsMegaHint: 'ПО и SaaS Bizdavar',
    servicesMegaHint: 'Выездные услуги Bizdavar',
    servicesConsult: 'Консультация по услугам',
    servicesConsultDesc: 'Форма и WhatsApp',
    tabServicesDigital: 'Цифра и ПО',
    tabServicesField: 'Технические услуги',
    servicesGroupGrowth: 'Рост и маркетинг',
    servicesGroupBuild: 'Разработка и инфраструктура',
    servicesGroupField: 'Выездные работы',
    serviceFieldBadge: 'Выезд',
    tabOwned: 'Продукты Bizdavar',
    tabLines: 'Линии и каталог',
    tabBrands: 'Поставка брендов',
    productsLines: 'Производственные линии',
    productsSoftware: 'ПО и SaaS',
    productsQuote: 'Запросить цену',
    brandGroupSensing: 'Точные приборы',
    brandGroupTelematics: 'Флот и трекинг',
    brandGroupPower: 'Пром. оборудование',
    brandGroupAuto: 'Авто и мото',
    brandGroupRetail: 'Ритейл и весы',
    brandVegaDesc: 'Датчики уровня и давления',
    brandUwtDesc: 'Датчики уровня силоса',
    brandProsenseDesc: 'Газовые и пламенные детекторы',
    brandTeltonikaDesc: 'Базовая цена устройства от $29',
    brandTeltonikaBadge: 'От $29',
    brandGamakDesc: 'Промышленные электродвигатели',
    brandPneumaticLabel: 'Пневматика',
    brandEnpoDesc: 'Пневматика, цилиндры и клапаны',
    brandLiquiDesc: 'Масла и присадки',
    productAutoMoto: 'Auto-Moto',
    brandAutoMotoDesc: 'Два магазина: мотоэкипировка и тормоза',
    brandAutoMotoBadge: 'Новое',
    autoMotoShop: 'Магазин мотоэкипировки',
    autoMotoShopDesc: 'Шлемы, куртки и боты',
    autoCarShop: 'Магазин тормозов',
    autoCarShopDesc: 'Колодки и диски',
    autoJacket: 'Мотокуртка',
    autoJacketDesc: 'Кожа, текстиль и дождевик',
    autoBoots: 'Мотоботы',
    autoBootsDesc: 'Город, туринг и оффроуд',
    autoGloves: 'Мотоперчатки',
    autoGlovesDesc: 'Лето, кожа и Gore-Tex',
    autoHelmet: 'Мотошлем',
    autoHelmetDesc: 'Полный, модульный и кросс',
    autoAllCats: 'Все категории',
    autoAllCatsDesc: 'Полный каталог Auto-Moto',
    brandDigiDesc: 'POS и торговое оборудование',
    brandTeraokaDesc: 'Весы и этикетки',
    productFxguard: 'WhatsApp CRM',
    productFxguardDesc: 'Inbox от $49 · филиалы от $249',
    productFxguardAccounting: 'Бухгалтерия',
    productFxguardAccountingDesc: 'Лист ожидания · пока не продаётся',
    productFxguardAccountingBadge: 'Ожидание',
    productBizswap: 'BizSwap',
    productBizswapDesc: 'Пресейл и своп токена',
    productBiztab: 'BizTab',
    productBiztabDesc: 'Бесконтактный IoT-термометр',
    productBizpad: 'BizPad',
    productBizpadDesc: 'Нагревательный мат BizPad',
    productBizclean: 'BizClean',
    productBizcleanDesc: 'Автоматический санитайзер',
    productOstrich: 'Страусиная кожа',
    productOstrichDesc: 'Краст от $6.50 · нога от $6',
    productHardwareHistory: 'Старое оборудование',
    productHardwareHistoryDesc: 'BizTab, BizClean и BizPad — только в истории компании',
    productPackaging: 'Упаковка и запайка',
    productPackagingDesc: 'Только в истории компании',
    productMedical: 'Медицина и СИЗ',
    productMedicalDesc: 'Только в истории компании',
    productShop: 'Магазин в дирхамах — пусто',
    productShopDesc: 'Каталог пока пуст',
    customWebApp: 'Веб и приложения на заказ',
    fastDesc: 'Английский от $99 · фарси второй язык',
    customWebAppDesc: 'Web app, панели и заказные приложения',
    portfolioShort: 'Работы',
    site: 'Сайт'
  });
  deepMerge(ru.footer, {
    tagline: 'Цифровые услуги и промышленные поставки для русскоязычного рынка — консультация на русском, счёт в USD или EUR.',
    services: 'Услуги',
    quickLinks: 'Быстрые ссылки',
    brands: 'Бренды',
    connect: 'Связь',
    contactUs: 'Связаться',
    faq: 'FAQ',
    privacy: 'Конфиденциальность',
    speedTest: 'Тест скорости интернета',
    digitalMarketing: 'Цифровой маркетинг',
    webFast: 'Веб — Fast Studio',
    smm: 'SMM',
    industrial: 'Промышленные поставки',
    webDesign: 'Веб-дизайн',
    softwareApps: 'Приложения и системы',
    serverOps: 'Управление серверами',
    fieldTech: 'Технические услуги',
    industrialShort: 'Промышленность',
    customWebApp: 'Веб и приложения на заказ',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    connectShort: 'Связь',
    followUs: 'Мы в соцсетях',
    legal: 'Правовая информация',
    hq: 'Офисы: Иран · Турция · Армения · Дубай'
  });
  deepMerge(ru.services, {
    digitalMarketing: 'Цифровой маркетинг',
    webDesign: 'Веб-дизайн и web app',
    smm: 'SMM',
    softwareApps: 'Приложения и системы',
    serverOps: 'Управление серверами',
    fieldTech: 'Технические услуги',
    industrial: 'Промышленные поставки'
  });
  deepMerge(ru.supplyBrand, supplyBrandRu);
  deepMerge(ru.home, homeRu);
  deepMerge(ru, homeSectionsRu);
  deepMerge(ru.aboutPage || {}, {
    hero: {
      tag: 'О Bizdavar',
      title: 'Партнёр роста в цифре и промышленности',
      desc: 'С 2013 — 100+ проектов в 11 странах · маркетинг, веб, финтех и промышленные поставки'
    },
    whatIs: {
      title: 'Что такое Bizdavar Group?',
      p1: 'Bizdavar Group — цифровое агентство и B2B-поставщик, основанный в 2013 году <strong>Эрсаном Джахедом Табризи</strong>. Цифровые услуги: <a href="services#digital-marketing">маркетинг</a>, <a href="fast">веб-дизайн</a>, финтех и SMM. ПО вроде FXGuard и BizSwap плюс <a href="products#supply">промышленные бренды</a> — на странице продуктов.',
      p2: '100+ веб-проектов в 11 странах — от сайтов до поставок VEGA. Инфраструктура, домены, хостинг и SSL тоже наши. <a href="portfolio">Портфолио</a>'
    },
    features: ['Цифровой маркетинг', 'Профессиональный веб', 'Поставки оборудования', 'Инфраструктура'],
    sections: {
      identityTitle: 'Bizdavar Group кратко',
      leadershipTitle: 'Основатель и команда',
      activitiesTitle: 'Направления экспертизы',
      ecosystemTitle: 'Смежные бренды и проекты',
      presenceTitle: 'Страны присутствия',
      exhibitionsTitle: 'Выставки и события',
      achievementsTitle: 'Продукты и инновации Bizdavar',
      achievementsDesc: 'Три аппаратных продукта, спроектированных и собранных в Тебризе: бесконтактный термометр, автоматический санитайзер и нагревательный мат. Характеристики и источники — на карточках.',
      sourcesTitle: 'Источники и ссылки',
      credentialsTitle: 'Подтверждённые навыки',
      proofTitle: 'Индикаторы доверия',
      faqTitle: 'Частые вопросы о Bizdavar'
    },
    relatedLinks: [
      { title: 'Услуги', url: 'services', desc: 'Маркетинг, веб, SMM и промышленность' },
      { title: 'Портфолио', url: 'portfolio', desc: 'Кейсы и бренды' },
      { title: 'Контакты', url: 'contact', desc: 'Бесплатная консультация' }
    ],
    cta: {
      title: 'Готовы работать с Bizdavar?',
      desc: 'Первая консультация бесплатна — <a href="contact" class="link-yellow">форма</a> или WhatsApp.',
      btn: 'Связаться'
    }
  });
  deepMerge(ru.fastPage || {}, {
    hero: {
      title: 'Сайт за 5 дней — на русском или английском'
    },
    ui: {
      statDays: '5 дней', statDaysLabel: 'Стандартная сдача',
      statPrice: '$99', statPriceLabel: 'Стартовая цена',
      statProjects: '100+', statProjectsLabel: 'проектов Bizdavar',
      viewPlans: 'Смотреть тарифы', consultWa: 'WhatsApp или Zoom',
      btnDevConsult: 'Заказная разработка — свяжитесь с нами',
      navPlans: 'Тарифы', navCompare: 'Сравнение', navTimeline: '5 дней', navShowcase: 'Примеры', navFaq: 'FAQ',
      navSpeed: 'Скорость', navScope: 'Услуги', navWhy: 'Почему Fast', navGuides: 'Гайды', btnCustomApp: 'Веб и приложения на заказ', readGuide: 'Читать',
      oneTime: 'Разовый платёж', orderWa: 'Заказ в WhatsApp', orContact: 'или форма',
      compareFeature: 'Возможности', compareBasic: 'Базовый', compareStore: 'Магазин', comparePro: 'Pro',
      viewCase: 'Смотреть', navAria: 'Разделы Fast Web Studio',
      planSample: 'Пример', planDelivery: 'Срок',
      saveOff: 'скидка {n}% на запуск'
    },
    sections: {
      for: { eyebrow: 'Кому подходит', title: 'Кому подходит Fast Web Studio?', desc: 'Компании СНГ и русскоязычные команды: корпоративный сайт, магазин или лендинг на русском или английском.' },
      speed: { eyebrow: 'Скорость', title: 'Как мы работаем быстро и предметно?', desc: 'Ежедневный план, современный дизайн и путь к web app.' },
      scope: { eyebrow: 'Объём', title: 'Сайт, магазин, web app и приложения', desc: 'Начните с фиксированного тарифа Fast; заказной проект — на <a href="custom-web-app">странице веб и приложений</a>.' },
      deliverables: { eyebrow: 'Результат', title: 'Что вы реально получаете?', desc: 'Сайт, готовый к лидам и продажам — не пустой шаблон.' },
      guides: { eyebrow: 'Гайды', title: 'Материалы по вебу и приложениям', desc: 'Прочитайте перед заказом — или откройте <a href="blog">блог</a>.' },
      plans: { eyebrow: 'Тарифы', title: 'Выберите план под задачу', desc: 'Фиксированная цена — заказ в WhatsApp или через <a href="contact">форму</a>.' },
      compare: { eyebrow: 'Сравнение', title: 'Что входит в каждый план?', desc: 'Сверьте таблицу или спросите в WhatsApp.' },
      timeline: { eyebrow: 'Путь сдачи', title: '5 дней до запуска — по шагам', desc: 'У каждого дня есть цель — прогресс в Zoom, Meet или WhatsApp.' },
      why: { eyebrow: 'Почему Fast?', title: 'Почему Fast Web Studio?' },
      showcase: { eyebrow: 'Примеры', title: 'Сайты, сделанные с Bizdavar' },
      faq: { eyebrow: 'FAQ', title: 'Вопросы перед заказом' }
    },
    cta: {
      title: 'Готовы запустить сайт?',
      desc: 'Форма, Zoom/Meet или WhatsApp — счёт в USD или EUR от $99.',
      btnWa: 'Начать в WhatsApp',
      btnForm: 'Форма контакта'
    },
    relatedLinks: [
      { title: 'Статья Fast Studio', url: 'articles/fast-studio', desc: 'Как заказать' },
      { title: 'Чек-лист 5 дней', url: 'articles/website-speed-5-days', desc: 'Подготовка контента' },
      { title: 'Веб и приложения на заказ', url: 'custom-web-app', desc: 'Индивидуальный проект' },
      { title: 'Портфолио', url: 'portfolio', desc: 'Проекты Bizdavar' }
    ]
  });
  deepMerge(ru.productsPage || {}, {
    crumb: 'Продукты Bizdavar',
    statusWaitlist: 'Лист ожидания',
    hero: {
      tag: 'Продукты и промышленные бренды',
      title: 'Продукты Bizdavar и поставки VEGA, Prosense',
      desc: 'WhatsApp CRM и сайты — плюс датчики VEGA, детекторы Prosense, Liqui Moly и Teltonika. Консультация на русском.',
      ctaLive: 'Живые продукты',
      ctaCatalog: 'Полный каталог',
      ctaSupply: 'Промышленные бренды',
      ctaContact: 'Запросить продукт'
    },
    pillars: {
      eyebrow: 'Категории продуктов',
      title: 'Программы и кожа',
      desc: 'В продаже: ПО и кожа. BizTab, BizClean, BizPad и старые линии только в истории компании.'
    },
    intro: {
      title: 'Что мы делаем',
      body: 'Живое ПО — <strong>FXGuard</strong> и BizSwap, плюс страусиная кожа. BizTab, BizClean и BizPad больше не производятся и остаются в истории компании.',
      statProducts: '3',
      statProductsLabel: 'продукты в продаже',
      statCats: '2',
      statCatsLabel: 'основные категории'
    },
    featured: {
      desc: 'В продаже: WhatsApp CRM от $49/мес, BizSwap и страусиная кожа. FXGuard Accounting в листе ожидания. Оборудование Тебриза — в истории компании.'
    },
    catalog: {
      desc: 'Только линии, которые мы ещё продаём и у которых есть своя страница.'
    },
    explore: {
      ownedDesc: 'У ПО, тебризского железа и страусиной кожи есть свои страницы. FXGuard Accounting в листе ожидания.'
    },
    categories: {
      software: { label: 'ПО и SaaS', desc: 'WhatsApp CRM и Accounting из FXGuard, плюс BizSwap' },
      'iot-health': { label: 'IoT и гигиена', desc: 'Термометр, санитайзер и бесконтактные устройства' },
      packaging: { label: 'Упаковка и запайка', desc: 'Вакуумные запайщики и линии упаковки' },
      medical: { label: 'Медицина и СИЗ', desc: 'Нагревательный мат BizPad и линии масок' }
    },
    items: {
      fxguard: {
        title: 'Общий WhatsApp inbox',
        desc: 'Общий inbox, клиент, тикет и задача — от $49/мес. Филиалы и пакет FX — с Cloud Business, $249.',
        homeDesc: 'Командный WhatsApp inbox — от $49'
      },
      bizpad: {
        title: 'Нагревательный мат',
        desc: 'Нагревательный мат для дома, авто и лежанки. Эта модель больше не производится.',
        homeDesc: 'Нагревательный мат для дома и автокресла'
      },
      biztab: {
        title: 'Бесконтактный настенный термометр',
        desc: 'Настенный бесконтактный термометр, сделанный в Тебризе. Эта модель больше не производится.',
        homeDesc: 'Бесконтактный термометр для входа и клиники'
      },
      bizswap: {
        title: 'Пресейл и своп токенов',
        desc: 'Кошелёк, своп и on-chain пресейл — BEP-20 и RWA.',
        homeDesc: 'Ончейн-своп и пресейл токена'
      },
      'fxguard-accounting': {
        title: 'FXGuard Accounting',
        desc: 'Учёт для финансовых и обменных команд — пока в листе ожидания. Публичное демо отдельно от CRM.'
      },
      bizclean: {
        name: 'BizClean',
        title: 'Гигиена и дезинфекция',
        desc: 'Автоматический санитайзер, сделанный в период пандемии. Эта модель больше не производится.'
      },
      biztouch: {
        name: 'BizTouch',
        title: 'Бесконтактные решения',
        desc: 'Бесконтактные устройства для входа, гигиены и общественных пространств.'
      },
      bizroll: {
        name: 'BizRoll',
        title: 'Рулон и упаковка',
        desc: 'Рулонные и упаковочные машины для промышленного производства.'
      },
      'sealer-home': {
        name: 'Бытовой вакууматор',
        title: 'Домашняя запайка',
        desc: 'Вакуумный запайщик для дома и небольшой мастерской.'
      },
      'sealer-pneumatic': {
        name: 'Пневматический вакууматор',
        title: 'Пневматическая запайка',
        desc: 'Пневматический запайщик для полупромышленных линий.'
      },
      'sealer-robotic': {
        name: 'Роботизированный вакууматор',
        title: 'Роботизированная запайка',
        desc: 'Роботизированная линия запайки для серийной упаковки.'
      },
      'mask-production': {
        name: 'Линия трёхслойных масок',
        title: 'Машина для масок',
        desc: 'Оборудование для трёхслойных масок — разработано в период COVID под спрос на СИЗ.'
      },
      'heat-pad-production': {
        name: 'Линия нагревательных матов',
        title: 'Машина для матов',
        desc: 'Оборудование для производства нагревательных матов — медицина и обогрев.'
      }
    }
  });
  if (!ru.pages) ru.pages = {};
  deepMerge(ru.pages, pageSeoRu);
  if (!ru.caseStudy) ru.caseStudy = {};
  ru.caseStudy.asilFeed = {
    hero: { tag: 'Кейс веб-дизайна', title: 'ASIL — сайт, сервер и корпоративная почта', desc: 'Бренд кормов для лошадей и скота в Дубае — двуязычный сайт, сервер и корпоративная почта от Bizdavar Group' },
    about: {
      title: 'О проекте',
      body: '<strong>ASIL</strong> — клиент Bizdavar Group, бренд питания лошадей и скота компании Bio Balance International Foodstuff Trading LLC в Дубае. Мы спроектировали двуязычный сайт, подняли сервер и настроили корпоративную почту на домене asilfeed.com. Это <strong>кейс веб-дизайна и инфраструктуры</strong>.',
      servicesTitle: 'Что сделала Bizdavar',
      services: ['Дизайн и разработка двуязычного корпоративного сайта (английский и арабский)', 'Каталог продуктов, подбор корма и страницы контактов', 'Запуск сервера и размещение домена asilfeed.com', 'Корпоративная почта компании на домене', 'Мобильная вёрстка и структура контента'],
      clientTitle: 'Сфера клиента',
      clientBody: 'ASIL поставляет корма для лошадей, витамины и добавки, а также корма для верблюдов, овец и коз с учётом климата Персидского залива. Подробности на официальном сайте клиента.',
      challengeTitle: 'Задача',
      challenge: 'Бренду в Дубае нужны были двуязычный сайт, стабильный сервер и почта на собственном домене, чтобы конюшни и клиенты региона видели продукты и контакты в одном месте.',
      resultsTitle: 'Результат',
      result1: 'Живой сайт asilfeed.com с кормами, добавками и разделом для скота',
      result2: 'Сервер запущен, сайт работает на инфраструктуре компании',
      result3: 'Корпоративная почта на домене, включая info@asilfeed.com',
      ctaSite: 'Открыть сайт ASIL',
      ctaOrder: 'Заказать похожий сайт',
      ctaPortfolio: 'Другие кейсы',
      siteTitle: 'Карта сайта'
    },
    shots: { hero: 'Главная — натуральное питание лошадей для жары', why: 'Четыре причины выбрать ASIL: климат Залива, натуральный состав, экспертная поддержка, поставка из Дубая', range: 'Три линейки: корма для лошадей, витамины и добавки, корма для скота', feeds: 'Каталог кормов для лошадей', supplements: 'Каталог витаминов и добавок', pack: 'Упаковка мешка с кормом, рядом с каталогом', product: 'Страница продукта ASIL Endurance', guide: 'Руководство по кормлению, польза и назначение', related: 'Сопутствующие продукты на странице товара', finder: 'Feed Finder и статьи по питанию', about: 'О Bio Balance International', footer: 'Подвал с контактами — два телефона Дубая, WhatsApp и info@asilfeed.com' },
    geoText: 'Кейс сайта, сервера и корпоративной почты для брендов кормов в ОАЭ и Персидском заливе — Bizdavar Group.'
  };
  if (!ru.blogPage) ru.blogPage = {};
  deepMerge(ru.blogPage, {
    hero: {
      tag: 'Экспертный блог',
      title: 'Веб-дизайн, цифровой рост и промышленные поставки',
      desc: 'Гайды с живых проектов: англоязычные сайты со счётом в USD или EUR, кампании Google/Meta/LinkedIn, SEO и оригинальные VEGA, Prosense и Teltonika по всему миру — плюс бесплатные инструменты, чтобы сразу применить советы.',
      ctaArticles: 'Смотреть статьи',
      ctaTopics: 'Темы',
      ctaTools: 'Бесплатные инструменты',
      ctaConsult: 'Бесплатная консультация'
    },
    intro: {
      title: 'Практика с живых проектов',
      body: 'У блога Bizdavar три направления: <a href="/pages/products#supply">промышленные поставки</a> (<a href="/pages/vega">VEGA</a>, <a href="/pages/prosense">Prosense</a>, <a href="/pages/teltonika">Teltonika</a>, <a href="/pages/liqui-moly">Liqui Moly</a>), <a href="/pages/fast">сайты и приложения</a> и <a href="/pages/services">цифровой маркетинг</a>. Каждая статья ведёт в каталог, на услугу или к запросу в WhatsApp, а <a href="/pages/tools">бесплатные инструменты</a> помогут применить советы в тот же день.',
      imageAlt: 'Рабочий стол с промышленным датчиком уровня и маркетинговой панелью — блог Bizdavar',
      statPosts: '29',
      statPostsLabel: 'Гайды',
      statLangs: '5',
      statLangsLabel: 'Языки',
      statTools: '7',
      statToolsLabel: 'Бесплатных инструментов',
      statTopics: '5',
      statTopicsLabel: 'Тематические кластеры'
    },
    tools: {
      eyebrow: 'Бесплатные инструменты',
      title: 'От чтения к делу — с бесплатными инструментами',
      desc: 'Без регистрации, прямо в браузере: проверьте скорость сайта, создайте ссылку WhatsApp и UTM или рассчитайте объём резервуара.',
      all: 'Все бесплатные инструменты',
      items: [
        { title: 'Тест скорости сайта', desc: 'Оценка PageSpeed и Core Web Vitals — дополнение к статьям о веб-дизайне и SEO.' },
        { title: 'Генератор ссылки WhatsApp', desc: 'Ссылка wa.me с готовым сообщением и QR — для страницы контактов, локального SEO и Instagram.' },
        { title: 'Конструктор UTM', desc: 'Узнайте, какая кампания принесла продажу, — в паре со статьями о маркетинге.' },
        { title: 'Расчёт объёма резервуара', desc: 'Вертикальный, горизонтальный и прямоугольный резервуар — до выбора датчика уровня VEGA.' },
        { title: 'Конвертер давления и расхода', desc: 'bar, psi, м³/ч и gpm — для чтения даташитов и промышленных запросов.' },
        { title: 'Тест скорости интернета', desc: 'Загрузка, отдача, пинг и джиттер за 30 секунд.' }
      ]
    },
    featured: {
      eyebrow: 'Выбор редакции',
      title: 'Новые гайды',
      desc: 'Свежие статьи с прямыми ссылками на услугу или запрос цены.'
    },
    linkHub: {
      eyebrow: 'Быстрые переходы',
      title: 'Из блога на ключевые страницы',
      desc: 'Внутренние ссылки на услуги, каталоги и контакты — без поиска по меню.',
      items: [
        { title: 'Бесплатные инструменты', url: '/pages/tools', desc: '7 инструментов без регистрации' },
        { title: 'Тест скорости сайта', url: '/pages/website-speed-test', desc: 'PageSpeed и Core Web Vitals' },
        { title: 'Сайты для США/ЕС', url: '/pages/articles/website-design-us-eu', desc: 'От $99 / счёт в EUR' },
        { title: 'Реклама США/ЕС', url: '/pages/articles/digital-marketing-us-eu', desc: 'Google, Meta, LinkedIn' },
        { title: 'Fast Studio', url: '/pages/fast', desc: 'Сайт за 5 дней' },
        { title: 'Услуги', url: '/pages/services', desc: 'Веб, реклама и приложения' },
        { title: 'Купить VEGAPULS', url: '/pages/articles/buy-vegapuls-iran', desc: 'Датчик уровня по всему миру' },
        { title: 'Каталог VEGA', url: '/pages/vega', desc: 'Датчики уровня и давления' },
        { title: 'Купить Prosense', url: '/pages/articles/buy-prosense-iran', desc: 'Газоанализаторы' },
        { title: 'Teltonika', url: '/pages/teltonika', desc: 'FMB920 от $29' },
        { title: 'Промышленная торговля', url: '/pages/articles/industrial-trade-iran', desc: 'Все бренды' },
        { title: 'Контакты', url: '/pages/contact', desc: 'Запрос в WhatsApp' }
      ]
    },
    topics: {
      eyebrow: 'Кластеры',
      title: 'От SEO до датчиков VEGA',
      desc: 'Выберите по задаче — каждый кластер ведёт на услугу или продукт.',
      digital: { label: 'Цифровой маркетинг', desc: 'SEO, CRO и SMM' },
      web: { label: 'Веб-дизайн', desc: 'Многоязычный сайт и Fast Studio' },
      industrial: { label: 'Промпоставки', desc: 'VEGA и КИП' },
      products: { label: 'Продукты Bizdavar', desc: 'BizPad, BizTab и BizClean' },
      company: { label: 'О компании', desc: 'История и направления' }
    },
    catalog: {
      eyebrow: 'Каталог статей',
      title: 'Все гайды одним взглядом',
      desc: 'Фильтр по теме или сразу откройте статью — ссылки есть в HTML для поисковиков.',
      filterAll: 'Все',
      empty: 'В этой теме статей нет.',
      filterAria: 'Фильтр тем блога',
      countText: '{count} материалов',
      relatedService: 'Связанная услуга'
    },
    clusters: {
      eyebrow: 'Следующий шаг',
      title: 'От статьи к запросу',
      desc: 'Если гайда мало — запустите ту же тему как проект с Bizdavar.',
      digitalTitle: 'Маркетинг и SEO',
      digitalDesc: 'Кампании, SEO и SMM по всему миру.',
      webTitle: 'Веб-дизайн',
      webDesc: 'Корпоративный и магазин за 5 дней — RTL и базовое SEO.',
      industrialTitle: 'Купить VEGA',
      industrialDesc: 'Order code, проформа и логистика.',
      prosenseTitle: 'Детекторы Prosense',
      prosenseDesc: 'Газ, пламя и SIL — B2B-проформа.',
      portfolioTitle: 'Портфолио',
      portfolioDesc: 'Marvi Society, FXGuard и цифровые проекты.',
      appsTitle: 'iOS-приложения',
      appsDesc: 'Дизайн, Swift и публикация в App Store.'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Перед чтением',
      desc: 'Короткие ответы на частые запросы о блоге Bizdavar.',
      items: [
        { q: 'О чём блог Bizdavar?', a: 'Гайды по цифровому маркетингу, SEO, многоязычным сайтам, Fast Web Studio, поставке датчиков VEGA и продуктам BizPad и BizTab.' },
        { q: 'На скольких языках публикуются статьи?', a: 'Хаб блога и основные статьи индексируются на фарси, турецком, английском, русском и арабском — отдельные hreflang URL.' },
        { q: 'Как найти статью по услуге?', a: 'Используйте фильтр тем или перейдите из кластеров маркетинга, веба и поставок на страницы услуг.' },
        { q: 'Что делать после гайда по VEGA?', a: 'Отправьте модель или данные резервуара в WhatsApp или форму — проформа и код заказа выдаются Bizdavar.' },
        { q: 'Есть ли продукты Bizdavar в блоге?', a: 'Да. BizTab, BizClean V5 и нагревательный мат BizPad открываются из этого каталога.' },
        { q: 'Какие бесплатные инструменты есть у Bizdavar?', a: 'Тест скорости сайта и интернета, «Мой IP», генераторы ссылок WhatsApp и UTM, расчёт объёма резервуара и конвертер давления/расхода — бесплатно, без регистрации и на пяти языках.' },
        { q: 'У меня есть идея для статьи — куда её отправить?', a: 'Напишите вопрос или тему в WhatsApp или через форму контакта — новые гайды пишутся по реальным вопросам покупателей и клиентов.' }
      ]
    },
    cta: {
      title: 'Нужна экспертная консультация?',
      desc: 'Напишите тему в <a href="/pages/contact">форме контакта</a> — или в WhatsApp.',
      btn: 'Запросить консультацию',
      btnWa: 'WhatsApp'
    },
    geoText: 'Статьи для бизнеса Ирана и Турции — цифровой маркетинг, SEO, многоязычный веб и поставки VEGA.',
    related: [
      { title: 'Веб США/ЕС', desc: 'От $99 / счёт EUR', titleKey: 'blogPage.related.0.title', descKey: 'blogPage.related.0.desc' },
      { title: 'Ads США/ЕС', desc: 'Google, Meta, LinkedIn', titleKey: 'blogPage.related.1.title', descKey: 'blogPage.related.1.desc' },
      { title: 'Каталог VEGA', desc: 'Датчики уровня и давления', titleKey: 'blogPage.related.2.title', descKey: 'blogPage.related.2.desc' },
      { title: 'Контакты', desc: 'Бесплатная консультация', titleKey: 'blogPage.related.3.title', descKey: 'blogPage.related.3.desc' }
    ]
  });
  ru.blogPosts = [
    { title: 'Английский веб-дизайн для США и ЕС — счёт в USD или EUR', excerpt: 'Тарифы от $99 / ~€90, Stripe, Zoom/Meet и счёт в долларах или евро.', category: 'Веб-дизайн' },
    { title: 'Цифровой маркетинг для США и ЕС — бюджет в USD и EUR', excerpt: 'Google Ads, Meta и LinkedIn со счётом USD/EUR и отчётом GA4.', category: 'Цифровой маркетинг' },
    { title: 'Купить VEGAPULS 6X по всему миру — цена, код заказа, запрос', excerpt: 'Как купить оригинальный радарный уровнемер для резервуара по всему миру — проформа и WhatsApp.', category: 'Промоборудование' },
    { title: 'Запрос цены VEGA по всему миру — что прислать', excerpt: 'Чек-лист закупщика: резервуар, среда, Ex/SIL и фото шильдика.', category: 'Промоборудование' },
    { title: 'Купить газовый детектор Prosense по всему миру — PQ и SIL', excerpt: 'Оригинальные детекторы для нефти и HVAC — запрос в WhatsApp.', category: 'Промоборудование' },
    { title: 'Промышленная торговля по всему миру — VEGA, Prosense и оригинал', excerpt: 'Один контакт на фарси для КИП, газовой безопасности, GPS и масел.', category: 'Промоборудование' },
    { title: 'Купить Teltonika FMB920 по всему миру — от $29', excerpt: 'Оригинальный GPS для автопарков по всему миру — FMB920, FMC650 и DualCam.', category: 'Промоборудование' },
    { title: 'Купить двигатель Gamak по всему миру — кВт, фланец, запрос', excerpt: 'Оригинальный мотор для насосов и линий — проформа.', category: 'Промоборудование' },
    { title: 'Купить весы и POS Digi System по всему миру', excerpt: 'Оригинальные весы и касса для магазинов по всему миру — проформа.', category: 'Промоборудование' },
    { title: 'Купить весы Teraoka по всему миру — deli, POS, этикетка', excerpt: 'Оригинальные весы Teraoka Seiko для магазина и кухни.', category: 'Промоборудование' },
    { title: 'Поставка датчиков VEGA по всему миру — от запроса до объекта', excerpt: 'Консультация, проформа и логистика оригинального VEGA для проектов по всему миру.', category: 'Промоборудование' },
    { title: 'Многоязычный сайт для международного рынка', excerpt: 'hreflang, локальное доверие и быстрая сдача для бизнеса на двух рынках.', category: 'Веб-дизайн' },
    { title: 'Что такое цифровой маркетинг? Полный гид для бизнеса', excerpt: 'SEO, Google Ads, SMM и измерение лидов — практический путь по всему миру.', category: 'Цифровой маркетинг' },
    { title: 'Как цифровой маркетинг увеличивает продажи?', excerpt: 'Практические способы превратить посетителя в клиента.', category: 'Цифровой маркетинг' },
    { title: 'Управление соцсетями — SMM-стратегия для брендов', excerpt: 'Контент, календарь публикаций и таргет в Instagram и LinkedIn.', category: 'SMM' },
    { title: 'Сайт за 5 дней — гайд Fast Studio', excerpt: 'Тарифы Fast Web Studio для стартапов.', category: 'Веб-дизайн' },
    { title: 'Как выбрать промышленный датчик — VEGA и КИП', excerpt: 'Ключевые моменты поставки VEGA и измерительного оборудования.', category: 'Промоборудование' },
    { title: 'Что такое Bizdavar Group? История, команда, направления', excerpt: 'Профиль: основатель, 11 стран, 100+ проектов и экосистема брендов.', category: 'О компании' },
    { title: 'BizTab — первый бесконтактный настенный термометр Тебриза', excerpt: 'Продукт Bizdavar — погрешность менее 0,3°C, одобрение Университета Тебриза.', category: 'Свой продукт' },
    { title: 'Санитайзер рук Bizdavar V5', excerpt: 'Ультразвуковой датчик и автораспыление — инженерия Bizdavar.', category: 'Свой продукт' },
    { title: 'BizPad — нагревательный мат BizPad', excerpt: 'Проектирование и производство в инкубаторе Университета Тебриза с Imen Sahand Padideh.', category: 'Свой продукт' },
    { title: 'Разработка приложений любого типа — iOS, Android и веб', excerpt: 'От идеи и UI/UX до кода и публикации в App Store и Google Play.', category: 'Разработка приложений' },
    { title: 'Поставка газовых датчиков Prosense', excerpt: 'Выбор модели и B2B-запрос для нефти и HVAC.', category: 'Промоборудование' },
    { title: 'Поставка Liqui Moly — масла и присадки', excerpt: 'Моторные масла для автопарка и мастерских — B2B Bizdavar.', category: 'Промоборудование' },
    { title: 'Выездные услуги Bizdavar — Тебриз', excerpt: 'CCTV, проводка и скрытая подсветка — WhatsApp.', category: 'Выездные услуги' },
    { title: 'Локальное SEO — Google Maps по всему миру', excerpt: 'Google Business Profile, NAP и локальные страницы.', category: 'Цифровой маркетинг' },
    { title: 'Дизайн сайта для обменника и финансов', excerpt: 'Живые курсы, KYC, кошелёк, OTC и админ-панель — кейс Bizdavar.', category: 'Финтех' }
  ];
  ru.liquiMolyPage = liquiPage.ru;
  ru.autoMotoPage = {
    sections: {
      trust: { eyebrow: 'Почему Bizdavar', title: 'Полный каталог мотоэкипировки', desc: 'Цена на карточке — в долларах США, с международной доставкой. Если цены нет, товар только по запросу.' },
      buy: { eyebrow: 'Путь покупки', title: 'От выбора до отправки — пять шагов', desc: 'Стоимость товара отдельно, почта отдельно. Обе суммы — в проформе до оплаты.' },
      quote: { eyebrow: 'Как запросить', title: 'Пришлите размер или артикул', desc: 'Для одежды достаточно размера, роста и веса — проформа выходит быстрее.' },
      highlights: { eyebrow: 'Хиты', title: 'От шлема до туристических мотобот', desc: 'Цена в долларах США, международная доставка. Нет цены — только запрос.' },
      catalog: { eyebrow: 'Каталог', title: 'Мотоэкипировка', desc: '3626 мототоваров с живыми фото: шлемы, куртки, перчатки, брюки, мотоботы и интерком.' },
      iran: { eyebrow: 'Для кого', title: 'Кому подходит', desc: 'Мотомагазин, городской райдер, оффроуд и частный заказ.', note: 'Нет размера? Пришлите рост и вес в WhatsApp.' },
      supply: { eyebrow: 'Поставка Bizdavar', title: 'Сервис мотомагазина', desc: 'Один контакт для шлемов, курток, мотобот и остальной экипировки.' },
      faq: { eyebrow: 'Вопросы', title: 'Цена, почта и размер', desc: 'Нет ответа? Напишите в WhatsApp.' }
    },
    officialNote: 'Цена на карточке — в долларах США, с международной доставкой. Нет цены — только запрос. Немецкие масла — <a href="liqui-moly">Liqui Moly</a> · <a href="auto-moto">Auto-Moto</a> · <a href="car-parts">магазин тормозов</a> · <a href="contact">контакты</a>',
    cta: { title: 'Нужна цена на шлем, куртку или мотоботы?', desc: 'Пришлите размер или артикул. Придёт проформа; почта подтверждается после заказа.', btnForm: 'Форма запроса', btnServices: 'Каталог' },
    sticky: { label: 'Запрос мотоэкипировки', hint: 'Доллары США, международная доставка' },
    geoText: 'Поставка мотоэкипировки — цена на карточке в долларах США, с международной доставкой.',
    related: [{ title: 'Auto-Moto', desc: 'Два магазина: экипировка и тормоза' }, { title: 'Магазин тормозов', desc: 'Колодки и диски по марке и модели' }, { title: 'Liqui Moly', desc: 'Масла и присадки' }, { title: 'Контакты', desc: 'Размер одежды или артикул' }]
  };
  ru.vegaPage = vegaPage.ru;
  ru.uwtPage = uwtPage.ru;
  ru.prosensePage = prosensePage.ru;
  deepMerge(ru.conversions || {}, conversionsRu);
  deepMerge(ru.contactPage || {}, contactPageRu);
  if (ru.contact) {
    ru.contact.whatsappMessage = 'Здравствуйте, пишу с сайта bizdavar.com.';
    ru.contact.channelIr = 'WhatsApp Иран';
    ru.contact.channelTr = 'WhatsApp Турция';
    ru.contact.channelField = 'Технические услуги';
    ru.contact.address = 'Иран · Турция · Армения · Дубай';
    ru.contact.workingHours = '24/7 — всегда на связи';
  }
  ru.contactPage = Object.assign({}, ru.contactPage || {}, {
    connectTitle: 'Каналы связи',
    websites: 'Сайты',
    title: 'Контакты',
    mapImgAlt: 'Международное сотрудничество — Bizdavar Group',
    heroTitle: 'Консультация на русском — сайт, CRM или поставка',
    heroDesc: 'Для компаний СНГ и русскоязычных команд: сайт, WhatsApp CRM или датчики VEGA/Prosense. Форма, Zoom/Meet или WhatsApp. Счёт в USD или EUR.',
    formTitle: 'Форма заявки',
    formDesc: 'Имя и WhatsApp обязательны. Email по желанию.',
    subtitle: 'Заполните форму или напишите в WhatsApp — ответ в рабочие часы',
    firstName: 'Имя',
    lastName: 'Фамилия',
    placeholderFirstName: 'Ваше имя',
    placeholderLastName: 'Ваша фамилия',
    name: 'Имя и фамилия',
    email: 'Эл. почта',
    phone: 'Телефон / WhatsApp',
    service: 'Тип услуги',
    servicePlaceholder: 'Выберите...',
    message: 'Ваше сообщение',
    messagePlaceholder: 'Кратко опишите задачу...',
    privacy: 'Я согласен с',
    privacyBefore: 'Я согласен с',
    privacyLink: 'политикой конфиденциальности',
    privacyAfter: '.',
    privacyAgree: '.',
    submit: 'Отправить запрос',
    formNote: 'Данные используются только для ответа на ваш запрос.',
    formSending: 'Отправка…',
    formSuccess: 'Сообщение отправлено. Мы свяжемся с вами в ближайшее время.',
    formSuccessMailto: 'Сообщение готово к отправке. Если окно почты не открылось, напишите на info@bizdavar.com.',
    formSuccessWhatsapp: 'Сообщение готово для WhatsApp. Если окно не открылось, используйте кнопки WhatsApp на этой странице.',
    geoText: 'Консультация на русском из Стамбула — Zoom/Meet или WhatsApp. Счёт в USD или EUR. Поставки в СНГ и на Ближний Восток.',
    formError: 'Отправка не удалась. Повторите попытку или напишите на info@bizdavar.com.',
    waTr: 'WhatsApp Турция',
    waIr: 'WhatsApp Иран',
    mapTitle: 'Международное сотрудничество',
    mapDesc: 'Русскоязычная поддержка для СНГ: сайты, маркетинг и промышленные поставки из Стамбула и Дубая.',
    optDm: 'Цифровой маркетинг',
    optWeb: 'Сайт на русском или английском (USD / EUR)',
    optFast: 'Fast Web Studio — от $99',
    optApps: 'Приложения и системы',
    optServer: 'Серверы и инфраструктура',
    optSmm: 'SMM',
    optField: 'Технические услуги (камеры, проводка, скрытый свет)',
    optIndustrial: 'Поставка промышленного оборудования',
    optAutoMoto: 'Мотоэкипировка',
    motoInquiry: 'Запрос мотоэкипировки — {product}\n\nРазмер:\nРост и вес:\nКоличество:\n',
    optConsult: 'Бизнес-консалтинг',
    optFxguard: 'FXGuard — inbox от $49',
    optAccounting: 'FXGuard Accounting — лист ожидания',
    optBizswap: 'BizSwap',
    optOstrich: 'Кожа страуса',
    optOther: 'Другое'
  });
  if (ru.geo) {
    ru.geo.summary = 'Русскоязычная поддержка для СНГ и 11 стран — WhatsApp, Zoom и международная поставка из Стамбула.';
  }
  if (ru.seo) {
    ru.seo.defaultTitle = pageSeoRu.home.seoTitle;
    ru.seo.defaultDescription = pageSeoRu.home.seoDescription;
  }

  /* ─── Arabic (RTL) ─── */
  var ar = clone(window.BIZDAVAR_LOCALES.en);
  ar.lang = 'ar';
  ar.dir = 'rtl';
  ar.localeTag = 'ar_AE';
  ar.siteName = 'Bizdavar Group';
  deepMerge(ar.common, Object.assign({}, commonLang, {
    langLabel: 'اللغة',
    breadcrumbAria: 'مسار الصفحة',
    inquiry: 'طلب عرض سعر',
    contactForm: 'نموذج الاتصال',
    rights: 'جميع الحقوق محفوظة',
    skipLink: 'الانتقال إلى المحتوى الرئيسي',
    freeConsult: 'استشارة مجانية',
    freeConsultWa: 'استشارة مجانية عبر واتساب',
    contact: 'اتصل بنا',
    menu: 'القائمة',
    whatsapp: 'واتساب',
    homeAria: 'الصفحة الرئيسية',
    mainNav: 'القائمة الرئيسية',
    relatedPages: 'صفحات ذات صلة',
    learnMore: 'اعرف المزيد',
    readMore: 'اقرأ المزيد',
    viewAll: 'عرض الكل',
    backToTop: 'العودة للأعلى',
    details: 'التفاصيل',
    view: 'عرض',
    articleLocaleNote: 'يُعرض المقال باللغة التي اخترتها.',
    closeMenu: 'إغلاق القائمة',
    openMenu: 'فتح أو إغلاق القائمة',
    mobileNav: 'قائمة الجوال',
    bottomNav: 'تنقل سفلي',
    openDrawer: 'فتح القائمة',
    guidesTitle: 'اقرأ قبل الاستعلام',
    guidesDesc: 'أدلة الشراء — رمز الطلب وقائمة تحقق وواتساب.',
    guideBuyProsense: 'شراء كاشف Prosense',
    guideBuyProsenseDesc: 'PQ وSafeVader وSIL',
    offerMap: {
      aria: 'مسارات Bizdavar الثلاثة',
      lead: 'من أين تبدأ؟',
      servicesNum: '٠١',
      servicesTitle: 'الخدمات',
      servicesDesc: 'موقع Fast من ٩٩$. التسويق والتطبيقات والعمل الميداني بعرض سعر منفصل.',
      servicesGo: 'إلى الخدمات',
      productsNum: '٠٢',
      productsTitle: 'منتجات Bizdavar',
      productsDesc: 'WhatsApp CRM ومحاسبة FXGuard وBizSwap',
      productsGo: 'إلى المنتجات',
      supplyNum: '٠٣',
      supplyTitle: 'التوريد الصناعي',
      supplyDesc: 'VEGA وProsense وLiqui Moly وTeltonika — فاتورة بالدولار من دبي وإسطنبول',
      supplyGo: 'افتح الكتالوج'
    }
  }));
  deepMerge(ar.nav, {
    home: 'الرئيسية',
    about: 'من نحن',
    gallery: 'معرض الصور',
    services: 'الخدمات',
    products: 'المنتجات',
    portfolio: 'الأعمال',
    blog: 'المدونة',
    tools: 'الأدوات',
    contact: 'اتصل بنا',
    webDesign: 'تصميم المواقع',
    servicesAll: 'كل الخدمات',
    productsCatalog: 'كل المنتجات',
    serviceDigital: 'التسويق الرقمي',
    serviceDigitalDesc: 'حملات وSEO وتحسين التحويل',
    serviceWeb: 'ويب وتطبيقات',
    serviceWebDesc: 'استشارة الويب وتطبيق الويب',
    serviceApps: 'تطبيقات وأنظمة',
    serviceAppsDesc: 'Android وiOS ولوحات إدارية',
    serviceServer: 'إدارة الخوادم',
    serviceServerDesc: 'VPS وأمان ونسخ احتياطي',
    serviceSmm: 'إدارة SMM',
    serviceSmmDesc: 'محتوى وريلز وإعلانات مدفوعة',
    serviceField: 'خدمات فنية',
    serviceFieldDesc: 'كاميرات وتمديدات وإضاءة',
    serviceFieldFeaturedDesc: 'تبريز — الفريق الفني',
    productsSupplyDesc: 'استشارة واختيار الموديل وعرض سعر شفاف',
    productsSupplyLink: 'علامات صناعية',
    productsHardware: 'الجلد وسجل الشركة',
    productsMegaHint: 'برمجيات وSaaS بيزدوار',
    servicesMegaHint: 'خدمات ميدانية بيزدوار',
    servicesConsult: 'استشارة خدمات',
    servicesConsultDesc: 'النموذج وواتساب',
    tabServicesDigital: 'رقمي وبرمجيات',
    tabServicesField: 'خدمات فنية',
    servicesGroupGrowth: 'نمو وتسويق',
    servicesGroupBuild: 'بناء وبنية تحتية',
    servicesGroupField: 'تنفيذ ميداني',
    serviceFieldBadge: 'ميداني',
    tabOwned: 'منتجات بيزدوار',
    tabLines: 'خطوط وكتالوج',
    tabBrands: 'توريد العلامات',
    productsLines: 'خطوط إنتاج',
    productsSoftware: 'برمجيات وSaaS',
    productsQuote: 'طلب عرض سعر',
    brandGroupSensing: 'أجهزة دقيقة',
    brandGroupTelematics: 'أسطول وتتبع',
    brandGroupPower: 'معدات صناعية',
    brandGroupAuto: 'سيارات ودراجات نارية',
    brandGroupRetail: 'تجزئة وموازين',
    brandVegaDesc: 'حساسات مستوى وضغط',
    brandUwtDesc: 'حساسات مستوى الصوامع',
    brandProsenseDesc: 'كواشف غاز ولهب',
    brandTeltonikaDesc: 'السعر الأساسي للجهاز من ٢٩ دولاراً',
    brandTeltonikaBadge: 'من ٢٩$',
    brandGamakDesc: 'محركات كهربائية صناعية',
    brandPneumaticLabel: 'هواء مضغوط',
    brandEnpoDesc: 'هواء مضغوط وأسطوانات وصمامات',
    brandLiquiDesc: 'زيوت وإضافات',
    productAutoMoto: 'Auto-Moto',
    brandAutoMotoDesc: 'متجران: معدات دراجات نارية وفرامل',
    brandAutoMotoBadge: 'جديد',
    autoMotoShop: 'متجر الدراجات النارية',
    autoMotoShopDesc: 'خوذة وسترة وبوت',
    autoCarShop: 'متجر الفرامل',
    autoCarShopDesc: 'فحمات وأقراص',
    autoJacket: 'سترة دراجة',
    autoJacketDesc: 'جلد ونسيج ومطر',
    autoBoots: 'بوت دراجة',
    autoBootsDesc: 'مدينة وتورينغ وأوف رود',
    autoGloves: 'قفازات دراجة',
    autoGlovesDesc: 'صيفي وجلد وGore-Tex',
    autoHelmet: 'خوذة دراجة',
    autoHelmetDesc: 'وجه كامل وذقن متحرك وكروس',
    autoAllCats: 'كل الفئات',
    autoAllCatsDesc: 'كتالوج Auto-Moto الكامل',
    brandDigiDesc: 'نقاط بيع ومعدات متجر',
    brandTeraokaDesc: 'موازين وملصقات',
    productFxguard: 'WhatsApp CRM',
    productFxguardDesc: 'الصندوق من ٤٩ دولاراً · الفروع من ٢٤٩',
    productFxguardAccounting: 'محاسبة',
    productFxguardAccountingDesc: 'قائمة انتظار · لم يُعرض للبيع بعد',
    productFxguardAccountingBadge: 'انتظار',
    productBizswap: 'BizSwap',
    productBizswapDesc: 'ما قبل البيع وتبادل التوكن',
    productBiztab: 'BizTab',
    productBiztabDesc: 'مقياس حرارة IoT دون تلامس',
    productBizpad: 'BizPad',
    productBizpadDesc: 'حصيرة تدفئة BizPad',
    productBizclean: 'BizClean',
    productBizcleanDesc: 'معقم يدين تلقائي',
    productOstrich: 'جلد النعام',
    productOstrichDesc: 'كراست من 6.5 دولار · ساق من 6',
    productHardwareHistory: 'عتاد قديم',
    productHardwareHistoryDesc: 'BizTab وBizClean وBizPad — في السيرة فقط',
    productPackaging: 'تغليف ولحام',
    productPackagingDesc: 'في سجل الشركة فقط',
    productMedical: 'طبي وPPE',
    productMedicalDesc: 'في سجل الشركة فقط',
    productShop: 'متجر بالدرهم — بلا أصناف',
    productShopDesc: 'القائمة فارغة حالياً',
    customWebApp: 'ويب وتطبيق مخصص',
    fastDesc: 'إنجليزي من ٩٩ دولاراً · الفارسية لغة ثانية',
    customWebAppDesc: 'ويب أب ولوحات وتطبيقات مخصصة',
    portfolioShort: 'أعمال',
    site: 'الموقع'
  });
  deepMerge(ar.footer, {
    tagline: 'خدمات رقمية وتوريد صناعي للخليج والمنطقة — استشارة بالعربية وفاتورة بالدولار من دبي وإسطنبول.',
    services: 'الخدمات',
    quickLinks: 'روابط سريعة',
    brands: 'العلامات',
    connect: 'تواصل',
    contactUs: 'اتصل بنا',
    faq: 'الأسئلة',
    privacy: 'الخصوصية',
    speedTest: 'اختبار سرعة الإنترنت',
    digitalMarketing: 'التسويق الرقمي',
    webFast: 'تصميم ويب — Fast Studio',
    smm: 'إدارة SMM',
    industrial: 'توريد صناعي',
    webDesign: 'تصميم الويب',
    softwareApps: 'تطبيقات وأنظمة',
    serverOps: 'إدارة الخوادم',
    fieldTech: 'خدمات فنية',
    industrialShort: 'صناعي',
    customWebApp: 'ويب وتطبيق مخصص',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    connectShort: 'تواصل',
    followUs: 'تابعنا',
    legal: 'قانوني ووصول',
    hq: 'مكاتب: إيران · تركيا · أرمينيا · دبي'
  });
  deepMerge(ar.services, {
    digitalMarketing: 'التسويق الرقمي',
    webDesign: 'تصميم ويب وweb app',
    smm: 'إدارة SMM',
    softwareApps: 'تطبيقات وأنظمة',
    serverOps: 'إدارة الخوادم',
    fieldTech: 'خدمات فنية',
    industrial: 'توريد صناعي'
  });
  deepMerge(ar.supplyBrand, supplyBrandAr);
  deepMerge(ar.home, homeAr);
  deepMerge(ar.aboutPage || {}, {
    hero: {
      tag: 'عن بيزدوار',
      title: 'شريك نموك في الرقمي والصناعة',
      desc: 'منذ ٢٠١٣ — أكثر من ١٠٠ مشروع في ١١ دولة · تسويق وويب وفنتك وتوريد صناعي'
    },
    whatIs: {
      title: 'ما هي مجموعة Bizdavar؟',
      p1: 'Bizdavar Group وكالة رقمية ومورّد B2B أسّسها <strong>إرسان جاهد تبريزي</strong> عام ٢٠١٣. خدماتنا الرقمية: <a href="services#digital-marketing">التسويق</a> و<a href="fast">تصميم الويب</a> والفنك وSMM. برمجيات مثل FXGuard وBizSwap و<a href="products#supply">العلامات الصناعية</a> في صفحة المنتجات.',
      p2: 'أكثر من ١٠٠ مشروع ويب في ١١ دولة — من المواقع إلى توريد VEGA. البنية والنطاقات والاستضافة وSSL أيضاً لدينا. <a href="portfolio">الأعمال</a>'
    },
    features: ['تسويق رقمي', 'ويب احترافي', 'توريد معدات', 'بنية تحتية'],
    sections: {
      identityTitle: 'Bizdavar Group باختصار',
      leadershipTitle: 'المؤسس والفريق',
      activitiesTitle: 'مجالات الخبرة',
      ecosystemTitle: 'علامات ومشاريع مرتبطة',
      presenceTitle: 'الدول النشطة',
      exhibitionsTitle: 'المعارض والفعاليات',
      achievementsTitle: 'منتجات وابتكار بيزدوار',
      achievementsDesc: 'ثلاثة منتجات عتاد صُممت وصُنعت في تبريز: مقياس حرارة بلا تلامس، معقّم يدين آلي ووسادة تدفئة. المواصفات والمصادر على البطاقات.',
      sourcesTitle: 'مصادر وروابط',
      credentialsTitle: 'مهارات موثّقة',
      proofTitle: 'مؤشرات الثقة',
      faqTitle: 'أسئلة شائعة عن بيزدوار'
    },
    relatedLinks: [
      { title: 'الخدمات', url: 'services', desc: 'تسويق وويب وSMM وصناعة' },
      { title: 'الأعمال', url: 'portfolio', desc: 'حالات وعلامات' },
      { title: 'اتصل بنا', url: 'contact', desc: 'استشارة مجانية' }
    ],
    cta: {
      title: 'جاهز للعمل مع Bizdavar؟',
      desc: 'الاستشارة الأولى مجانية — <a href="contact" class="link-yellow">النموذج</a> أو واتساب.',
      btn: 'تواصل معنا'
    }
  });
  deepMerge(ar.fastPage || {}, {
    hero: {
      title: 'موقع احترافي خلال ٥ أيام — بالعربية أو الإنجليزية'
    },
    ui: {
      statDays: '٥ أيام', statDaysLabel: 'تسليم قياسي',
      statPrice: '$99', statPriceLabel: 'سعر البداية',
      statProjects: '١٠٠+', statProjectsLabel: 'مشروع بيزدوار',
      viewPlans: 'عرض الباقات', consultWa: 'واتساب أو Zoom',
      btnDevConsult: 'تطوير مخصص — تواصل معنا',
      navPlans: 'الباقات', navCompare: 'مقارنة', navTimeline: '٥ أيام', navShowcase: 'نماذج', navFaq: 'أسئلة',
      navSpeed: 'السرعة', navScope: 'الخدمات', navWhy: 'لماذا Fast', navGuides: 'أدلة', btnCustomApp: 'ويب وتطبيق مخصص', readGuide: 'اقرأ المزيد',
      oneTime: 'دفعة واحدة', orderWa: 'اطلب عبر واتساب', orContact: 'أو النموذج',
      compareFeature: 'المزايا', compareBasic: 'أساسي', compareStore: 'متجر', comparePro: 'احترافي',
      viewCase: 'عرض', navAria: 'أقسام Fast Web Studio',
      planSample: 'نموذج', planDelivery: 'التسليم',
      saveOff: 'خصم {n}٪ على الإطلاق'
    },
    sections: {
      for: { eyebrow: 'لمن؟', title: 'لمن يناسب Fast Web Studio؟', desc: 'شركات الخليج والمنطقة: موقع شركة أو متجر أو صفحة هبوط بالعربية أو الإنجليزية.' },
      speed: { eyebrow: 'السرعة', title: 'كيف نعمل بسرعة وبتخصص؟', desc: 'خطة يومية وتصميم حديث ومسار إلى ويب آب.' },
      scope: { eyebrow: 'النطاق', title: 'موقع ومتجر وويب آب وتطبيقات', desc: 'ابدأ بسعر Fast الثابت؛ للمشروع المخصص راجع <a href="custom-web-app">صفحة الويب والتطبيق</a>.' },
      deliverables: { eyebrow: 'التسليم', title: 'ماذا تستلم فعلاً؟', desc: 'موقع جاهز للبيع والليدات — لا قالباً فارغاً.' },
      guides: { eyebrow: 'أدلة', title: 'مواد تصميم الويب والتطبيق', desc: 'اقرأ قبل الطلب — أو افتح <a href="blog">المدونة</a>.' },
      plans: { eyebrow: 'الباقات', title: 'اختر الباقة المناسبة', desc: 'سعر ثابت — اطلب عبر واتساب أو <a href="contact">النموذج</a>.' },
      compare: { eyebrow: 'مقارنة', title: 'ماذا في كل باقة؟', desc: 'راجع الجدول أو اسأل على واتساب.' },
      timeline: { eyebrow: 'مسار التسليم', title: '٥ أيام حتى الإطلاق — خطوة بخطوة', desc: 'لكل يوم هدف — المتابعة عبر Zoom أو Meet أو واتساب.' },
      why: { eyebrow: 'لماذا Fast؟', title: 'لماذا Fast Web Studio؟' },
      showcase: { eyebrow: 'نماذج', title: 'مواقع أنجزناها مع بيزدوار' },
      faq: { eyebrow: 'أسئلة', title: 'أسئلة قبل الطلب' }
    },
    cta: {
      title: 'جاهز لإطلاق موقعك؟',
      desc: 'النموذج أو Zoom/Meet أو واتساب — فاتورة بالدولار أو اليورو من ٩٩$.',
      btnWa: 'ابدأ عبر واتساب',
      btnForm: 'نموذج التواصل'
    },
    relatedLinks: [
      { title: 'مقال Fast Studio', url: 'articles/fast-studio', desc: 'دليل الطلب' },
      { title: 'قائمة ٥ أيام', url: 'articles/website-speed-5-days', desc: 'تجهيز المحتوى' },
      { title: 'ويب وتطبيق مخصص', url: 'custom-web-app', desc: 'مشروع مخصص' },
      { title: 'الأعمال', url: 'portfolio', desc: 'مشاريع بيزدوار' }
    ]
  });
  deepMerge(ar.productsPage || {}, {
    crumb: 'منتجات بيزدوار',
    statusWaitlist: 'قائمة انتظار',
    hero: {
      tag: 'منتجات وعلامات صناعية',
      title: 'منتجات بيزدوار وتوريد VEGA وProsense',
      desc: 'WhatsApp CRM ومواقع — مع حساسات VEGA وكواشف Prosense وLiqui Moly وTeltonika. استشارة بالعربية.',
      ctaLive: 'منتجات حيّة',
      ctaCatalog: 'الكتالوج الكامل',
      ctaSupply: 'علامات صناعية',
      ctaContact: 'استعلام منتج'
    },
    pillars: {
      eyebrow: 'فئات المنتجات',
      title: 'برمجيات وجلد',
      desc: 'ما زلنا نبيع البرمجيات والجلد. BizTab وBizClean وBizPad والخطوط القديمة في سجل الشركة فقط.'
    },
    intro: {
      title: 'ماذا نبني',
      body: 'البرمجيات الحيّة هي <strong>FXGuard</strong> وBizSwap، مع جلد النعام. BizTab وBizClean وBizPad لم تعد تُنتج وتبقى في سجل الشركة.',
      statProducts: '3',
      statProductsLabel: 'منتجات معروضة',
      statCats: '2',
      statCatsLabel: 'فئات رئيسية'
    },
    featured: {
      desc: 'للبيع: WhatsApp CRM من ٤٩ دولاراً شهرياً، وBizSwap وجلد النعام. محاسبة FXGuard في قائمة الانتظار. عتاد تبريز في سجل الشركة.'
    },
    catalog: {
      desc: 'فقط الخطوط التي ما زلنا نبيعها ولها صفحة خاصة.'
    },
    explore: {
      ownedDesc: 'البرمجيات وعتاد تبريز وجلد النعام لها صفحات خاصة. محاسبة FXGuard في الانتظار.'
    },
    categories: {
      software: { label: 'برمجيات وSaaS', desc: 'WhatsApp CRM ومحاسبة FXGuard، مع BizSwap' },
      'iot-health': { label: 'إنترنت الأشياء والنظافة', desc: 'مقياس حرارة ومعقّم وأجهزة بلا لمس' },
      packaging: { label: 'تغليف ولحام', desc: 'آلات تفريغ وخطوط تغليف' },
      medical: { label: 'طب ومعدات وقاية', desc: 'وسادة BizPad الحرارية وخطوط الكمامات' }
    },
    items: {
      fxguard: {
        title: 'صندوق واتساب مشترك',
        desc: 'صندوق مشترك وعميل وتذكرة ومهمة — من ٤٩ دولاراً شهرياً. الفروع وحزمة FX من Cloud Business، ٢٤٩ دولاراً.',
        homeDesc: 'صندوق واتساب للفريق — من ٤٩ دولاراً'
      },
      bizpad: {
        title: 'وسادة تدفئة',
        desc: 'وسادة للمنزل والسيارة وسرير الحيوان. توقف إنتاج هذا الطراز.',
        homeDesc: 'لم يعد يُنتج'
      },
      biztab: {
        title: 'مقياس حرارة جداري بلا لمس',
        desc: 'مقياس جداري بلا لمس صُنع في تبريز. توقف إنتاج هذا الطراز.',
        homeDesc: 'لم يعد يُنتج'
      },
      bizswap: {
        title: 'بيع مسبق ومبادلة توكن',
        desc: 'محفظة ومبادلة وبيع مسبق على السلسلة — BEP-20 وRWA.',
        homeDesc: 'مبادلة وبيع مسبق للتوكن على السلسلة'
      },
      'fxguard-accounting': {
        title: 'FXGuard Accounting',
        desc: 'محاسبة لفرق المال والصرافة — ما زالت في قائمة الانتظار. العرض العام منفصل عن CRM.'
      },
      bizclean: {
        name: 'BizClean',
        title: 'نظافة وتعقيم',
        desc: 'معقّم يد أوتوماتيكي صُنع في فترة الجائحة. توقف إنتاج هذا الطراز.'
      },
      biztouch: {
        name: 'BizTouch',
        title: 'حلول بلا لمس',
        desc: 'أجهزة بلا لمس للمداخل والنظافة والأماكن العامة.'
      },
      bizroll: {
        name: 'BizRoll',
        title: 'لفّ وتغليف',
        desc: 'آلات لفّ وتغليف للإنتاج الصناعي.'
      },
      'sealer-home': {
        name: 'لحّام تفريغ منزلي',
        title: 'لحام منزلي',
        desc: 'آلة تفريغ للمنزل والورش الصغيرة.'
      },
      'sealer-pneumatic': {
        name: 'لحّام تفريغ هوائي',
        title: 'لحام هوائي',
        desc: 'آلة تفريغ هوائية لخطوط نصف صناعية.'
      },
      'sealer-robotic': {
        name: 'لحّام تفريغ روبوتي',
        title: 'لحام روبوتي',
        desc: 'خط لحام روبوتي للتغليف الكمي.'
      },
      'mask-production': {
        name: 'خط كمامات ثلاثية الطبقات',
        title: 'آلة كمامات',
        desc: 'تجهيز كمامات ثلاثية الطبقات — طُوّر خلال كورونا لتلبية طلب معدات الوقاية.'
      },
      'heat-pad-production': {
        name: 'خط وسائد التدفئة',
        title: 'آلة الوسادة الحرارية',
        desc: 'تجهيز إنتاج وسادة التدفئة للاستخدام الطبي والتدفئة.'
      }
    }
  });
  deepMerge(ar, homeSectionsAr);
  if (!ar.pages) ar.pages = {};
  deepMerge(ar.pages, pageSeoAr);
  if (!ar.caseStudy) ar.caseStudy = {};
  ar.caseStudy.asilFeed = {
    hero: { tag: 'نموذج تصميم ويب', title: 'ASIL — موقع وخادم وبريد الشركة', desc: 'علامة أعلاف خيول ومواشٍ في دبي — موقع ثنائي اللغة وخادم وبريد مؤسسي من Bizdavar Group' },
    about: {
      title: 'عن المشروع',
      body: '<strong>ASIL</strong> من عملاء Bizdavar Group — علامة تغذية الخيول والمواشي التابعة لـ Bio Balance International Foodstuff Trading LLC في دبي. صممنا الموقع ثنائي اللغة وأعددنا الخادم وبريد الشركة على النطاق asilfeed.com. هذه الصفحة <strong>نموذج تصميم ويب وبنية تحتية</strong>.',
      servicesTitle: 'ما نفّذته Bizdavar',
      services: ['تصميم وتطوير موقع مؤسسي ثنائي اللغة (الإنجليزية والعربية)', 'كتالوج المنتجات ومساعد اختيار العلف وصفحات التواصل', 'تشغيل الخادم واستضافة النطاق asilfeed.com', 'صناديق بريد الشركة على النطاق', 'تخطيط الجوال وهيكل المحتوى'],
      clientTitle: 'مجال عمل العميل',
      clientBody: 'تقدّم ASIL أعلاف الخيول والفيتامينات والمكمّلات وأعلاف الإبل والأغنام والماعز لظروف الخليج. تفاصيل المنتجات منشورة على الموقع الرسمي للعميل.',
      challengeTitle: 'تحدّي المشروع',
      challenge: 'احتاجت العلامة في دبي إلى موقع ثنائي اللغة وخادم مستقر وبريد شركة على نطاقها حتى ترى الإسطبلات وعملاء المنطقة المنتجات وطرق التواصل في مكان واحد.',
      resultsTitle: 'النتائج',
      result1: 'موقع asilfeed.com يعمل ويعرض الأعلاف والمكمّلات والمواشي',
      result2: 'الخادم يعمل والموقع مستضاف على بنية الشركة',
      result3: 'بريد الشركة فعّال، بما فيه info@asilfeed.com',
      ctaSite: 'عرض موقع ASIL',
      ctaOrder: 'طلب موقع مشابه',
      ctaPortfolio: 'أعمال أخرى',
      siteTitle: 'خريطة الموقع'
    },
    shots: { hero: 'الصفحة الرئيسية — تغذية طبيعية للخيول في الحر', why: 'أربعة أسباب لاختيار ASIL: مناخ الخليج، مكوّنات طبيعية، دعم خبراء، توريد من دبي', range: 'ثلاث فئات: أعلاف الخيول، فيتامينات ومكمّلات، أعلاف المواشي', feeds: 'كتالوج أعلاف الخيول', supplements: 'كتالوج الفيتامينات والمكمّلات', pack: 'تغليف كيس العلف، إلى جانب الكتالوج', product: 'صفحة منتج ASIL Endurance', guide: 'دليل التغذية والفوائد والاستخدام المناسب', related: 'منتجات ذات صلة في صفحة المنتج', finder: 'Feed Finder ومقالات استشارة التغذية', about: 'عن Bio Balance International', footer: 'تذييل التواصل — هاتفا دبي وواتساب وinfo@asilfeed.com' },
    geoText: 'نموذج موقع وخادم وبريد مؤسسي لعلامات الأعلاف في الإمارات والخليج — Bizdavar Group.'
  };
  if (!ar.blogPage) ar.blogPage = {};
  deepMerge(ar.blogPage, {
    hero: {
      tag: 'مدونة متخصصة',
      title: 'تصميم المواقع والنمو الرقمي والتوريد الصناعي',
      desc: 'أدلة من مشاريع حقيقية: مواقع إنجليزية بفاتورة USD أو EUR، حملات Google وMeta وLinkedIn، وSEO، وتوريد VEGA وProsense وTeltonika الأصلية لإيران — مع أدوات مجانية لتطبيق النصائح فوراً.',
      ctaArticles: 'عرض المقالات',
      ctaTopics: 'المواضيع',
      ctaTools: 'أدوات مجانية',
      ctaConsult: 'استشارة مجانية'
    },
    intro: {
      title: 'معرفة من مشاريع حقيقية',
      body: 'لمدونة Bizdavar ثلاثة مسارات: <a href="/pages/products#supply">التوريد الصناعي</a> (<a href="/pages/vega">VEGA</a> و<a href="/pages/prosense">Prosense</a> و<a href="/pages/teltonika">Teltonika</a> و<a href="/pages/liqui-moly">Liqui Moly</a>)، و<a href="/pages/fast">المواقع والتطبيقات</a>، و<a href="/pages/services">التسويق الرقمي</a>. كل دليل يقود إلى كتالوج أو خدمة أو طلب عرض سعر عبر واتساب، و<a href="/pages/tools">الأدوات المجانية</a> تساعدك على التطبيق في اليوم نفسه.',
      imageAlt: 'مكتب عليه حساس مستوى صناعي ولوحة تسويق — مدونة Bizdavar',
      statPosts: '٢٩',
      statPostsLabel: 'مقال ودليل',
      statLangs: '٥',
      statLangsLabel: 'لغات النشر',
      statTools: '٧',
      statToolsLabel: 'أدوات مجانية',
      statTopics: '٥',
      statTopicsLabel: 'عناقيد موضوعية'
    },
    tools: {
      eyebrow: 'أدوات مجانية',
      title: 'من القراءة إلى التنفيذ — بأدوات مجانية',
      desc: 'بدون تسجيل ومباشرة في المتصفح: اختبر سرعة موقعك، وأنشئ رابط واتساب وUTM، أو احسب حجم الخزان.',
      all: 'كل الأدوات المجانية',
      items: [
        { title: 'اختبار سرعة الموقع', desc: 'درجة PageSpeed ومؤشرات Core Web Vitals — مكمّل لمقالات تصميم المواقع وSEO.' },
        { title: 'منشئ رابط واتساب', desc: 'رابط wa.me برسالة جاهزة ورمز QR — لصفحة الاتصال وSEO المحلي وإنستغرام.' },
        { title: 'منشئ روابط UTM', desc: 'اعرف أي حملة جلبت البيع فعلاً — مع مقالات التسويق الرقمي.' },
        { title: 'حاسبة حجم الخزان', desc: 'خزان أسطواني رأسي وأفقي ومستطيل — قبل اختيار حساس مستوى VEGA.' },
        { title: 'محوّل الضغط والتدفق', desc: 'bar وpsi وm³/h وgpm — لقراءة النشرات الفنية وطلبات العروض الصناعية.' },
        { title: 'اختبار سرعة الإنترنت', desc: 'التنزيل والرفع والبينغ والتذبذب خلال ٣٠ ثانية.' }
      ]
    },
    featured: {
      eyebrow: 'اختيار المحرر',
      title: 'أحدث الأدلة',
      desc: 'أحدث المقالات مع روابط مباشرة إلى الخدمة أو طلب السعر.'
    },
    linkHub: {
      eyebrow: 'مسارات سريعة',
      title: 'من المدونة إلى الصفحات الرئيسية',
      desc: 'روابط داخلية للخدمات والكتالوجات والتواصل — دون البحث في القائمة.',
      items: [
        { title: 'أدوات مجانية', url: '/pages/tools', desc: '٧ أدوات بلا تسجيل' },
        { title: 'اختبار سرعة الموقع', url: '/pages/website-speed-test', desc: 'PageSpeed وCore Web Vitals' },
        { title: 'مواقع أمريكا/أوروبا', url: '/pages/articles/website-design-us-eu', desc: 'من ٩٩$ / فاتورة يورو' },
        { title: 'إعلانات أمريكا/أوروبا', url: '/pages/articles/digital-marketing-us-eu', desc: 'Google وMeta وLinkedIn' },
        { title: 'Fast Studio', url: '/pages/fast', desc: 'موقع خلال ٥ أيام' },
        { title: 'الخدمات', url: '/pages/services', desc: 'ويب وإعلانات وتطبيقات' },
        { title: 'شراء VEGAPULS', url: '/pages/articles/buy-vegapuls-iran', desc: 'حساس مستوى لإيران' },
        { title: 'كتالوج VEGA', url: '/pages/vega', desc: 'حساسات مستوى وضغط' },
        { title: 'شراء Prosense', url: '/pages/articles/buy-prosense-iran', desc: 'كواشف غاز' },
        { title: 'Teltonika', url: '/pages/teltonika', desc: 'FMB920 من ٢٩$' },
        { title: 'التجارة الصناعية', url: '/pages/articles/industrial-trade-iran', desc: 'كل العلامات' },
        { title: 'اتصال', url: '/pages/contact', desc: 'استفسار عبر واتساب' }
      ]
    },
    topics: {
      eyebrow: 'العناقيد',
      title: 'من SEO إلى حساسات VEGA',
      desc: 'اختر حسب الحاجة — كل عنقود يربط بصفحة الخدمة أو المنتج.',
      digital: { label: 'تسويق رقمي', desc: 'SEO وCRO وSMM' },
      web: { label: 'تصميم مواقع', desc: 'موقع متعدد اللغات وFast Studio' },
      industrial: { label: 'توريد صناعي', desc: 'VEGA وأجهزة القياس' },
      products: { label: 'منتجات Bizdavar', desc: 'BizPad وBizTab وBizClean' },
      company: { label: 'عن الشركة', desc: 'التاريخ ومجالات النشاط' }
    },
    catalog: {
      eyebrow: 'كتالوج المقالات',
      title: 'كل الأدلة في نظرة',
      desc: 'صفِّ حسب الموضوع أو افتح المقال — الروابط موجودة في HTML لمحركات البحث.',
      filterAll: 'الكل',
      empty: 'لا مقالات في هذا الموضوع.',
      filterAria: 'فلتر مواضيع المدونة',
      countText: '{count} مادة',
      relatedService: 'خدمة مرتبطة'
    },
    clusters: {
      eyebrow: 'الخطوة التالية',
      title: 'من المقال إلى عرض السعر',
      desc: 'إن لم يكفِ الدليل، نفّذ نفس الموضوع كمشروع مع Bizdavar.',
      digitalTitle: 'تسويق وSEO',
      digitalDesc: 'حملات وSEO وSMM لإيران وتركيا.',
      webTitle: 'تصميم مواقع',
      webDesc: 'موقع شركات ومتجر خلال ٥ أيام — RTL وSEO أساسي.',
      industrialTitle: 'شراء VEGA',
      industrialDesc: 'رمز الطلب وفاتورة مبدئية ولوجستيات.',
      prosenseTitle: 'كواشف Prosense',
      prosenseDesc: 'غاز ولهب وSIL — فاتورة مبدئية B2B.',
      portfolioTitle: 'الأعمال',
      portfolioDesc: 'Marvi Society وFXGuard ومشاريع رقمية.',
      appsTitle: 'تطبيقات iOS',
      appsDesc: 'تصميم وSwift ونشر على App Store.'
    },
    faq: {
      eyebrow: 'أسئلة شائعة',
      title: 'قبل القراءة',
      desc: 'إجابات قصيرة لعمليات البحث الشائعة عن مدونة Bizdavar.',
      items: [
        { q: 'عن ماذا تتحدث مدونة Bizdavar؟', a: 'أدلة تسويق رقمي وSEO ومواقع متعددة اللغات وFast Web Studio وتوريد حساسات VEGA ومنتجات مثل BizPad وBizTab.' },
        { q: 'بكم لغة تُنشر المقالات؟', a: 'مركز المدونة والمقالات الأساسية مفهرسة بالفارسية والتركية والإنجليزية والروسية والعربية مع عناوين hreflang منفصلة.' },
        { q: 'كيف أجد مقالاً مرتبطاً بخدمة؟', a: 'استخدم فلتر الموضوع أو انتقل من عناقيد التسويق وتصميم الويب والتوريد إلى صفحات الخدمات.' },
        { q: 'ماذا أفعل بعد دليل VEGA؟', a: 'أرسل الموديل أو بيانات الخزان عبر واتساب أو النموذج — الفاتورة المبدئية ورمز الطلب يصدران من Bizdavar.' },
        { q: 'هل منتجات Bizdavar موجودة هنا؟', a: 'نعم. BizTab وBizClean V5 ووسادة BizPad الحرارية لها صفحات من هذا الكتالوج.' },
        { q: 'ما الأدوات المجانية التي تقدمها Bizdavar؟', a: 'اختبار سرعة الموقع والإنترنت، وما هو عنوان IP الخاص بي، ومنشئ روابط واتساب وUTM، وحاسبة حجم الخزان، ومحوّل وحدات الضغط والتدفق — مجاناً وبلا تسجيل وبخمس لغات.' },
        { q: 'لديّ فكرة لمقال — أين أرسلها؟', a: 'أرسل سؤالك أو موضوعك عبر واتساب أو نموذج الاتصال — تُكتب الأدلة الجديدة من أسئلة المشترين والعملاء الحقيقية.' }
      ]
    },
    cta: {
      title: 'تحتاج استشارة متخصصة؟',
      desc: 'اكتب موضوعك في <a href="/pages/contact">نموذج الاتصال</a> — أو راسلنا على واتساب.',
      btn: 'طلب استشارة',
      btnWa: 'واتساب'
    },
    geoText: 'مقالات متخصصة لأعمال إيران وتركيا — تسويق رقمي وSEO وتصميم مواقع متعدد اللغات وتوريد VEGA.',
    related: [
      { title: 'مواقع أمريكا/أوروبا', desc: 'من ٩٩$ / فاتورة يورو', titleKey: 'blogPage.related.0.title', descKey: 'blogPage.related.0.desc' },
      { title: 'إعلانات أمريكا/أوروبا', desc: 'Google وMeta وLinkedIn', titleKey: 'blogPage.related.1.title', descKey: 'blogPage.related.1.desc' },
      { title: 'كتالوج VEGA', desc: 'حساسات مستوى وضغط', titleKey: 'blogPage.related.2.title', descKey: 'blogPage.related.2.desc' },
      { title: 'اتصال', desc: 'استشارة مجانية', titleKey: 'blogPage.related.3.title', descKey: 'blogPage.related.3.desc' }
    ]
  });
  ar.blogPosts = [
    { title: 'تصميم مواقع إنجليزية لأمريكا وأوروبا — فاتورة بالدولار أو اليورو', excerpt: 'باقات من ٩٩$ / ~€90 وStripe وZoom وفاتورة USD أو EUR.', category: 'تصميم ويب' },
    { title: 'تسويق رقمي لأسواق أمريكا وأوروبا — ميزانية بالدولار واليورو', excerpt: 'إعلانات Google وMeta وLinkedIn بفاتورة USD/EUR وتقرير GA4.', category: 'التسويق الرقمي' },
    { title: 'شراء VEGAPULS 6X في إيران — السعر ورمز الطلب والاستعلام', excerpt: 'كيف تشتري حساس مستوى راداري أصلي لخزان إيران — فاتورة مبدئية وواتساب.', category: 'معدات صناعية' },
    { title: 'استعلام سعر VEGA في إيران — ماذا ترسلون', excerpt: 'قائمة المشتري: الخزان والوسط وEx/SIL وصورة اللوحة.', category: 'معدات صناعية' },
    { title: 'شراء كاشف غاز Prosense في إيران — PQ وSIL', excerpt: 'كواشف أصلية للنفط وHVAC — استعلام واتساب.', category: 'معدات صناعية' },
    { title: 'التجارة الصناعية في إيران — VEGA وProsense', excerpt: 'نقطة اتصال واحدة لأجهزة القياس وسلامة الغاز وGPS والزيوت.', category: 'معدات صناعية' },
    { title: 'شراء Teltonika FMB920 في إيران — من ٢٩$', excerpt: 'GPS أصلي لأساطيل إيران — FMB920 وFMC650 وDualCam.', category: 'معدات صناعية' },
    { title: 'شراء محرك Gamak في إيران — القدرة والشفة', excerpt: 'محرك أصلي للمضخات والخطوط — فاتورة مبدئية.', category: 'معدات صناعية' },
    { title: 'شراء موازين وPOS من Digi System في إيران', excerpt: 'موازين وصناديق أصلية لمتاجر إيران — فاتورة مبدئية.', category: 'معدات صناعية' },
    { title: 'شراء موازين Teraoka في إيران — دلّي وPOS', excerpt: 'موازين Teraoka Seiko أصلية للمتجر والمطبخ.', category: 'معدات صناعية' },
    { title: 'توريد حساسات VEGA إلى كل الدول — من الاستعلام إلى الموقع', excerpt: 'استشارة وفاتورة مبدئية ولوجستيات VEGA الأصلية لمشاريع في كل الدول.', category: 'معدات صناعية' },
    { title: 'موقع متعدد اللغات لأسواق إيران وتركيا', excerpt: 'hreflang وثقة محلية وتسليم سريع للأعمال ذات السوقين.', category: 'تصميم ويب' },
    { title: 'ما هو التسويق الرقمي؟ دليل كامل للأعمال', excerpt: 'سيو وإعلانات جوجل وSMM وقياس العملاء — مسار عملي لإيران وتركيا.', category: 'تسويق رقمي' },
    { title: 'كيف يزيد التسويق الرقمي المبيعات؟', excerpt: 'طرق عملية لتحويل الزائر إلى عميل.', category: 'تسويق رقمي' },
    { title: 'إدارة التواصل الاجتماعي — استراتيجية SMM للعلامات', excerpt: 'محتوى وتقويم نشر وإعلانات مستهدفة على Instagram وLinkedIn.', category: 'SMM' },
    { title: 'إطلاق موقع خلال ٥ أيام — دليل Fast Studio', excerpt: 'باقات Fast Web Studio للشركات الناشئة.', category: 'تصميم ويب' },
    { title: 'اختيار الحساس الصناعي المناسب — VEGA والقياس', excerpt: 'نقاط مهمة في توريد VEGA وأجهزة القياس.', category: 'معدات صناعية' },
    { title: 'ما هي Bizdavar Group؟ التاريخ والفريق والأنشطة', excerpt: 'الملف: المؤسس، ١١ دولة، أكثر من ١٠٠ مشروع ونظام العلامات.', category: 'عن الشركة' },
    { title: 'BizTab — أول مقياس حرارة جداري بلا تلامس في تبريز', excerpt: 'منتج Bizdavar — خطأ أقل من ٠٫٣°م واعتماد جامعة تبريز.', category: 'منتج خاص' },
    { title: 'معقم اليدين Bizdavar V5', excerpt: 'مستشعر فوق صوتي ورش تلقائي — هندسة Bizdavar.', category: 'منتج خاص' },
    { title: 'BizPad — وسادة التدفئة BizPad', excerpt: 'تصميم وإنتاج في حاضنة جامعة تبريز مع إيمن سهند بديده.', category: 'منتج خاص' },
    { title: 'تطوير جميع أنواع التطبيقات — iOS وأندرويد وويب', excerpt: 'من الفكرة وتصميم UI/UX إلى البرمجة والنشر في App Store وGoogle Play.', category: 'تطوير تطبيقات' },
    { title: 'توريد كاشف غاز Prosense', excerpt: 'اختيار الطراز وعرض B2B للنفط وHVAC.', category: 'معدات صناعية' },
    { title: 'توريد Liqui Moly — زيوت وإضافات أصلية', excerpt: 'زيت محرك للأساطيل والورش — B2B بيزدوار.', category: 'معدات صناعية' },
    { title: 'خدمات ميدانية — تبريز', excerpt: 'كاميرات وتوصيلات وإضاءة مخفية — واتساب.', category: 'خدمات ميدانية' },
    { title: 'SEO محلي — Google Maps لإيران', excerpt: 'Google Business Profile وNAP وصفحات محلية.', category: 'تسويق رقمي' },
    { title: 'تصميم موقع صرافة ومالية', excerpt: 'أسعار حية وKYC ومحفظة وOTC ولوحة إدارة — نموذج من Bizdavar.', category: 'تقنية مالية' }
  ];
  ar.liquiMolyPage = liquiPage.ar;
  ar.autoMotoPage = {
    sections: {
      trust: { eyebrow: 'لماذا بيزدوار', title: 'كتالوج كامل لمعدات الدراجات النارية', desc: 'السعر على البطاقة بالدولار الأمريكي للتسليم الدولي. إن لم يوجد سعر فالاستعلام فقط.' },
      buy: { eyebrow: 'مسار الشراء', title: 'من الاختيار إلى الإرسال — خمس خطوات', desc: 'مبلغ السلعة منفصل والشحن منفصل. كلاهما في الفاتورة المبدئية قبل الدفع.' },
      quote: { eyebrow: 'دليل الاستعلام', title: 'أرسلوا المقاس أو رمز المنتج', desc: 'للملابس يكفي المقاس والطول والوزن — الفاتورة المبدئية أسرع.' },
      highlights: { eyebrow: 'الأكثر طلباً', title: 'من الخوذة إلى بوت التورينغ', desc: 'السعر بالدولار الأمريكي للتسليم الدولي. بلا سعر يعني استعلام فقط.' },
      catalog: { eyebrow: 'الكتالوج الكامل', title: 'معدات الدراجات النارية', desc: '٣٦٢٦ منتج للدراجات النارية بصور حقيقية: خوذات وسترات وقفازات وبناطيل وبوت وإنتركم.' },
      iran: { eyebrow: 'الاستخدام', title: 'لمن؟', desc: 'متجر دراجات نارية وراكب مدينة وأوف رود وطلب شخصي.', note: 'لا يوجد مقاس؟ أرسلوا الطول والوزن عبر واتساب.' },
      supply: { eyebrow: 'توريد بيزدوار', title: 'خدمات متجر الدراجات النارية', desc: 'جهة اتصال واحدة للخوذات والسترات والبوت وبقية المعدات.' },
      faq: { eyebrow: 'أسئلة', title: 'السعر والشحن والمقاس', desc: 'لا جواب؟ راسلوا واتساب.' }
    },
    officialNote: 'السعر على البطاقة بالدولار الأمريكي للتسليم الدولي. بلا سعر يعني استعلام فقط. لزيوت ألمانيا راجعوا <a href="liqui-moly">Liqui Moly</a> · <a href="auto-moto">أوتو-موتو</a> · <a href="car-parts">متجر الفرامل</a> · <a href="contact">اتصلوا بنا</a>',
    cta: { title: 'هل تريدون استعلاماً عن خوذة أو سترة أو بوت؟', desc: 'أرسلوا المقاس أو رمز SKU. تصلكم فاتورة مبدئية؛ الشحن يُؤكد بعد الطلب.', btnForm: 'نموذج استعلام', btnServices: 'الكتالوج' },
    sticky: { label: 'استعلام معدات الدراجة النارية', hint: 'دولار أمريكي، توصيل دولي' },
    geoText: 'توريد معدات الدراجات النارية — السعر على البطاقة بالدولار الأمريكي للتسليم الدولي.',
    related: [{ title: 'أوتو-موتو', desc: 'متجران منفصلان: المعدات والفرامل' }, { title: 'متجر الفرامل', desc: 'فحمات وأقراص حسب الماركة والموديل' }, { title: 'Liqui Moly', desc: 'زيوت وإضافات' }, { title: 'اتصلوا بنا', desc: 'مقاس الملابس أو رمز المنتج' }]
  };
  ar.vegaPage = vegaPage.ar;
  ar.uwtPage = uwtPage.ar;
  ar.prosensePage = prosensePage.ar;
  deepMerge(ar.conversions || {}, conversionsAr);
  deepMerge(ar.contactPage || {}, contactPageAr);
  if (ar.contact) {
    ar.contact.whatsappMessage = 'مرحباً، أراسل من موقع bizdavar.com.';
    ar.contact.channelIr = 'واتساب إيران';
    ar.contact.channelTr = 'واتساب تركيا / المبيعات';
    ar.contact.channelField = 'خدمات فنية';
    ar.contact.address = 'إيران · تركيا · أرمينيا · دبي';
    ar.contact.workingHours = 'على مدار الساعة';
  }
  ar.contactPage = Object.assign({}, ar.contactPage || {}, {
    connectTitle: 'قنوات التواصل',
    websites: 'المواقع',
    title: 'اتصل بنا',
    mapImgAlt: 'تعاون دولي — Bizdavar Group',
    heroTitle: 'استشارة بالعربية — موقع أو CRM أو توريد',
    heroDesc: 'لشركات الخليج والمنطقة: موقع أو WhatsApp CRM أو حساسات VEGA/Prosense. النموذج أو Zoom/Meet أو واتساب. الفاتورة بالدولار أو اليورو.',
    formTitle: 'نموذج طلب التواصل',
    formDesc: 'الاسم وواتساب إلزاميان. البريد اختياري.',
    subtitle: 'املأ النموذج أو راسلنا على واتساب — الرد خلال ساعات العمل',
    firstName: 'الاسم',
    lastName: 'اسم العائلة',
    placeholderFirstName: 'اسمك',
    placeholderLastName: 'اسم العائلة',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف / واتساب',
    service: 'نوع الخدمة',
    servicePlaceholder: 'اختر...',
    message: 'رسالتك',
    messagePlaceholder: 'صف احتياجك باختصار...',
    privacy: 'أوافق على',
    privacyBefore: 'أوافق على',
    privacyLink: 'سياسة الخصوصية',
    privacyAfter: '.',
    privacyAgree: '.',
    submit: 'إرسال طلب العرض',
    formNote: 'تُستخدم بياناتك فقط للرد على طلبك.',
    formSending: 'جارٍ الإرسال…',
    formSuccess: 'تم إرسال رسالتك. سنتواصل معك قريباً.',
    formSuccessMailto: 'الرسالة جاهزة للإرسال. إذا لم تفتح نافذة البريد، اكتب إلى info@bizdavar.com.',
    formSuccessWhatsapp: 'الرسالة جاهزة لواتساب. إذا لم تفتح النافذة، استخدم أزرار واتساب في هذه الصفحة.',
    geoText: 'استشارة بالعربية من دبي وإسطنبول — Zoom/Meet أو واتساب. فاتورة بالدولار أو اليورو. توريد للخليج والمنطقة.',
    formError: 'فشل الإرسال. أعد المحاولة أو راسل info@bizdavar.com مباشرة.',
    waTr: 'واتساب تركيا',
    waIr: 'واتساب إيران',
    mapTitle: 'تعاون دولي',
    mapDesc: 'دعم عربي للخليج: مواقع وتسويق وتوريد صناعي من دبي وإسطنبول.',
    optDm: 'التسويق الرقمي',
    optWeb: 'موقع بالعربية أو الإنجليزية (دولار / يورو)',
    optFast: 'Fast Web Studio — من ٩٩$',
    optApps: 'تطبيقات وأنظمة',
    optServer: 'إدارة الخوادم والبنية',
    optSmm: 'إدارة الشبكات الاجتماعية',
    optField: 'خدمات فنية (كاميرات، تمديدات، إضاءة مخفية)',
    optIndustrial: 'توريد معدات صناعية',
    optAutoMoto: 'عتاد الدراجات',
    motoInquiry: 'استعلام عتاد الدراجة — {product}\n\nالمقاس:\nالطول والوزن:\nالكمية:\n',
    optConsult: 'استشارة أعمال',
    optFxguard: 'FXGuard — الصندوق من ٤٩ دولاراً',
    optAccounting: 'FXGuard Accounting — قائمة انتظار',
    optBizswap: 'BizSwap',
    optOstrich: 'جلد النعام',
    optOther: 'أخرى'
  });
  if (ar.geo) {
    ar.geo.summary = 'دعم عربي للخليج و١١ دولة — واتساب وZoom وتوريد دولي من دبي وإسطنبول.';
  }
  if (ar.seo) {
    ar.seo.defaultTitle = pageSeoAr.home.seoTitle;
    ar.seo.defaultDescription = pageSeoAr.home.seoDescription;
  }

  var articleMeta = window.BIZDAVAR_ARTICLE_META;
  if (articleMeta && ru.articles && ar.articles) {
    ['ru', 'ar'].forEach(function (lang) {
      var loc = lang === 'ru' ? ru : ar;
      var cta = articleMeta.cta[lang] || articleMeta.cta.en;
      articleMeta.slugs.forEach(function (slug) {
        if (!loc.articles[slug]) return;
        loc.articles[slug].cta = cta;
        var d = articleMeta.dates[slug];
        if (d) {
          var display = d[lang] || d.en;
          loc.articles[slug].dateDisplay = 'Bizdavar Group · <time datetime="' + d.iso + '">' + display + '</time>';
        }
      });
    });
  }

  ar.gamakPage = {
    sections: {
      trust: { eyebrow: 'لماذا Bizdavar؟', title: 'محركات Gamak لمصانع الخليج وبلاد الشام', desc: 'نرافقك من اختيار القدرة حتى التسليم في السعودية والعراق ولبنان وسوريا وبقية المنطقة.' },
      buy: { eyebrow: 'كيف تطلب', title: 'من عرض السعر إلى التسليم، في خمس خطوات واضحة', desc: 'تعرف الإطار والسعر ومدة الشحن قبل أن تدفع.' },
      highlights: { eyebrow: 'الأكثر طلباً', title: 'سلاسل Gamak المستخدمة في مشاريع المنطقة', desc: 'ثلاثي الطور، وأحادي الطور، ومقاوم للانفجار، وIE4، وجهد متوسط. اطلب عرض سعر لأي سلسلة.' },
      catalog: { eyebrow: 'الكتالوج', title: 'كتالوج محركات Gamak الكهربائية', desc: 'محركات ثلاثية وأحادية الطور بفئات IE2 وIE3 وIE4، بقاعدة أو شفة، ومع فرامل أو حماية من الانفجار أو تشغيل على انفرتر.' },
      iran: { eyebrow: 'أين تُستخدم', title: 'محركات Gamak للسعودية والعراق ولبنان وسوريا', desc: 'النفط والغاز، والمياه، والأغذية، والأسمنت، والزراعة، والتهوية. إذا كان مصنعك في بلد آخر، أرسل نوع الحمل والقدرة التي تحتاج إليها.' },
      industries: { eyebrow: 'القطاعات', title: 'نختار المحرك حسب الحمل، لا من الكتالوج وحده', desc: 'مضخات، ومراوح، وسيور ناقلة، وضواغط، وشفط دخان.' },
      supply: { eyebrow: 'توريد Bizdavar', title: 'ماذا يشمل عرض السعر', desc: 'اختيار المحرك، وفاتورة أولية، وشحن. واتساب أو اتصال: +90 501 067 6486.' },
      faq: { eyebrow: 'أسئلة شائعة', title: 'أسئلة يطرحها المشترون في المنطقة', desc: 'إذا لم تجد مقاس الإطار، أرسل صورة من لوحة المحرك.' }
    },
    officialNote: 'البيانات الفنية وفق <a href="https://www.gamak.com/" target="_blank" rel="noopener noreferrer">موقع Gamak الرسمي</a>. لطلب عرض سعر، <a href="contact">تواصل مع Bizdavar</a> · <a href="vega">VEGA</a> · <a href="prosense">Prosense</a>',
    cta: { title: 'هل أنت جاهز لعرض سعر Gamak؟', desc: 'أرسل القدرة والسرعة والشفة وبلد التسليم. راسلنا على واتساب، أو اتصل بالرقم +90 501 067 6486.', btnForm: 'نموذج الاستعلام', btnServices: 'كتالوج المنتجات' },
    sticky: { label: 'واتساب +90 501 067 6486' },
    geoText: 'محركات Gamak أصلية للسعودية والعراق ولبنان وسوريا والإمارات والأردن. استشارة بالعربية والإنجليزية، مع فاتورة أولية وشحن. واتساب واتصال: +90 501 067 6486.',
    related: [
      { title: 'منتجات VEGA', desc: 'حساسات مستوى وضغط' },
      { title: 'منتجات Prosense', desc: 'كواشف غاز ولهب' },
      { title: 'كتالوج المنتجات', desc: 'علامات التوريد' },
      { title: 'تواصل', desc: 'استشارة' }
    ]
  };

  deepMerge(ru, {
    companyHistory: {
      eyebrow: 'История производства',
      title: 'Линии, которые мы больше не продаём',
      desc: 'Это прошлые работы компании. Они не продаются и по ним не принимают заказ или запрос цены.',
      badge: 'Больше не продаётся',
      cardNote: 'История производства, не товар для продажи.'
    }
  });
  deepMerge(ar, {
    companyHistory: {
      eyebrow: 'سجل الإنتاج',
      title: 'خطوط لم نعد نبيعها',
      desc: 'هذه أعمال سابقة للشركة. ليست للبيع ولا للطلب ولا لعرض السعر.',
      badge: 'لم نعد نبيعها',
      cardNote: 'سجل إنتاج، وليس منتجاً للبيع.'
    }
  });

  deepMerge(ru, { galleryPage: {"hero":{"tag":"Галерея Bizdavar","title":"Производство, R&D и выставки","desc":"Линия сборки, лаборатория, продукты и стенды — от инкубатора Университета Тебриза до стенда Imen Sahand Padideh."},"filters":{"all":"Все","exhibition":"Выставки","rd":"R&D","production":"Производство","products":"Продукты"},"items":{"expo-imen-booth":{"caption":"Стенд Imen Sahand Padideh — нагревательные маты на столе","alt":"Выставочный стенд с чёрными нагревательными матами на столе"},"expo-team-bizdavar":{"caption":"Команда Bizdavar на выставочном стенде","alt":"Три человека у стенда Bizdavar и Imen Sahand Padideh"},"expo-team-imen":{"caption":"Представители Imen Sahand Padideh на выставке","alt":"Три человека у стенда Imen Sahand Padideh с флагом Ирана"},"expo-tabrizu":{"caption":"Центр инкубации и инноваций Университета Тебриза","alt":"Стенд инкубатора Университета Тебриза"},"bizpad-expo":{"caption":"Нагревательные маты Padideh на выставке","alt":"Стенд с нагревательными матами Padideh"},"motor-housings":{"caption":"Корпуса электродвигателей на сборке","alt":"Корпуса электродвигателей на полу цеха"},"motor-stator-pair":{"caption":"Медная обмотка внутри корпуса","alt":"Два статора с медной обмоткой"},"motor-stator-wind":{"caption":"Намотка статора электродвигателя","alt":"Статор с медными катушками во время намотки"},"motor-stators-bench":{"caption":"Статоры на сборочном столе","alt":"Статоры электродвигателя на верстаке"},"motor-stators-leads":{"caption":"Статоры с выводными проводами","alt":"Статоры с красными и жёлтыми выводами"},"motor-shaft":{"caption":"Обработанный вал двигателя","alt":"Вал электродвигателя на полу цеха"},"motor-rotor":{"caption":"Ротор и подшипник на корпусе","alt":"Ротор с подшипником на корпусе"},"motor-parts":{"caption":"Литые детали и клеммная коробка","alt":"Детали электродвигателя на деревянном поддоне"},"motor-machining":{"caption":"Механообработка корпуса двигателя","alt":"Сверление корпуса двигателя в тисках"},"motor-molds":{"caption":"Литейные формы корпуса двигателя","alt":"Формы для корпусов электродвигателей"},"motor-finished-row":{"caption":"Собранные электродвигатели","alt":"Ряд собранных промышленных двигателей"},"motor-vibrator-orange":{"caption":"Промышленный вибрационный двигатель","alt":"Оранжевый промышленный вибратор на верстаке"},"motor-vibrator-weights":{"caption":"Эксцентриковые грузы вибратора","alt":"Оранжевый вибратор с грузами на валу"},"bizpad-production":{"caption":"Сборка нагревательного мата","alt":"Производство нагревательного мата BizPad"},"bizpad-rd-high":{"caption":"Тепловые испытания в лаборатории","alt":"Испытание температуры мата в лаборатории"},"bizpad-rd-temp":{"caption":"Измерение температуры образца","alt":"Измерение температуры нагревательного мата"},"bizpad-prototype":{"caption":"Прототип нагревательного мата","alt":"Прототип нагревательного мата BizPad"},"bizpad-element":{"caption":"Нагревательный элемент внутри мата","alt":"Нагревательный элемент Padideh"},"bizpad-military-vest":{"caption":"Исследование обогреваемой одежды","alt":"Жилет с нагревательной подкладкой на этапе R&D"},"bizpad-military-lining":{"caption":"Нагревательный слой, вшитый в одежду","alt":"Нагревательная подкладка внутри одежды"},"bizpad-military-outdoor":{"caption":"Полевое испытание обогреваемой одежды","alt":"Полевой тест нагреваемой одежды"},"bizpad-dryer":{"caption":"Концепция сушилки для фруктов","alt":"3D-модель корзины сушилки для фруктов"},"bizpad-grey":{"caption":"BizPad — серый нагревательный мат","alt":"Серый нагревательный мат BizPad"},"bizpad-tan":{"caption":"BizPad — бежевый нагревательный мат","alt":"Бежевый нагревательный мат BizPad"},"bizpad-pets":{"caption":"Применение для лежанки питомца","alt":"Постер BizPad для лежанки животных"}},"relatedTitle":"Связанные страницы","relatedAbout":"Технопарк, выставки и достижения","relatedBizpad":"Нагревательный мат BizPad","relatedProducts":"Оборудование и производственные линии","relatedGamak":"Поставка промышленных электродвигателей из Турции","relatedContact":"Консультация и запрос цены","close":"Закрыть","filterAria":"Фильтр галереи","countText":"{count} фото","empty":"В этой категории пока нет фото.","related":"Открыть связанную страницу","ctaFromAbout":"Галерея выставки и производства","lightboxAlt":"Фотогалерея Bizdavar","geoText":"Реальные фото выставок, производства и исследований Bizdavar в Тебризе."} });
  deepMerge(ar, { galleryPage: {"hero":{"tag":"معرض بيزدوار","title":"صور الإنتاج والبحث والمعارض","desc":"خط الإنتاج والمختبر والمنتجات وأجنحة المعارض — من حاضنة جامعة تبريز إلى جناح إيمن سهند پديده."},"filters":{"all":"الكل","exhibition":"معارض","rd":"بحث وتطوير","production":"إنتاج","products":"منتجات"},"items":{"expo-imen-booth":{"caption":"جناح إيمن سهند پديده — حصائر حرارية على الطاولة","alt":"جناح معرض مع حصائر حرارية سوداء على الطاولة"},"expo-team-bizdavar":{"caption":"فريق بيزدوار في جناح المعرض","alt":"ثلاثة أشخاص في جناح بيزدوار وإيمن سهند پديده"},"expo-team-imen":{"caption":"ممثلو إيمن سهند پديده في المعرض","alt":"ثلاثة أشخاص في جناح إيمن سهند پديده مع علم إيران"},"expo-tabrizu":{"caption":"مركز الحضانة والابتكار بجامعة تبريز","alt":"جناح حاضنة جامعة تبريز"},"bizpad-expo":{"caption":"حصائر پديده الحرارية في المعرض","alt":"جناح يعرض الحصائر الحرارية پديده"},"motor-housings":{"caption":"أغلفة المحركات الكهربائية في مرحلة التجميع","alt":"هياكل محركات كهربائية على أرض الورشة"},"motor-stator-pair":{"caption":"ملفات نحاسية داخل غلاف المحرك","alt":"عضوا ساكن بلفات نحاسية"},"motor-stator-wind":{"caption":"لف ساكن المحرك الكهربائي","alt":"عضو ساكن أثناء لف اللفات النحاسية"},"motor-stators-bench":{"caption":"ساكنات على طاولة التجميع","alt":"أعضاء ساكنة على طاولة العمل"},"motor-stators-leads":{"caption":"ساكنات بأسلاك توصيل","alt":"أعضاء ساكنة بأسلاك حمراء وصفراء"},"motor-shaft":{"caption":"عمود محرك مشغّل","alt":"عمود محرك كهربائي على أرض الورشة"},"motor-rotor":{"caption":"الدوار والمحمل على غلاف المحرك","alt":"دوار بمحمل على هيكل المحرك"},"motor-parts":{"caption":"قطع مصبوبة وصندوق أطراف","alt":"قطع محرك كهربائي على منصة خشبية"},"motor-machining":{"caption":"تشغيل آلي لغلاف المحرك","alt":"ثقب هيكل محرك في ملزمة"},"motor-molds":{"caption":"قوالب صب أغلفة المحرك","alt":"قوالب هياكل المحركات الكهربائية"},"motor-finished-row":{"caption":"محركات كهربائية مجمّعة","alt":"صف من المحركات الصناعية المجمّعة"},"motor-vibrator-orange":{"caption":"محرك اهتزاز صناعي","alt":"محرك هزاز صناعي برتقالي على الطاولة"},"motor-vibrator-weights":{"caption":"أوزان لامركزية على محرك الاهتزاز","alt":"محرك هزاز برتقالي بأوزان على العمود"},"bizpad-production":{"caption":"تجميع الحصيرة الحرارية","alt":"إنتاج الحصيرة الحرارية BizPad"},"bizpad-rd-high":{"caption":"اختبار حراري في المختبر","alt":"اختبار حرارة الحصيرة في المختبر"},"bizpad-rd-temp":{"caption":"قياس درجة حرارة العينة","alt":"قياس حرارة الحصيرة الحرارية"},"bizpad-prototype":{"caption":"نموذج أولي للحصيرة الحرارية","alt":"نموذج أولي للحصيرة الحرارية BizPad"},"bizpad-element":{"caption":"عنصر التسخين داخل الحصيرة","alt":"عنصر التسخين پديده"},"bizpad-military-vest":{"caption":"بحث عن ملابس حرارية","alt":"سترة ببطانة حرارية في مرحلة البحث"},"bizpad-military-lining":{"caption":"طبقة حرارية مخيطة في الملبس","alt":"بطانة حرارية داخل الملبس"},"bizpad-military-outdoor":{"caption":"اختبار ميداني للملابس الحرارية","alt":"اختبار ميداني لملابس حرارية"},"bizpad-dryer":{"caption":"مفهوم مجفف الفاكهة","alt":"مجسم ثلاثي الأبعاد لسلة مجفف فاكهة"},"bizpad-grey":{"caption":"BizPad — حصيرة حرارية رمادية","alt":"حصيرة BizPad الحرارية الرمادية"},"bizpad-tan":{"caption":"BizPad — حصيرة حرارية بيج","alt":"حصيرة BizPad الحرارية البيج"},"bizpad-pets":{"caption":"استخدام سرير الحيوانات الأليفة","alt":"ملصق BizPad لسرير الحيوانات"}},"relatedTitle":"صفحات ذات صلة","relatedAbout":"الحديقة العلمية والمعارض والإنجازات","relatedBizpad":"حصيرة BizPad الحرارية","relatedProducts":"الأجهزة وخطوط الإنتاج","relatedGamak":"توريد محركات صناعية من تركيا","relatedContact":"استشارة وعرض سعر","close":"إغلاق","filterAria":"تصفية المعرض","countText":"{count} صورة","empty":"لا صور في هذا التصنيف بعد.","related":"افتح الصفحة المرتبطة","ctaFromAbout":"معرض صور المعارض والإنتاج","lightboxAlt":"معرض صور بيزدوار","geoText":"صور حقيقية لمعارض وإنتاج وأبحاث بيزدوار في تبريز."} });

  window.BIZDAVAR_LOCALES.ru = ru;
  window.BIZDAVAR_LOCALES.ar = ar;

  // Remap legacy blogPosts arrays → slug-keyed maps (index order in ru/ar lists).
  (function remapBlogPostsBySlug() {
    const order = [
      'website-design-us-eu',
      'digital-marketing-us-eu',
      'buy-vegapuls-iran',
      'vega-quote-iran',
      'buy-prosense-iran',
      'industrial-trade-iran',
      'buy-teltonika-iran',
      'buy-gamak-iran',
      'buy-digi-system-iran',
      'buy-teraoka-iran',
      'vega-supply-iran',
      'multilingual-web-iran-turkey',
      'what-is-digital-marketing',
      'digital-marketing',
      'social-media-management',
      'fast-studio',
      'industrial-sensors',
      'about-bizdavar-group',
      'biztab',
      'bizsanitizer-v5',
      'bizpad',
      'marvi-society-ios-app',
      'prosense-gas-detection',
      'liqui-moly-supply-iran',
      'field-tech-services',
      'local-seo-iran',
      'fxguard-exchange'
    ];
    const extra = {
      ru: {
        'website-speed-5-days': { title: 'Чек-лист запуска сайта за 5 дней', excerpt: 'Логотип, тексты, домен и решения по дням — для реальной сдачи в срок.', category: 'Веб-дизайн' },
        'custom-web-app-development': { title: 'Индивидуальный сайт и веб-приложение — как выбрать', excerpt: 'Когда хватит Fast, а когда нужно веб-приложение.', category: 'Веб-дизайн' }
      },
      ar: {
        'website-speed-5-days': { title: 'قائمة إطلاق موقع خلال ٥ أيام', excerpt: 'الشعار والنصوص والنطاق وقرارات كل يوم — لتسليم فعلي في الموعد.', category: 'تصميم ويب' },
        'custom-web-app-development': { title: 'موقع وتطبيق ويب مخصّص — كيف تختار', excerpt: 'متى تكفي باقة Fast ومتى تحتاج تطبيق ويب.', category: 'تصميم ويب' }
      }
    };
    ['ru', 'ar'].forEach((lang) => {
      const loc = window.BIZDAVAR_LOCALES[lang];
      if (!loc || !Array.isArray(loc.blogPosts)) return;
      const map = {};
      loc.blogPosts.forEach((row, i) => {
        const key = order[i];
        if (key && row) map[key] = row;
      });
      loc.blogPosts = Object.assign(map, extra[lang]);
    });
  })();
})();
