/**
 * Enterprise AI setup — fa/tr/en/ru/ar.
 * Loaded after locales-ru-ar.js.
 */
(function () {
  if (!window.BIZDAVAR_LOCALES) return;

  const copy = {
    fa: {
      nav: 'هوش مصنوعی سازمانی',
      navDesc: 'انتخاب، راه‌اندازی، آموزش و پشتیبانی',
      crumb: 'هوش مصنوعی سازمانی',
      opt: 'هوش مصنوعی سازمانی — مشاوره یا استعلام تأمین',
      seoTitle: 'هوش مصنوعی سازمانی برای شرکت‌های ایران | بیزدوار',
      seoDescription: 'راه‌اندازی و پشتیبانی ChatGPT و Claude برای شرکت‌های ایران و روسیه: انتخاب ابزار، فضای کاری متعلق به سازمان، آموزش و پشتیبانی کاربران. اشتراک جداگانه است و فقط پس از پیشنهاد مکتوب مشخص می‌شود.',
      seoKeywords: 'هوش مصنوعی سازمانی, ChatGPT سازمانی ایران, Claude برای شرکت, راه‌اندازی هوش مصنوعی, پشتیبانی هوش مصنوعی, شرکت‌های ایران, بیزدوار',
      leadTitle: 'هوش مصنوعی سازمانی',
      leadDesc: 'انتخاب ChatGPT یا Claude، آموزش تیم و پشتیبانی — برای شرکت‌های ایران و روسیه. اشتراک جداگانه و پس از بررسی.',
      leadCta: 'درخواست مشاوره',
      page: null
    },
    tr: {
      nav: 'Kurumsal yapay zekâ',
      navDesc: 'Seçim, kurulum, eğitim ve destek',
      crumb: 'Kurumsal yapay zekâ',
      opt: 'Kurumsal yapay zekâ — danışmanlık veya tedarik sorusu',
      seoTitle: 'İran ve Rusya şirketleri için kurumsal yapay zekâ | Bizdavar',
      seoDescription: 'İran ve Rusya’daki şirketler için ChatGPT ve Claude seçimi, müşteriye ait çalışma alanı, eğitim ve kullanıcı desteği. Abonelik bedeli ayrıdır ve yazılı tekliften önce sabitlenmez.',
      seoKeywords: 'kurumsal yapay zekâ, ChatGPT İran, Claude Rusya, yapay zekâ kurulumu, Bizdavar',
      leadTitle: 'Kurumsal yapay zekâ',
      leadDesc: 'ChatGPT veya Claude seçimi, ekip eğitimi ve destek — İran ve Rusya’daki şirketler için. Abonelik ayrıca ve incelemeden sonra.',
      leadCta: 'Danışmanlık iste',
      page: null
    },
    en: {
      nav: 'Enterprise AI',
      navDesc: 'Choice, setup, training and support',
      crumb: 'Enterprise AI',
      opt: 'Enterprise AI — advice or a supply inquiry',
      seoTitle: 'Enterprise AI for companies in Iran and Russia | Bizdavar',
      seoDescription: 'ChatGPT and Claude setup and support for companies in Iran and Russia: tool choice, a workspace the organization owns, training and user support. Subscription cost is separate and is set only in a written proposal.',
      seoKeywords: 'enterprise AI Iran, ChatGPT for companies Russia, Claude enterprise, AI rollout, Bizdavar',
      leadTitle: 'Enterprise AI',
      leadDesc: 'Choose ChatGPT or Claude, train the team and get support — for companies in Iran and Russia. Subscription is separate and comes after review.',
      leadCta: 'Request advice',
      page: null
    },
    ru: {
      nav: 'Корпоративный ИИ',
      navDesc: 'Выбор, запуск, обучение и поддержка',
      crumb: 'Корпоративный ИИ',
      opt: 'Корпоративный ИИ — консультация или запрос поставки',
      seoTitle: 'Корпоративный ИИ для компаний в России | Bizdavar',
      seoDescription: 'Запуск и поддержка ChatGPT и Claude для компаний в России и Иране: подбор инструмента, рабочее пространство организации, обучение и поддержка пользователей. Подписка отдельно и только после письменного предложения.',
      seoKeywords: 'корпоративный ИИ, ChatGPT для компании Россия, Claude для бизнеса, внедрение ИИ, поддержка ChatGPT, Bizdavar',
      leadTitle: 'Корпоративный ИИ',
      leadDesc: 'Подбор ChatGPT или Claude, обучение команды и поддержка — для компаний в России и Иране. Подписка отдельно и после проверки.',
      leadCta: 'Запросить консультацию',
      page: null
    },
    ar: {
      nav: 'الذكاء الاصطناعي المؤسسي',
      navDesc: 'اختيار وإطلاق وتدريب ودعم',
      crumb: 'الذكاء الاصطناعي المؤسسي',
      opt: 'الذكاء الاصطناعي المؤسسي — استشارة أو سؤال عن التوريد',
      seoTitle: 'ذكاء اصطناعي مؤسسي لشركات إيران وروسيا | بيزدوار',
      seoDescription: 'إطلاق ودعم ChatGPT وClaude لشركات إيران وروسيا: اختيار الأداة، ومساحة عمل تملكها المنظمة، وتدريب ودعم المستخدمين. الاشتراك منفصل ويُحدد فقط في عرض مكتوب.',
      seoKeywords: 'ذكاء اصطناعي مؤسسي, ChatGPT للشركات, Claude Enterprise, بيزدوار',
      leadTitle: 'الذكاء الاصطناعي المؤسسي',
      leadDesc: 'اختيار ChatGPT أو Claude وتدريب الفريق والدعم — لشركات إيران وروسيا. الاشتراك منفصل وبعد المراجعة.',
      leadCta: 'اطلب استشارة',
      page: null
    }
  };

  const pages = {
    fa: {
      geoText: 'این صفحه برای شرکت‌های ایران و روسیه نوشته شده است. هماهنگی با تیم بیزدوار انجام می‌شود و دفتر جداگانه‌ای در روسیه اعلام نشده است.',
      hero: {
        eyebrow: 'ایران و روسیه',
        title: 'هوش مصنوعی سازمانی، با راه‌اندازی و پشتیبانی متناسب با کسب‌وکار شما',
        lede: 'برای شرکت‌هایی که می‌خواهند ChatGPT یا Claude را در کار روزمره تیم جا بیندازند: انتخاب ابزار، برنامهٔ دسترسی، آموزش و پشتیبانی.',
        answer: 'بیزدوار انتخاب ابزار، برنامهٔ راه‌اندازی فضای کاری متعلق به خود سازمان، آموزش کارکنان و پشتیبانی کاربران را انجام می‌دهد. فروش اشتراک، قیمت قطعی، تحویل فوری حساب و نمایندگی رسمی OpenAI یا Anthropic در این صفحه اعلام نمی‌شود. امکان تأمین پس از بررسی در پیشنهاد مکتوب مشخص می‌شود.'
      },
      ctaConsult: 'درخواست مشاوره',
      ctaSupply: 'استعلام شرایط سازمانی',
      exec: { eyebrow: 'خدمات اجرایی', title: 'آنچه انجام می‌دهیم' },
      services: [
        { title: 'مشاورهٔ انتخاب ابزار و طرح', text: 'با توجه به کار سازمان، ابزار و طرح مناسب را با هم مشخص می‌کنیم.' },
        { title: 'برنامهٔ فضای کاری متعلق به مشتری', text: 'فضای کاری مال سازمان شماست. دسترسی کارکنان را روی همان فضا برنامه می‌ریزیم.' },
        { title: 'آموزش کاربردهای روزمره', text: 'برنامه‌نویسی، فروش، تولید محتوا و کارهای اداری؛ همان کارهایی که تیم هر روز انجام می‌دهد.' },
        { title: 'پشتیبانی کاربران', text: 'به کاربران پاسخ می‌دهیم و فضای کاری را فقط با رضایت شما مدیریت می‌کنیم.' },
        { title: 'کنترل دسترسی و بودجهٔ مصرف', text: 'مشاوره می‌دهیم چه کسی دسترسی داشته باشد و مصرف چطور دیده شود.' }
      ],
      supply: {
        eyebrow: 'تأمین اشتراک',
        title: 'درخواست بررسی تأمین، نه فروش',
        text: 'بررسی می‌کنیم آیا اشتراک سازمانی ChatGPT یا Claude برای شما قابل تأمین است. این صفحه فروشگاه، پرداخت آنلاین یا پیش‌فروش نیست.',
        status: 'وضعیت Claude Enterprise: استعلام شرایط و امکان تأمین. نتیجه، فروشنده و روش پرداخت در پیشنهاد مکتوب می‌آید.'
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
          { title: 'بررسی شرایط محصول و تأمین', text: 'شرایط محصول و اینکه تأمین ممکن است یا نه را بررسی می‌کنیم.' },
          { title: 'پیشنهاد مکتوب', text: 'کار اجرایی، هزینه و در صورت امکان فروشندهٔ اشتراک را می‌نویسیم.' },
          { title: 'قرارداد و راه‌اندازی', text: 'بعد از قبول، راه‌اندازی را طبق همان نوشته شروع می‌کنیم.' }
        ]
      },
      clear: 'هزینه اشتراک، مصرف و خدمات اجرایی جداگانه مشخص می‌شود. امکان تأمین، فروشنده اشتراک و روش پرداخت پس از بررسی و در پیشنهاد مکتوب اعلام خواهد شد.',
      limit: 'بیزدوار در این صفحه مجوز فروش اشتراک، فاکتور اشتراک یا نمایندگی رسمی OpenAI و Anthropic اعلام نمی‌کند. رابطهٔ نمایندگی یا شراکت حقوقی با شرکت دیگری برای این خدمت در اسناد همین سایت ثبت نشده است.',
      faq: {
        title: 'پرسش‌های متداول',
        items: [
          { q: 'حساب و فضای کاری مال کیست؟', a: 'فضای کاری متعلق به سازمان شماست. این فرم نام شرکت مشتری نهایی، دامنه، شناسهٔ حساب AWS، رمز، کد ورود یا مدرک نمی‌خواهد.' },
          { q: 'هزینهٔ اشتراک و مصرف چطور مشخص می‌شود؟', a: 'در این صفحه قیمت نیست. هزینهٔ اشتراک، مصرف و خدمات اجرایی جدا نوشته می‌شود و در پیشنهاد مکتوب می‌آید.' },
          { q: 'پشتیبانی شامل چیست؟', a: 'پاسخ به کاربران و مدیریت مجاز فضای کاری با رضایت شما. SSO، SCIM و اتصال سامانه فقط پس از نیازسنجی قابل بررسی است و سابقهٔ اجرای آن‌ها ادعا نمی‌شود.' },
          { q: 'پرداخت چطور انجام می‌شود؟', a: 'روش پرداخت و اینکه اشتراک را چه کسی می‌فروشد، بعد از بررسی در پیشنهاد مکتوب اعلام می‌شود. پرداخت آنلاین اشتراک در این صفحه فعال نیست.' }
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
        invalid: 'نام، راه ارتباطی، کشور، ابزار و بازهٔ کاربران لازم است.'
      }
    },
    ru: {
      geoText: 'Страница для компаний в России и Иране. Координация через команду Bizdavar; отдельный офис в России здесь не заявлен.',
      hero: {
        eyebrow: 'Россия и Иран',
        title: 'Корпоративный ИИ с запуском и поддержкой под ваш бизнес',
        lede: 'Для компаний, которые хотят встроить ChatGPT или Claude в ежедневную работу: выбор, доступ сотрудников, обучение и поддержка.',
        answer: 'Bizdavar помогает выбрать инструмент, спланировать рабочее пространство, которое принадлежит вашей организации, обучить сотрудников и поддерживать пользователей. Продажа подписки, фиксированная цена, мгновенная выдача аккаунта и статус официального представителя OpenAI или Anthropic на этой странице не заявляются. Возможность поставки определяется после проверки и фиксируется в письменном предложении.'
      },
      ctaConsult: 'Запросить консультацию',
      ctaSupply: 'Уточнить корпоративные условия',
      exec: { eyebrow: 'Что мы делаем', title: 'Запуск и поддержка' },
      services: [
        { title: 'Подбор инструмента и плана', text: 'Вместе определяем, какой инструмент и какой план подходят работе компании.' },
        { title: 'План рабочего пространства клиента', text: 'Пространство принадлежит вашей организации. Доступ сотрудников планируем в нём.' },
        { title: 'Обучение повседневным задачам', text: 'Разработка, продажи, контент и административная работа — то, что команда делает каждый день.' },
        { title: 'Поддержка пользователей', text: 'Отвечаем пользователям и администрируем пространство только с вашего согласия.' },
        { title: 'Доступ и бюджет потребления', text: 'Консультируем, кому давать доступ и как смотреть расход.' }
      ],
      supply: {
        eyebrow: 'Поставка подписки',
        title: 'Запрос на проверку поставки, не продажа',
        text: 'Проверяем, можно ли поставить корпоративную подписку ChatGPT или Claude. Здесь нет магазина, онлайн-оплаты и предзаказа.',
        status: 'Статус Claude Enterprise: запрос условий и возможности поставки. Итог, продавец и способ оплаты указываются в письменном предложении.'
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
          { title: 'Условия продукта и поставки', text: 'Проверяем условия продукта и возможна ли поставка.' },
          { title: 'Письменное предложение', text: 'Пишем работы, стоимость и, если поставка возможна, продавца подписки.' },
          { title: 'Договор и запуск', text: 'После согласия начинаем запуск по этому документу.' }
        ]
      },
      clear: 'Стоимость подписки, потребления и работ по запуску указывается отдельно. Возможность поставки, продавец подписки и способ оплаты сообщаются после проверки в письменном предложении.',
      limit: 'На этой странице Bizdavar не заявляет лицензию на продажу подписки, счёт за подписку или официальное представительство OpenAI и Anthropic. Юридическое представительство или партнёрство с другой компанией для этой услуги в материалах сайта не зафиксировано.',
      faq: {
        title: 'Частые вопросы',
        items: [
          { q: 'Кому принадлежит рабочее пространство?', a: 'Оно принадлежит вашей организации. Форма не просит название конечного клиента, домен, AWS Account ID, пароль, код входа или документы.' },
          { q: 'Как определяются подписка и расход?', a: 'Цены на странице нет. Подписка, потребление и работы Bizdavar указываются отдельно в письменном предложении.' },
          { q: 'Что входит в поддержку?', a: 'Ответы пользователям и администрирование пространства с вашего согласия. SSO, SCIM и подключение систем можно только рассмотреть после оценки потребности; опыт их внедрения не заявляется.' },
          { q: 'Как проходит оплата?', a: 'Кто продаёт подписку и как платить, сообщается после проверки в письменном предложении. Онлайн-оплата подписки здесь не включена.' }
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
        invalid: 'Нужны имя, контакт, страна, инструмент и число пользователей.'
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
  en.geoText = 'This page is written for companies in Iran and Russia. Coordination is with the Bizdavar team. A separate office in Russia is not stated here.';
  en.hero.eyebrow = 'Iran and Russia';
  en.hero.title = 'Enterprise AI, with setup and support fitted to your business';
  en.hero.lede = 'For companies that want ChatGPT or Claude in everyday work: tool choice, access planning, training and support.';
  en.hero.answer = 'Bizdavar helps you choose a tool, plan a workspace your organization owns, train people and support users. This page does not announce subscription sales, a fixed price, instant account delivery, or an official OpenAI or Anthropic sales agency. Whether supply is possible is stated in a written proposal after review.';
  en.ctaConsult = 'Request advice';
  en.ctaSupply = 'Ask about enterprise terms';
  en.exec = { eyebrow: 'Delivery work', title: 'What we do' };
  en.services = [
    { title: 'Tool and plan advice', text: 'We work out which tool and which plan fit the organization’s work.' },
    { title: 'A workspace the customer owns', text: 'The workspace belongs to your organization. We plan employee access on it.' },
    { title: 'Everyday training', text: 'Software, sales, content and office work — the jobs the team already does.' },
    { title: 'User support', text: 'We answer users and administer the workspace only with your consent.' },
    { title: 'Access and usage budget', text: 'Advice on who should have access and how to watch spend.' }
  ];
  en.supply = {
    eyebrow: 'Subscription supply',
    title: 'A supply inquiry, not a sale',
    text: 'We check whether a ChatGPT or Claude business subscription can be supplied. This page is not a store, an online payment or a pre-order.',
    status: 'Claude Enterprise status: an inquiry into terms and whether supply is possible. The result, the seller and the payment method are written in the proposal.'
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
      { title: 'Product and supply terms', text: 'We check the product terms and whether supply is possible.' },
      { title: 'Written proposal', text: 'We write the work, the fees and, if supply is possible, the subscription seller.' },
      { title: 'Contract and setup', text: 'After acceptance, setup follows that document.' }
    ]
  };
  en.clear = 'Subscription, usage and delivery fees are specified separately. Whether supply is possible, who sells the subscription and how payment works are stated after review in the written proposal.';
  en.limit = 'On this page Bizdavar does not claim a license to sell subscriptions, to invoice them, or to act as an official OpenAI or Anthropic agent. A legal agency or partnership with another company for this service is not recorded in the site materials.';
  en.faq.title = 'Questions';
  en.faq.items = [
    { q: 'Who owns the account and workspace?', a: 'The workspace belongs to your organization. This form does not ask for the end-customer company name, domain, AWS account ID, password, sign-in code or documents.' },
    { q: 'How are subscription and usage costs set?', a: 'There is no price on this page. Subscription, usage and delivery work are separate lines in the written proposal.' },
    { q: 'What does support include?', a: 'Answers for users and consented workspace administration. SSO, SCIM and system connections can only be reviewed after a needs assessment. A delivery record is not claimed.' },
    { q: 'How does payment work?', a: 'Who sells the subscription and how you pay are stated after review in the written proposal. Online subscription payment is not enabled here.' }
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
    invalid: 'Name, contact method, country, tool and user range are required.'
  };
  fill('en', en);

  const tr = JSON.parse(JSON.stringify(en));
  tr.geoText = 'Bu sayfa İran ve Rusya’daki şirketler için yazıldı. Koordinasyon Bizdavar ekibiyle yapılır. Rusya’da ayrı bir ofis burada ilan edilmez.';
  tr.hero.eyebrow = 'İran ve Rusya';
  tr.hero.title = 'Kurumsal yapay zekâ, işinize göre kurulum ve destek';
  tr.hero.lede = 'ChatGPT veya Claude’u günlük işe almak isteyen şirketler için: araç seçimi, erişim planı, eğitim ve destek.';
  tr.hero.answer = 'Bizdavar araç seçer, kuruluşun sahip olduğu çalışma alanını planlar, ekibi eğitir ve kullanıcılara destek olur. Bu sayfa abonelik satışı, sabit fiyat, anında hesap teslimi veya OpenAI/Anthropic resmi temsilciliği ilan etmez. Tedarik mümkünse yazılı teklifte belli olur.';
  tr.ctaConsult = 'Danışmanlık iste';
  tr.ctaSupply = 'Kurumsal koşulları sorun';
  tr.exec = { eyebrow: 'Yürütülen iş', title: 'Ne yapıyoruz' };
  tr.services = [
    { title: 'Araç ve plan danışmanlığı', text: 'Kuruluşun işine hangi araç ve planın uyduğunu birlikte netleştiririz.' },
    { title: 'Müşteriye ait çalışma alanı', text: 'Çalışma alanı kuruluşunuza aittir. Çalışan erişimini onun üzerinde planlarız.' },
    { title: 'Günlük kullanım eğitimi', text: 'Yazılım, satış, içerik ve ofis işleri — ekibin her gün yaptığı işler.' },
    { title: 'Kullanıcı desteği', text: 'Kullanıcılara yanıt verir, çalışma alanını yalnızca sizin onayınızla yönetiriz.' },
    { title: 'Erişim ve tüketim bütçesi', text: 'Kimin gireceği ve tüketimin nasıl izleneceği konusunda danışırız.' }
  ];
  tr.supply = {
    eyebrow: 'Abonelik tedariki',
    title: 'Tedarik sorusu, satış değil',
    text: 'ChatGPT veya Claude kurumsal aboneliğinin sağlanıp sağlanamayacağını inceleriz. Burada mağaza, online ödeme veya ön satış yoktur.',
    status: 'Claude Enterprise durumu: koşulların ve tedarik imkânının sorulması. Sonuç, satıcı ve ödeme yöntemi yazılı teklifte yazılır.'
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
      { title: 'Ürün ve tedarik koşulları', text: 'Ürün koşullarını ve tedarikin mümkün olup olmadığını kontrol ederiz.' },
      { title: 'Yazılı teklif', text: 'İşi, bedeli ve tedarik mümkünse abonelik satıcısını yazarız.' },
      { title: 'Sözleşme ve kurulum', text: 'Kabulden sonra kurulum bu yazıya göre başlar.' }
    ]
  };
  tr.clear = 'Abonelik, kullanım ve uygulama hizmetinin bedeli ayrı ayrı belirlenir. Tedarikin mümkün olup olmadığı, aboneliği satan taraf ve ödeme yöntemi incelemeden sonra yazılı teklifte bildirilir.';
  tr.limit = 'Bizdavar bu sayfada abonelik satma, abonelik faturası kesme veya OpenAI ile Anthropic resmi temsilciliği ilan etmez. Bu hizmet için başka bir şirketle hukuki temsil veya ortaklık site belgelerinde kayıtlı değildir.';
  tr.faq.title = 'Sorular';
  tr.faq.items = [
    { q: 'Hesap ve çalışma alanı kime aittir?', a: 'Çalışma alanı kuruluşunuza aittir. Form; nihai müşteri unvanı, alan adı, AWS hesap numarası, parola, giriş kodu veya belge istemez.' },
    { q: 'Abonelik ve kullanım bedeli nasıl belirlenir?', a: 'Sayfada fiyat yoktur. Abonelik, kullanım ve uygulama işi yazılı teklifte ayrı kalemlerdir.' },
    { q: 'Destek neyi kapsar?', a: 'Kullanıcı yanıtları ve sizin onayınızla çalışma alanı yönetimi. SSO, SCIM ve sistem bağlantısı ancak ihtiyaç değerlendirmesinden sonra incelenebilir; uygulama geçmişi iddia edilmez.' },
    { q: 'Ödeme nasıl olur?', a: 'Aboneliği kimin sattığı ve ödemenin nasıl yapılacağı incelemeden sonra yazılı teklifte belli olur. Online abonelik ödemesi burada açık değildir.' }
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
    invalid: 'Ad, iletişim yolu, ülke, araç ve kullanıcı aralığı gerekli.'
  };
  fill('tr', tr);

  const ar = JSON.parse(JSON.stringify(en));
  ar.geoText = 'هذه الصفحة لشركات إيران وروسيا. التنسيق مع فريق بيزدوار، ولا يُعلَن هنا عن مكتب مستقل في روسيا.';
  ar.hero.eyebrow = 'إيران وروسيا';
  ar.hero.title = 'ذكاء اصطناعي مؤسسي، بإطلاق ودعم يناسب عملك';
  ar.hero.lede = 'للشركات التي تريد ChatGPT أو Claude في العمل اليومي: اختيار الأداة، وتخطيط الوصول، والتدريب والدعم.';
  ar.hero.answer = 'يساعد بيزدوار في اختيار الأداة وتخطيط مساحة عمل تملكها منظمتكم وتدريب الفريق ودعم المستخدمين. لا تعلن هذه الصفحة بيع اشتراك أو سعراً ثابتاً أو تسليم حساب فوري أو وكالة رسمية لـ OpenAI أو Anthropic. إمكانية التوريد تُذكر في عرض مكتوب بعد المراجعة.';
  ar.ctaConsult = 'اطلب استشارة';
  ar.ctaSupply = 'استعلم عن الشروط المؤسسية';
  ar.exec = { eyebrow: 'العمل التنفيذي', title: 'ماذا ننفّذ' };
  ar.services = [
    { title: 'استشارة اختيار الأداة والخطة', text: 'نحدد معاً الأداة والخطة المناسبتين لعمل المنظمة.' },
    { title: 'مساحة عمل يملكها العميل', text: 'المساحة ملك منظمتكم. نخطط وصول الموظفين داخلها.' },
    { title: 'تدريب الاستخدام اليومي', text: 'البرمجة والمبيعات والمحتوى والأعمال الإدارية — ما يعمله الفريق كل يوم.' },
    { title: 'دعم المستخدمين', text: 'نجيب المستخدمين وندير المساحة فقط بموافقتكم.' },
    { title: 'الوصول وميزانية الاستهلاك', text: 'نستشير في من يحصل على الوصول وكيف يُتابَع الاستهلاك.' }
  ];
  ar.supply = {
    eyebrow: 'توريد الاشتراك',
    title: 'طلب فحص التوريد، وليس بيعاً',
    text: 'نفحص هل يمكن توريد اشتراك ChatGPT أو Claude المؤسسي. لا متجر ولا دفع إلكتروني ولا بيع مسبق هنا.',
    status: 'حالة Claude Enterprise: استعلام عن الشروط وإمكانية التوريد. النتيجة والبائع وطريقة الدفع تُكتب في العرض.'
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
      { title: 'شروط المنتج والتوريد', text: 'نراجع شروط المنتج وهل التوريد ممكن.' },
      { title: 'عرض مكتوب', text: 'نكتب العمل والتكلفة وبائع الاشتراك إن أمكن التوريد.' },
      { title: 'عقد وإطلاق', text: 'بعد القبول يبدأ الإطلاق وفق هذا المكتوب.' }
    ]
  };
  ar.clear = 'تُحدد تكلفة الاشتراك والاستهلاك والخدمة التنفيذية كل على حدة. إمكانية التوريد وبائع الاشتراك وطريقة الدفع تُعلَن بعد المراجعة في العرض المكتوب.';
  ar.limit = 'لا يعلن بيزدوار في هذه الصفحة ترخيص بيع اشتراك أو فاتورة اشتراك أو وكالة رسمية لـ OpenAI وAnthropic. لا توجد في مواد الموقع وكالة قانونية أو شراكة مع شركة أخرى لهذه الخدمة.';
  ar.faq.title = 'أسئلة شائعة';
  ar.faq.items = [
    { q: 'لمن الحساب ومساحة العمل؟', a: 'مساحة العمل ملك منظمتكم. لا يطلب النموذج اسم العميل النهائي ولا النطاق ولا معرف حساب AWS ولا كلمة المرور ولا رمز الدخول ولا مستندات.' },
    { q: 'كيف تُحدد تكلفة الاشتراك والاستهلاك؟', a: 'لا سعر في هذه الصفحة. الاشتراك والاستهلاك والعمل التنفيذي بنود منفصلة في العرض المكتوب.' },
    { q: 'ماذا يشمل الدعم؟', a: 'الرد على المستخدمين وإدارة المساحة بموافقتكم. SSO وSCIM وربط الأنظمة تُراجع فقط بعد تقييم الحاجة، ولا يُدّعى سجل تنفيذ لها.' },
    { q: 'كيف يتم الدفع؟', a: 'من يبيع الاشتراك وكيف يُدفع يُذكر بعد المراجعة في العرض المكتوب. الدفع الإلكتروني للاشتراك غير مفعّل هنا.' }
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
    invalid: 'الاسم ووسيلة التواصل والبلد والأداة ونطاق المستخدمين مطلوبة.'
  };
  fill('ar', ar);
})();
