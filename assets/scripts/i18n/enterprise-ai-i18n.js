/**
 * Enterprise AI setup — fa/tr/en/ru/ar.
 * Loaded after locales-ru-ar.js.
 */
(function () {
  if (!window.BIZDAVAR_LOCALES) return;

  const copy = {
    fa: {
      nav: 'هوش مصنوعی سازمانی',
      navDesc: 'راه‌اندازی، آموزش و یکپارچه‌سازی روی حساب خود سازمان',
      crumb: 'هوش مصنوعی سازمانی',
      opt: 'هوش مصنوعی سازمانی — راه‌اندازی و آموزش روی حساب خود سازمان',
      seoTitle: 'راه‌اندازی هوش مصنوعی روی حساب خود سازمان | بیزدوار',
      seoDescription: 'راه‌اندازی، آموزش و یکپارچه‌سازی ChatGPT یا Claude روی حساب تأییدشدهٔ خود سازمان. بیزدوار حساب یا اشتراک تأمین نمی‌کند.',
      seoKeywords: 'راه‌اندازی هوش مصنوعی سازمانی, آموزش ChatGPT, یکپارچه‌سازی هوش مصنوعی, حساب سازمانی, بیزدوار',
      leadTitle: 'هوش مصنوعی سازمانی',
      leadDesc: 'راه‌اندازی، آموزش و یکپارچه‌سازی روی حساب تأییدشدهٔ خود سازمان. تأمین حساب یا اشتراک در این خدمت نیست.',
      leadCta: 'درخواست مشاوره',
      page: null
    },
    tr: {
      nav: 'Kurumsal yapay zekâ',
      navDesc: 'Kurulum, eğitim ve entegrasyon; hesabı müşteri açar',
      crumb: 'Kurumsal yapay zekâ',
      opt: 'Kurumsal yapay zekâ — kurulum ve eğitim, müşterinin kendi hesabında',
      seoTitle: 'Kendi hesabınızda kurumsal yapay zekâ kurulumu | Bizdavar',
      seoDescription: 'ChatGPT veya Claude için kurulum, eğitim ve entegrasyon yalnızca kuruluşun kendi doğrulanmış hesabında. Bizdavar hesap veya abonelik tedarik etmez.',
      seoKeywords: 'kurumsal yapay zekâ kurulumu, ChatGPT eğitimi, yapay zekâ entegrasyonu, Bizdavar',
      leadTitle: 'Kurumsal yapay zekâ',
      leadDesc: 'Kurulum, eğitim ve entegrasyon kuruluşun kendi doğrulanmış hesabında. Hesap veya abonelik tedariki bu hizmette yoktur.',
      leadCta: 'Danışmanlık iste',
      page: null
    },
    en: {
      nav: 'Enterprise AI',
      navDesc: 'Setup, training and integration on your own account',
      crumb: 'Enterprise AI',
      opt: 'Enterprise AI — setup and training on your own account',
      seoTitle: 'Enterprise AI setup on your own account | Bizdavar',
      seoDescription: 'Setup, training and integration for ChatGPT or Claude on an account the organization already has and that is verified. Bizdavar does not supply the account or the subscription.',
      seoKeywords: 'enterprise AI setup, ChatGPT training, AI integration, customer account, Bizdavar',
      leadTitle: 'Enterprise AI',
      leadDesc: 'Setup, training and integration on the organization’s own verified account. This service does not supply an account or a subscription.',
      leadCta: 'Request advice',
      page: null
    },
    ru: {
      nav: 'Корпоративный ИИ',
      navDesc: 'Запуск, обучение и интеграция на вашем аккаунте',
      crumb: 'Корпоративный ИИ',
      opt: 'Корпоративный ИИ — запуск и обучение на аккаунте организации',
      seoTitle: 'Запуск корпоративного ИИ на вашем аккаунте | Bizdavar',
      seoDescription: 'Запуск, обучение и интеграция ChatGPT или Claude только на уже подтверждённом аккаунте организации. Bizdavar не поставляет аккаунт и подписку.',
      seoKeywords: 'запуск корпоративного ИИ, обучение ChatGPT, интеграция ИИ, аккаунт организации, Bizdavar',
      leadTitle: 'Корпоративный ИИ',
      leadDesc: 'Запуск, обучение и интеграция на подтверждённом аккаунте самой организации. Поставка аккаунта или подписки в эту услугу не входит.',
      leadCta: 'Запросить консультацию',
      page: null
    },
    ar: {
      nav: 'الذكاء الاصطناعي المؤسسي',
      navDesc: 'إطلاق وتدريب ودمج على حساب المنظمة',
      crumb: 'الذكاء الاصطناعي المؤسسي',
      opt: 'الذكاء الاصطناعي المؤسسي — إطلاق وتدريب على حساب المنظمة',
      seoTitle: 'إطلاق الذكاء الاصطناعي على حساب منظمتكم | بيزدوار',
      seoDescription: 'الإطلاق والتدريب والدمج لـ ChatGPT أو Claude على حساب مؤكد تملكه المنظمة مسبقاً. بيزدوار لا يورّد حساباً ولا اشتراكاً.',
      seoKeywords: 'إطلاق ذكاء اصطناعي مؤسسي, تدريب ChatGPT, دمج الذكاء الاصطناعي, بيزدوار',
      leadTitle: 'الذكاء الاصطناعي المؤسسي',
      leadDesc: 'إطلاق وتدريب ودمج على الحساب المؤكد الخاص بالمنظمة. توريد الحساب أو الاشتراك ليس ضمن هذه الخدمة.',
      leadCta: 'اطلب استشارة',
      page: null
    }
  };

  const pages = {
    fa: {
      geoText: 'زبان این صفحه فارسی است. کار فقط روی حساب تأییدشدهٔ خود سازمان انجام می‌شود و بیزدوار حساب یا اشتراک تأمین نمی‌کند. دفتر جداگانه‌ای در روسیه اعلام نشده است.',
      hero: {
        eyebrow: 'حساب تأییدشدهٔ خود سازمان',
        title: 'هوش مصنوعی سازمانی، با راه‌اندازی و پشتیبانی متناسب با کسب‌وکار شما',
        lede: 'راه‌اندازی، آموزش و یکپارچه‌سازی روی حسابی که خود سازمان از قبل دارد و نزد ارائه‌دهنده تأیید شده است.',
        answer: 'بیزدوار حساب یا اشتراک تأمین نمی‌کند. اگر سازمان حساب تأییدشدهٔ ChatGPT یا Claude دارد، راه‌اندازی، آموزش کارکنان و یکپارچه‌سازی کاربردهای روزمره روی همان حساب انجام می‌شود.'
      },
      ctaConsult: 'درخواست مشاوره',
      ctaOwn: 'شروع از حساب خودتان',
      exec: { eyebrow: 'خدمات اجرایی', title: 'آنچه انجام می‌دهیم' },
      services: [
        { title: 'راه‌اندازی روی حساب موجود', text: 'دسترسی کارکنان را روی حساب تأییدشدهٔ خود سازمان برنامه می‌ریزیم. حساب جدید ساخته نمی‌شود.' },
        { title: 'آموزش کاربردهای روزمره', text: 'برنامه‌نویسی، فروش، تولید محتوا و کارهای اداری؛ روی همان حساب.' },
        { title: 'یکپارچه‌سازی در کار روزمره', text: 'کاربرد ابزار در کار فعلی تیم جا می‌افتد. اتصال سامانه، SSO و SCIM فقط پس از نیازسنجی قابل بررسی است.' },
        { title: 'پشتیبانی کاربران', text: 'به کاربران همان حساب پاسخ می‌دهیم و مدیریت مجاز فقط با رضایت سازمان است.' },
        { title: 'مشاورهٔ دسترسی و مصرف', text: 'مشاوره می‌دهیم چه کسی از همان حساب استفاده کند و مصرف چطور دیده شود. خرید اشتراک انجام نمی‌شود.' }
      ],
      supply: {
        eyebrow: 'مرز خدمت',
        title: 'تأمین حساب یا اشتراک انجام نمی‌شود',
        text: 'این خدمت فقط وقتی معنا دارد که سازمان از قبل حساب تأییدشده داشته باشد. صفحه فروشگاه، پرداخت آنلاین یا پیش‌فروش نیست.',
        status: 'بیزدوار برای این خدمت حساب، اشتراک یا دسترسی جدید تأمین نمی‌کند و وجه اشتراک نمی‌گیرد.'
      },
      review: {
        eyebrow: 'پس از نیازسنجی',
        title: 'قابل بررسی پس از نیازسنجی',
        text: 'این موارد را به‌عنوان خدمت قطعی یا سابقهٔ اجرا معرفی نمی‌کنیم. اگر لازم باشد، بعد از نیازسنجی بررسی می‌شوند.',
        items: ['SSO و SCIM', 'اتصال سامانه‌های سازمان', 'پیاده‌سازی تخصصی']
      },
      path: {
        eyebrow: 'مسیر همکاری',
        title: 'از نیاز تا راه‌اندازی',
        steps: [
          { title: 'نیازسنجی', text: 'ابزار، بازهٔ کاربران و کار روزمره را می‌شنویم.' },
          { title: 'بررسی حساب تأییدشده', text: 'فقط حسابی که خود سازمان از قبل دارد و تأیید شده است. حساب جدید تأمین نمی‌شود.' },
          { title: 'پیشنهاد مکتوب', text: 'راه‌اندازی، آموزش و یکپارچه‌سازی و دستمزد همین کارها را می‌نویسیم.' },
          { title: 'قرارداد و راه‌اندازی', text: 'بعد از قبول، کار را روی همان حساب و طبق همان نوشته شروع می‌کنیم.' }
        ]
      },
      clear: 'راه‌اندازی، آموزش و یکپارچه‌سازی فقط روی حساب تأییدشدهٔ خود سازمان انجام می‌شود. بیزدوار حساب یا اشتراک تأمین نمی‌کند. هزینهٔ اشتراک و مصرف با ارائه‌دهنده است و دستمزد خدمات اجرایی در پیشنهاد مکتوب مشخص می‌شود.',
      limit: 'این صفحه فروش حساب یا اشتراک نیست. ایران و روسیه اینجا محل تأمین ChatGPT یا Claude معرفی نمی‌شوند. رابطهٔ نمایندگی یا شراکت حقوقی با شرکت دیگری برای این خدمت در اسناد همین سایت ثبت نشده است.',
      faq: {
        title: 'پرسش‌های متداول',
        items: [
          { q: 'حساب و فضای کاری مال کیست؟', a: 'حساب باید از قبل مال سازمان شما و نزد ارائه‌دهنده تأیید شده باشد. بیزدوار حساب نمی‌سازد. این فرم نام شرکت مشتری نهایی، دامنه، شناسهٔ حساب AWS، رمز، کد ورود یا مدرک نمی‌خواهد.' },
          { q: 'هزینهٔ اشتراک و مصرف چطور مشخص می‌شود؟', a: 'اشتراک و مصرف بین سازمان و ارائه‌دهنده است. در این صفحه قیمت اشتراک نیست. دستمزد راه‌اندازی، آموزش و یکپارچه‌سازی جداست و در پیشنهاد مکتوب می‌آید.' },
          { q: 'پشتیبانی شامل چیست؟', a: 'پاسخ به کاربران همان حساب و مدیریت مجاز با رضایت شما. SSO، SCIM و اتصال سامانه فقط پس از نیازسنجی قابل بررسی است و سابقهٔ اجرای آن‌ها ادعا نمی‌شود.' },
          { q: 'پرداخت چطور انجام می‌شود؟', a: 'پرداخت خدمات اجرایی بیزدوار در پیشنهاد مکتوب مشخص می‌شود. پرداخت اشتراک در این صفحه نیست.' }
        ]
      },
      form: {
        title: 'درخواست اولیه',
        name: 'نام تماس',
        namePh: 'نام شما',
        channel: 'راه ارتباطی',
        channelPh: 'ایمیل یا تلفن',
        country: 'کشور',
        tool: 'ابزار موردنظر',
        range: 'بازهٔ تقریبی کاربران',
        note: 'توضیح نیاز (اختیاری)',
        notePh: 'کوتاه بنویسید دنبال چه چیزی هستید',
        pick: 'انتخاب کنید',
        countries: { ir: 'ایران', ru: 'روسیه', tr: 'ترکیه', other: 'سایر' },
        tools: { chatgpt: 'ChatGPT', claude: 'Claude', both: 'هر دو', unsure: 'هنوز نمی‌دانم' },
        ranges: { a: '۱ تا ۱۰', b: '۱۱ تا ۵۰', c: '۵۱ تا ۲۰۰', d: 'بیش از ۲۰۰', e: 'هنوز مشخص نیست' },
        privacy: 'اطلاعات فقط برای پاسخ به همین درخواست در سامانهٔ بیزدوار می‌ماند و بدون اجازهٔ شما به OpenAI، Anthropic یا واسطه فرستاده نمی‌شود.',
        privacyLink: 'سیاست حفظ حریم خصوصی',
        sending: 'در حال ارسال…',
        success: 'درخواست ثبت شد. برای همین موضوع با شما تماس می‌گیریم.',
        error: 'ارسال انجام نشد. دوباره تلاش کنید یا به info@bizdavar.com بنویسید.',
        invalid: 'نام، راه ارتباطی، کشور، ابزار و بازهٔ کاربران لازم است.',
        invalidContact: 'ایمیل باید کامل باشد، یا شمارهٔ تماس دست‌کم ۸ رقم داشته باشد.'
      }
    },
    ru: {
      geoText: 'Страница на русском. Работа только на уже подтверждённом аккаунте самой организации. Bizdavar не поставляет аккаунт и подписку. Отдельный офис в России здесь не заявлен.',
      hero: {
        eyebrow: 'Аккаунт вашей организации',
        title: 'Корпоративный ИИ с запуском и поддержкой под ваш бизнес',
        lede: 'Запуск, обучение и интеграция на аккаунте, который организация уже имеет и который подтверждён у провайдера.',
        answer: 'Bizdavar не поставляет аккаунт и подписку. Если у организации уже есть подтверждённый аккаунт ChatGPT или Claude, запуск, обучение сотрудников и интеграция повседневных задач идут на этом аккаунте.'
      },
      ctaConsult: 'Запросить консультацию',
      ctaOwn: 'Начать со своего аккаунта',
      exec: { eyebrow: 'Что мы делаем', title: 'Запуск и поддержка' },
      services: [
        { title: 'Запуск на существующем аккаунте', text: 'Планируем доступ сотрудников в подтверждённом аккаунте организации. Новый аккаунт не создаём.' },
        { title: 'Обучение повседневным задачам', text: 'Разработка, продажи, контент и административная работа — на том же аккаунте.' },
        { title: 'Интеграция в ежедневную работу', text: 'Встраиваем инструмент в текущие задачи команды. Подключение систем, SSO и SCIM можно только рассмотреть после оценки потребности.' },
        { title: 'Поддержка пользователей', text: 'Отвечаем пользователям этого аккаунта и администрируем его только с согласия организации.' },
        { title: 'Доступ и расход', text: 'Консультируем, кто пользуется тем же аккаунтом и как смотреть расход. Подписку не покупаем.' }
      ],
      supply: {
        eyebrow: 'Граница услуги',
        title: 'Аккаунт и подписку мы не поставляем',
        text: 'Услуга имеет смысл, только если подтверждённый аккаунт у организации уже есть. Здесь нет магазина, онлайн-оплаты и предзаказа.',
        status: 'Bizdavar не поставляет для этой услуги новый аккаунт, подписку или доступ и не принимает оплату подписки.'
      },
      review: {
        eyebrow: 'После оценки потребности',
        title: 'Можно рассмотреть после оценки потребности',
        text: 'Это не обещанная услуга и не заявленный опыт внедрения. Если понадобится, смотрим после оценки потребности.',
        items: ['SSO и SCIM', 'Подключение систем компании', 'Специализированное внедрение']
      },
      path: {
        eyebrow: 'Как работаем',
        title: 'От запроса до запуска',
        steps: [
          { title: 'Оценка потребности', text: 'Слушаем инструмент, число пользователей и ежедневную работу.' },
          { title: 'Проверка подтверждённого аккаунта', text: 'Только аккаунт, который организация уже имеет и который подтверждён. Новый аккаунт не поставляется.' },
          { title: 'Письменное предложение', text: 'Пишем запуск, обучение, интеграцию и оплату именно этих работ.' },
          { title: 'Договор и запуск', text: 'После согласия начинаем работу на том же аккаунте по этому документу.' }
        ]
      },
      clear: 'Запуск, обучение и интеграция выполняются только на подтверждённом аккаунте самой организации. Bizdavar не поставляет аккаунт и подписку. Подписку и расход организация оплачивает провайдеру, а стоимость работ Bizdavar указывается в письменном предложении.',
      limit: 'Эта страница не продаёт аккаунт и подписку. Россия и Иран здесь не названы местом поставки ChatGPT или Claude. Юридическое представительство или партнёрство с другой компанией для этой услуги в материалах сайта не зафиксировано.',
      faq: {
        title: 'Частые вопросы',
        items: [
          { q: 'Кому принадлежит аккаунт?', a: 'Он должен уже принадлежать вашей организации и быть подтверждён у провайдера. Bizdavar аккаунт не создаёт. Форма не просит название конечного клиента, домен, AWS Account ID, пароль, код входа или документы.' },
          { q: 'Как определяются подписка и расход?', a: 'Подписка и расход — между организацией и провайдером. Цены подписки на странице нет. Оплата запуска, обучения и интеграции отдельно и только в письменном предложении.' },
          { q: 'Что входит в поддержку?', a: 'Ответы пользователям того же аккаунта и администрирование с вашего согласия. SSO, SCIM и подключение систем можно только рассмотреть после оценки потребности; опыт внедрения не заявляется.' },
          { q: 'Как проходит оплата?', a: 'Оплата работ Bizdavar указывается в письменном предложении. Оплаты подписки на этой странице нет.' }
        ]
      },
      form: {
        title: 'Первый запрос',
        name: 'Имя для связи',
        namePh: 'Ваше имя',
        channel: 'Как с вами связаться',
        channelPh: 'Почта или телефон',
        country: 'Страна',
        tool: 'Инструмент',
        range: 'Примерное число пользователей',
        note: 'Потребность (необязательно)',
        notePh: 'Коротко, что нужно',
        pick: 'Выберите',
        countries: { ir: 'Иран', ru: 'Россия', tr: 'Турция', other: 'Другая' },
        tools: { chatgpt: 'ChatGPT', claude: 'Claude', both: 'Оба', unsure: 'Пока не знаю' },
        ranges: { a: '1–10', b: '11–50', c: '51–200', d: 'Больше 200', e: 'Пока неясно' },
        privacy: 'Данные остаются в системе Bizdavar только для ответа на этот запрос и без вашего согласия не отправляются в OpenAI, Anthropic или посреднику.',
        privacyLink: 'Политика конфиденциальности',
        sending: 'Отправка…',
        success: 'Запрос записан. Мы свяжемся с вами по этой теме.',
        error: 'Отправка не прошла. Повторите или напишите на info@bizdavar.com.',
        invalid: 'Нужны имя, контакт, страна, инструмент и число пользователей.',
        invalidContact: 'Нужна полная почта или телефон минимум из 8 цифр.'
      }
    }
  };

  function fill(lang, page) {
    const L = window.BIZDAVAR_LOCALES[lang];
    const meta = copy[lang];
    if (!L || !meta || !page) return;
    L.enterpriseAiPage = page;
    L.nav = L.nav || {};
    L.nav.enterpriseAi = meta.nav;
    L.nav.enterpriseAiDesc = meta.navDesc;
    L.footer = L.footer || {};
    L.footer.enterpriseAi = meta.nav;
    L.pages = L.pages || {};
    L.pages.enterpriseAi = {
      crumb: meta.crumb,
      seoTitle: meta.seoTitle,
      seoDescription: meta.seoDescription,
      seoKeywords: meta.seoKeywords
    };
    if (L.contactPage) L.contactPage.optEnterpriseAi = meta.opt;
    if (L.home && Array.isArray(L.home.leadPaths)) {
      const prefix = lang === 'fa' ? '' : '/' + lang;
      const url = prefix + '/pages/enterprise-ai';
      if (!L.home.leadPaths.some(function (item) { return item && String(item.url).indexOf('enterprise-ai') !== -1; })) {
        L.home.leadPaths.push({
          icon: 'robot',
          title: meta.leadTitle,
          desc: meta.leadDesc,
          cta: meta.leadCta,
          url: url
        });
      }
    }
  }

  fill('fa', pages.fa);
  fill('ru', pages.ru);

  const en = JSON.parse(JSON.stringify(pages.fa));
  en.geoText = 'This page is in English. The work happens only on a verified account the organization already has. Bizdavar does not supply an account or a subscription. A separate office in Russia is not stated here.';
  en.hero.eyebrow = 'Your organization’s own account';
  en.hero.title = 'Enterprise AI, with setup and support fitted to your business';
  en.hero.lede = 'Setup, training and integration on an account the organization already has and that the provider has verified.';
  en.hero.answer = 'Bizdavar does not supply an account or a subscription. If the organization already has a verified ChatGPT or Claude account, setup, staff training and everyday integration happen on that account.';
  en.ctaConsult = 'Request advice';
  en.ctaOwn = 'Start from your own account';
  en.exec = { eyebrow: 'Delivery work', title: 'What we do' };
  en.services = [
    { title: 'Setup on the existing account', text: 'We plan employee access on the organization’s verified account. A new account is not created.' },
    { title: 'Everyday training', text: 'Software, sales, content and office work — on that same account.' },
    { title: 'Integration into daily work', text: 'The tool is fitted into the work the team already does. System connections, SSO and SCIM can only be reviewed after a needs assessment.' },
    { title: 'User support', text: 'We answer users of that account and administer it only with the organization’s consent.' },
    { title: 'Access and usage advice', text: 'Advice on who uses the same account and how to watch spend. We do not buy the subscription.' }
  ];
  en.supply = {
    eyebrow: 'Scope',
    title: 'We do not supply the account or the subscription',
    text: 'This service applies only when the organization already has a verified account. This page is not a store, an online payment or a pre-order.',
    status: 'Bizdavar does not supply a new account, subscription or access for this service, and does not collect subscription fees.'
  };
  en.review = {
    eyebrow: 'After a needs review',
    title: 'Reviewable after a needs assessment',
    text: 'These are not offered as a confirmed service and we do not claim a delivery record. If needed, they are reviewed after the assessment.',
    items: ['SSO and SCIM', 'Connecting organization systems', 'Specialist implementation']
  };
  en.path = {
    eyebrow: 'How we work',
    title: 'From the need to setup',
    steps: [
      { title: 'Needs assessment', text: 'We listen to the tool, the user range and the daily work.' },
      { title: 'Check the verified account', text: 'Only an account the organization already has and that is verified. A new account is not supplied.' },
      { title: 'Written proposal', text: 'We write the setup, training, integration and the fee for that work.' },
      { title: 'Contract and setup', text: 'After acceptance, the work starts on that same account, as written.' }
    ]
  };
  en.clear = 'Setup, training and integration happen only on a verified account the organization already owns. Bizdavar does not supply an account or a subscription. Subscription and usage are paid to the provider. The fee for the delivery work is set in the written proposal.';
  en.limit = 'This page does not sell an account or a subscription. Iran and Russia are not presented here as a place where ChatGPT or Claude is supplied. A legal agency or partnership with another company for this service is not recorded in the site materials.';
  en.faq.title = 'Questions';
  en.faq.items = [
    { q: 'Who owns the account?', a: 'It must already belong to your organization and be verified with the provider. Bizdavar does not create the account. This form does not ask for the end-customer company name, domain, AWS account ID, password, sign-in code or documents.' },
    { q: 'How are subscription and usage costs set?', a: 'Subscription and usage are between the organization and the provider. There is no subscription price on this page. The fee for setup, training and integration is separate and is written in the proposal.' },
    { q: 'What does support include?', a: 'Answers for users of that account and administration with your consent. SSO, SCIM and system connections can only be reviewed after a needs assessment. A delivery record is not claimed.' },
    { q: 'How does payment work?', a: 'Payment for Bizdavar’s delivery work is set in the written proposal. Subscription payment is not on this page.' }
  ];
  en.form = {
    title: 'First request',
    name: 'Contact name',
    namePh: 'Your name',
    channel: 'How we reach you',
    channelPh: 'Email or phone',
    country: 'Country',
    tool: 'Tool',
    range: 'Approximate number of users',
    note: 'Need (optional)',
    notePh: 'A short note on what you need',
    pick: 'Choose',
    countries: { ir: 'Iran', ru: 'Russia', tr: 'Türkiye', other: 'Other' },
    tools: { chatgpt: 'ChatGPT', claude: 'Claude', both: 'Both', unsure: 'Not sure yet' },
    ranges: { a: '1–10', b: '11–50', c: '51–200', d: 'More than 200', e: 'Not sure yet' },
    privacy: 'The details stay in Bizdavar’s system only to answer this request and are not sent to OpenAI, Anthropic or an intermediary unless you agree.',
    privacyLink: 'Privacy policy',
    sending: 'Sending…',
    success: 'The request was recorded. We will contact you about it.',
    error: 'Sending did not complete. Try again or write to info@bizdavar.com.',
    invalid: 'Name, contact method, country, tool and user range are required.',
    invalidContact: 'Use a complete email, or a phone number with at least 8 digits.'
  };
  fill('en', en);

  const tr = JSON.parse(JSON.stringify(en));
  tr.geoText = 'Sayfa Türkçedir. Çalışma yalnızca kuruluşun hâlihazırda sahip olduğu doğrulanmış hesapta yapılır. Bizdavar hesap veya abonelik tedarik etmez. Rusya’da ayrı bir ofis burada ilan edilmez.';
  tr.hero.eyebrow = 'Kuruluşun kendi hesabı';
  tr.hero.title = 'Kurumsal yapay zekâ, işinize göre kurulum ve destek';
  tr.hero.lede = 'Kurulum, eğitim ve entegrasyon; kuruluşun önceden sahip olduğu ve sağlayıcıda doğrulanmış hesap üzerinde.';
  tr.hero.answer = 'Bizdavar hesap veya abonelik tedarik etmez. Kuruluşun doğrulanmış bir ChatGPT veya Claude hesabı varsa kurulum, çalışan eğitimi ve günlük entegrasyon o hesapta yapılır.';
  tr.ctaConsult = 'Danışmanlık iste';
  tr.ctaOwn = 'Kendi hesabınızdan başlayın';
  tr.exec = { eyebrow: 'Yürütülen iş', title: 'Ne yapıyoruz' };
  tr.services = [
    { title: 'Mevcut hesapta kurulum', text: 'Çalışan erişimini kuruluşun doğrulanmış hesabında planlarız. Yeni hesap açılmaz.' },
    { title: 'Günlük kullanım eğitimi', text: 'Yazılım, satış, içerik ve ofis işleri — aynı hesapta.' },
    { title: 'Günlük işe entegrasyon', text: 'Araç, ekibin süregelen işine yerleştirilir. Sistem bağlantısı, SSO ve SCIM ancak ihtiyaç değerlendirmesinden sonra incelenebilir.' },
    { title: 'Kullanıcı desteği', text: 'Aynı hesabın kullanıcılarına yanıt veririz. Yönetim yalnızca kuruluşun onayıyla yapılır.' },
    { title: 'Erişim ve tüketim danışmanlığı', text: 'Aynı hesabı kimin kullanacağı ve tüketimin nasıl izleneceği konusunda danışırız. Abonelik satın alınmaz.' }
  ];
  tr.supply = {
    eyebrow: 'Hizmet sınırı',
    title: 'Hesap veya abonelik tedarik edilmez',
    text: 'Bu hizmet, kuruluşun doğrulanmış hesabı hâlihazırda varsa geçerlidir. Burada mağaza, online ödeme veya ön satış yoktur.',
    status: 'Bizdavar bu hizmet için yeni hesap, abonelik veya erişim tedarik etmez ve abonelik bedeli tahsil etmez.'
  };
  tr.review = {
    eyebrow: 'İhtiyaç netleşince',
    title: 'İhtiyaç değerlendirmesinden sonra bakılır',
    text: 'Bunlar kesin hizmet veya uygulanmış iş olarak sunulmaz. Gerekirse değerlendirmeden sonra incelenir.',
    items: ['SSO ve SCIM', 'Kurum sistemlerine bağlama', 'Uzman kurulum']
  };
  tr.path = {
    eyebrow: 'İş birliği',
    title: 'İhtiyaçtan kuruluma',
    steps: [
      { title: 'İhtiyaç', text: 'Aracı, kullanıcı aralığını ve günlük işi dinleriz.' },
      { title: 'Doğrulanmış hesabın kontrolü', text: 'Yalnızca kuruluşun hâlihazırda sahip olduğu ve doğrulanmış hesap. Yeni hesap tedarik edilmez.' },
      { title: 'Yazılı teklif', text: 'Kurulum, eğitim, entegrasyon ve bu işlerin bedelini yazarız.' },
      { title: 'Sözleşme ve kurulum', text: 'Kabulden sonra çalışma aynı hesapta ve bu yazıya göre başlar.' }
    ]
  };
  tr.clear = 'Kurulum, eğitim ve entegrasyon yalnızca kuruluşun kendi doğrulanmış hesabında yapılır. Bizdavar hesap veya abonelik tedarik etmez. Abonelik ve kullanım bedeli sağlayıcıyadır. Uygulama hizmetinin bedeli yazılı teklifte belirlenir.';
  tr.limit = 'Bu sayfa hesap veya abonelik satmaz. İran ve Rusya burada ChatGPT veya Claude tedarik yeri olarak gösterilmez. Bu hizmet için başka bir şirketle hukuki temsil veya ortaklık site belgelerinde kayıtlı değildir.';
  tr.faq.title = 'Sorular';
  tr.faq.items = [
    { q: 'Hesap kime aittir?', a: 'Hesap kuruluşunuza ait olmalı ve sağlayıcıda doğrulanmış olmalıdır. Bizdavar hesap açmaz. Form; nihai müşteri unvanı, alan adı, AWS hesap numarası, parola, giriş kodu veya belge istemez.' },
    { q: 'Abonelik ve kullanım bedeli nasıl belirlenir?', a: 'Abonelik ve kullanım, kuruluş ile sağlayıcı arasındadır. Sayfada abonelik fiyatı yoktur. Kurulum, eğitim ve entegrasyon bedeli ayrıdır ve yazılı teklifte yer alır.' },
    { q: 'Destek neyi kapsar?', a: 'Aynı hesabın kullanıcılarına yanıt ve sizin onayınızla yönetim. SSO, SCIM ve sistem bağlantısı ancak ihtiyaç değerlendirmesinden sonra incelenebilir; uygulama geçmişi iddia edilmez.' },
    { q: 'Ödeme nasıl olur?', a: 'Bizdavar’ın uygulama hizmetinin ödemesi yazılı teklifte belli olur. Abonelik ödemesi bu sayfada yoktur.' }
  ];
  tr.form = {
    title: 'İlk talep',
    name: 'İletişim adı',
    namePh: 'Adınız',
    channel: 'İletişim yolu',
    channelPh: 'E-posta veya telefon',
    country: 'Ülke',
    tool: 'Araç',
    range: 'Yaklaşık kullanıcı sayısı',
    note: 'İhtiyaç (isteğe bağlı)',
    notePh: 'Kısaca ne aradığınızı yazın',
    pick: 'Seçin',
    countries: { ir: 'İran', ru: 'Rusya', tr: 'Türkiye', other: 'Diğer' },
    tools: { chatgpt: 'ChatGPT', claude: 'Claude', both: 'İkisi de', unsure: 'Henüz bilmiyorum' },
    ranges: { a: '1–10', b: '11–50', c: '51–200', d: '200’den fazla', e: 'Henüz belli değil' },
    privacy: 'Bilgiler yalnızca bu talebe yanıt için Bizdavar sisteminde kalır ve onayınız olmadan OpenAI, Anthropic veya bir aracıya gönderilmez.',
    privacyLink: 'Gizlilik politikası',
    sending: 'Gönderiliyor…',
    success: 'Talep kaydedildi. Bu konu için sizinle iletişime geçeceğiz.',
    error: 'Gönderim tamamlanmadı. Yeniden deneyin veya info@bizdavar.com adresine yazın.',
    invalid: 'Ad, iletişim yolu, ülke, araç ve kullanıcı aralığı gerekli.',
    invalidContact: 'Tam bir e-posta veya en az 8 haneli bir telefon yazın.'
  };
  fill('tr', tr);

  const ar = JSON.parse(JSON.stringify(en));
  ar.geoText = 'هذه الصفحة بالعربية. العمل فقط على حساب مؤكد تملكه المنظمة مسبقاً. بيزدوار لا يورّد حساباً ولا اشتراكاً. لا يُعلَن هنا عن مكتب مستقل في روسيا.';
  ar.hero.eyebrow = 'حساب منظمتكم';
  ar.hero.title = 'ذكاء اصطناعي مؤسسي، بإطلاق ودعم يناسب عملك';
  ar.hero.lede = 'إطلاق وتدريب ودمج على حساب تملكه المنظمة مسبقاً وأكّده المزوّد.';
  ar.hero.answer = 'بيزدوار لا يورّد حساباً ولا اشتراكاً. إذا كان لدى المنظمة حساب ChatGPT أو Claude مؤكد، فالإطلاق وتدريب الموظفين والدمج اليومي يتم على ذلك الحساب.';
  ar.ctaConsult = 'اطلب استشارة';
  ar.ctaOwn = 'ابدأ من حسابكم';
  ar.exec = { eyebrow: 'العمل التنفيذي', title: 'ماذا ننفّذ' };
  ar.services = [
    { title: 'إطلاق على الحساب الحالي', text: 'نخطط وصول الموظفين داخل الحساب المؤكد الخاص بالمنظمة. لا يُنشأ حساب جديد.' },
    { title: 'تدريب الاستخدام اليومي', text: 'البرمجة والمبيعات والمحتوى والأعمال الإدارية — على الحساب نفسه.' },
    { title: 'دمج في العمل اليومي', text: 'تُدخل الأداة في عمل الفريق الحالي. ربط الأنظمة وSSO وSCIM يُراجع فقط بعد تقييم الحاجة.' },
    { title: 'دعم المستخدمين', text: 'نجيب مستخدمي الحساب نفسه، والإدارة فقط بموافقة المنظمة.' },
    { title: 'استشارة الوصول والاستهلاك', text: 'نستشير في من يستخدم الحساب نفسه وكيف يُتابَع الاستهلاك. لا نشتري الاشتراك.' }
  ];
  ar.supply = {
    eyebrow: 'حد الخدمة',
    title: 'لا توريد لحساب أو اشتراك',
    text: 'هذه الخدمة عندما يكون لدى المنظمة حساب مؤكد مسبقاً. لا متجر ولا دفع إلكتروني ولا بيع مسبق هنا.',
    status: 'لا يورّد بيزدوار لهذه الخدمة حساباً جديداً أو اشتراكاً أو وصولاً، ولا يقبض ثمن الاشتراك.'
  };
  ar.review = {
    eyebrow: 'بعد تقييم الحاجة',
    title: 'قابل للمراجعة بعد تقييم الحاجة',
    text: 'هذه ليست خدمة مؤكدة ولا سجلاً تنفيذياً معلناً. تُراجع عند الحاجة بعد التقييم.',
    items: ['SSO وSCIM', 'ربط أنظمة المنظمة', 'تنفيذ تخصصي']
  };
  ar.path = {
    eyebrow: 'مسار التعاون',
    title: 'من الحاجة إلى الإطلاق',
    steps: [
      { title: 'تقييم الحاجة', text: 'نسمع الأداة ونطاق المستخدمين والعمل اليومي.' },
      { title: 'مراجعة الحساب المؤكد', text: 'فقط حساب تملكه المنظمة مسبقاً وهو مؤكد. لا يُورَّد حساب جديد.' },
      { title: 'عرض مكتوب', text: 'نكتب الإطلاق والتدريب والدمج وأجر هذه الأعمال.' },
      { title: 'عقد وإطلاق', text: 'بعد القبول يبدأ العمل على الحساب نفسه وفق هذا المكتوب.' }
    ]
  };
  ar.clear = 'الإطلاق والتدريب والدمج يتم فقط على حساب مؤكد تملكه المنظمة. بيزدوار لا يورّد حساباً ولا اشتراكاً. الاشتراك والاستهلاك عند المزوّد، وأجر الخدمة التنفيذية يُحدد في العرض المكتوب.';
  ar.limit = 'هذه الصفحة لا تبيع حساباً ولا اشتراكاً. لا تُقدَّم إيران وروسيا هنا كمكان لتوريد ChatGPT أو Claude. لا توجد في مواد الموقع وكالة قانونية أو شراكة مع شركة أخرى لهذه الخدمة.';
  ar.faq.title = 'أسئلة شائعة';
  ar.faq.items = [
    { q: 'لمن الحساب؟', a: 'يجب أن يكون مسبقاً ملك منظمتكم ومؤكداً لدى المزوّد. بيزدوار لا ينشئ الحساب. لا يطلب النموذج اسم العميل النهائي ولا النطاق ولا معرف حساب AWS ولا كلمة المرور ولا رمز الدخول ولا مستندات.' },
    { q: 'كيف تُحدد تكلفة الاشتراك والاستهلاك؟', a: 'الاشتراك والاستهلاك بين المنظمة والمزوّد. لا سعر اشتراك في هذه الصفحة. أجر الإطلاق والتدريب والدمج منفصل ويأتي في العرض المكتوب.' },
    { q: 'ماذا يشمل الدعم؟', a: 'الرد على مستخدمي الحساب نفسه والإدارة بموافقتكم. SSO وSCIM وربط الأنظمة تُراجع فقط بعد تقييم الحاجة، ولا يُدّعى سجل تنفيذ لها.' },
    { q: 'كيف يتم الدفع؟', a: 'دفع الخدمة التنفيذية لبيزدوار يُحدد في العرض المكتوب. دفع الاشتراك غير موجود في هذه الصفحة.' }
  ];
  ar.form = {
    title: 'الطلب الأول',
    name: 'اسم التواصل',
    namePh: 'اسمك',
    channel: 'وسيلة التواصل',
    channelPh: 'بريد أو هاتف',
    country: 'البلد',
    tool: 'الأداة',
    range: 'عدد المستخدمين التقريبي',
    note: 'الحاجة (اختياري)',
    notePh: 'اكتب باختصار ما تحتاج إليه',
    pick: 'اختر',
    countries: { ir: 'إيران', ru: 'روسيا', tr: 'تركيا', other: 'أخرى' },
    tools: { chatgpt: 'ChatGPT', claude: 'Claude', both: 'كلاهما', unsure: 'لم أقرر بعد' },
    ranges: { a: '١–١٠', b: '١١–٥٠', c: '٥١–٢٠٠', d: 'أكثر من ٢٠٠', e: 'غير محدد بعد' },
    privacy: 'تبقى البيانات في نظام بيزدوار للرد على هذا الطلب فقط، ولا تُرسل إلى OpenAI أو Anthropic أو وسيط دون موافقتك.',
    privacyLink: 'سياسة الخصوصية',
    sending: 'جارٍ الإرسال…',
    success: 'سُجّل الطلب. سنتواصل معك بخصوصه.',
    error: 'لم يكتمل الإرسال. أعد المحاولة أو اكتب إلى info@bizdavar.com.',
    invalid: 'الاسم ووسيلة التواصل والبلد والأداة ونطاق المستخدمين مطلوبة.',
    invalidContact: 'يلزم بريد كامل أو هاتف من ٨ أرقام على الأقل.'
  };
  fill('ar', ar);
})();
