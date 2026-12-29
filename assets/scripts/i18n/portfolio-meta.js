/**
 * Portfolio item category & note translations — merged by project name in i18n.js
 */
(function () {
  const en = {
    'ZedPay': { category: 'Fintech / web app development', note: 'Case study — dev team leadership, web app design, network security, email and core infrastructure' },
    'ZedGate IO': { category: 'Fintech infrastructure', note: 'Inactive project' },
    'ZedGP': { category: 'Financial services', note: 'Inactive project' },
    'ZedX DMCC': { category: 'Web design / infrastructure', note: 'Case study — website and infrastructure design' },
    'BZ Diamond': { category: 'Web design / e-commerce', note: 'Case study — WooCommerce and email management' },
    'StackPayback': { category: 'Web design / SaaS ROI calculators', note: 'Case study — B2B software payback calculator site; editable ROI models, buying criteria and a software library for the US, UK, Canada and Australia' },
    'Spareon': { category: 'Web design / Hong Kong company', note: 'Case study — corporate site for Spareon Co., Limited; Hong Kong incorporation details, registered office and contact' },
    'ASIL': { category: 'Web design / server and company email', note: 'Case study — website design, server setup and company email for the ASIL feed brand in Dubai' },
    'Supplify Trade': { category: 'Web design / international B2B trade', note: 'Case study — corporate trade & sourcing website for RAKEZ-licensed UAE company' },
    'Kaya One AG': { category: 'Web design / Swiss B2B trade', note: 'Case study — corporate trade & industrial solutions website for Swiss AG (Brunnen)' },
    'Zed Diamond': { category: 'Web design / jewelry store', note: 'Case study — e-commerce website and content production' },
    'BZ Broker': { category: 'Web design / brokerage', note: 'Case study — website design and content production' },
    'BZ Payment': { category: 'Payments' },
    'BlueNil Air': { category: 'Aviation', note: 'Past project — website unavailable due to expired hosting' },
    'Bridged3': { category: 'B2B marketplace / store', note: 'Incomplete case study — aimed to build a B2B wholesale marketplace (Alibaba-style model)' },
    'iBan2iBan': { category: 'Email infrastructure / SMTP', note: 'Case study — SMTP management system setup' },
    'Bear Event': { category: 'Events and ticketing' },
    'Netinode': { category: 'Domains, hosting and servers', note: 'Bizdavar infrastructure case study and service — domain registration, web hosting, WordPress hosting, business email, DNS and servers' },
    'Fast Web Studio': { category: 'Web design', note: 'Bizdavar product — 5-day website delivery' },
    'BizTab': { category: 'Owned product / IoT & health tech', note: 'First non-contact wall thermometer in Tabriz — developed by Bizdavar team, error under 0.3°C, approved by University of Tabriz' },
    'BizClean V5': { category: 'Owned product / hygiene tech', note: 'Automatic hand sanitizer V5 — COVID-era product, Tabriz University growth center exhibition (SNN), sold on Digikala' },
    'FXGuard': { category: 'WhatsApp CRM', note: 'FXGuard suite — shared inbox, tickets, branches, 2FA; Cloud from $49/mo, License or Managed · fxguard.io' },
    'BizSwap': { category: 'Web3 / presale and token swap', note: 'Case study — on-chain presale and swap module (BEP-20), wallet connect and DeFi UI; Bizdavar team' },
    'FXGuard Exchange': { category: 'Web design / exchange and fintech', note: 'Case study — Toman–Lira exchange platform with live rates, KYC and order tracking' },
    'FXGuard Accounting': { category: 'Accounting software / finance', note: 'Case study — professional accounting system for finance and exchange businesses' },
    'Marvispace': { category: 'Web design / leather e-commerce', note: 'Case study — custom programming and development of a leather goods store: catalog, cart and admin dashboard' },
    'Marvi Society': { category: 'Mobile app development / lifestyle and creators', note: 'Case study — zero-to-launch iOS app: invite-only club linking verified creators with Istanbul venues — discover, check-in, visit proof, TR/EN profiles; live on the App Store' },
    'GooPay AI': { category: 'AI / custom software', note: 'Case study — custom AI system design and development' },
    'Grafik Travel': { category: 'Web design / tourism and MICE', note: 'Case study — specialized website for tourism and corporate travel services' },
    'Biztejarat': { category: 'SMM management / Instagram', note: 'Past project — this business is currently inactive' },
    'Arian Pumps': { category: 'Web design / B2B', note: 'Case study — web design and digital services' },
    'Marvelous Holding': { category: 'Web design / holding and investment', note: 'Case study — holding, investment and subsidiary showcase website' },
    'SMM Turk': { category: 'Web design / SMM panel', note: 'Case study — SMM panel website with reseller program and crypto payments' },
    'JMS Elettropompe': { category: 'Web design / industrial pumps', note: 'Case study — B2B website for Italian motors and pumps' },
    'Karen Leather': { category: 'Web design / leather and fashion', note: 'Case study — leather and apparel brand; web, product marketing, content and industrial photography' },
    'Paparosi': { category: 'Web design / commercial brand', note: 'Case study — web design and brand identity' },
    'NIK Aesthetic': { category: 'Web design / aesthetic clinic', note: 'Case study — aesthetic clinic; website design, SEO and AI-search optimisation (GEO)' },
    'Adak Sepehr': { category: 'Supply and sales / industrial equipment', note: 'Case study — supply and sales cooperation' },
    'Alimila': { category: 'Branding and 360° marketing', note: 'Case study — logo, social media, content, web design, marketing, sales strategy and packaging' },
    'Bamauk Visa': { category: 'Web design / immigration and visa', note: 'Case study — UK, Netherlands and Austria immigration consulting; study, work, investment and family visas' },
    'Honar Shop': { category: 'Web design / content production', note: 'Case study — product photography, content and website design' },
    'Smith Tradeland': { category: 'Web design / content / security', note: 'Case study — website design, content and security' },
    'Imensa': { category: 'Investment / innovation', note: 'Case study — investment, innovative products, ideation and business development' },
    'HangerStyle': { category: 'International ordering / fashion', note: 'Case study — ordering from international websites' },
    'Havana': { category: 'Web design / restaurant · Heppenheim', note: 'Case study — Havana restaurant in Heppenheim, Germany: website, graphic design and Meta ads; home service and table booking' },
    'Sanat Moharek': { category: 'Web design / industrial marketing', note: 'Case study — web design, marketing, social media and ad consulting' },
    'هتل شایان تبریز': { category: 'Web design / hospitality and tourism', note: 'Case study — 4-star Tabriz hotel website; booking, rooms and guest services', name: 'Hotel Shayan Tabriz' },
    'Ajansin': { category: 'Web design / digital agency', note: 'Case study — Istanbul digital agency site with Next.js and React; web, UI/UX, e-commerce and SEO' },
    'Bizdavar Group': { category: 'Web design / digital agency', note: 'Multilingual corporate site (fa/tr/en) — digital services, industrial supply, products, portfolio and Fast Studio' },
    'Ersan Jahed Tabrizi': { category: 'Web design / personal portfolio', note: 'Case study — founder personal site; career timeline, skills, logo samples and CV download' },
    'Europe Imobilia': { category: 'Web design / real estate and investment', note: 'Case study — Europe Imobilia (Europe Gayrimenkul) Istanbul real estate site; sale, rent, residency and multilingual consulting (TR/EN/AR/FA/DE/RU)' },
    'Hatef Print': { category: 'Web design / printing and packaging', note: 'Case study — Hatef Print corporate site for printing and packaging; services, order flow and brand identity, plus equipment supply and office automation' },
    'Erst Investment': { category: 'Web design / investment', note: 'Case study — investment company website (hosting and DNS setup)' },
    'Mandella Chocolate': { category: 'Web design / café and restaurant', note: 'Case study — coffee and chocolate café in Palandöken Erzurum; QR menu, gallery and venue info' },
    'Netino Host': { category: 'Web design / hosting', note: 'Case study — Persian hosting platform for web, VPS, email and domains; WHMCS and Iran market' },
    'پتروشیمی تبریز': { category: 'Industrial supply / petrochemical', note: 'Case study — industrial equipment supply', name: 'Tabriz Petrochemical (TPCO)' }
  };

  const tr = {
    'ZedPay': { category: 'Fintech / web uygulama geliştirme', note: 'Örnek iş — geliştirme ekibi yönetimi, web uygulama tasarımı, ağ güvenliği, e-posta ve temel altyapı' },
    'ZedGate IO': { category: 'Fintech altyapısı', note: 'Pasif proje' },
    'ZedGP': { category: 'Finansal hizmetler', note: 'Pasif proje' },
    'ZedX DMCC': { category: 'Web tasarım / altyapı', note: 'Örnek iş — web sitesi ve altyapı tasarımı' },
    'BZ Diamond': { category: 'Web tasarım / e-ticaret', note: 'Örnek iş — WooCommerce ve e-posta yönetimi' },
    'StackPayback': { category: 'Web tasarım / SaaS ROI hesaplayıcıları', note: 'Örnek iş — B2B yazılım geri ödeme hesaplayıcı sitesi; düzenlenebilir ROI modeli, satın alma kriterleri ve ABD, İngiltere, Kanada ile Avustralya için yazılım kütüphanesi' },
    'Spareon': { category: 'Web tasarım / Hong Kong şirketi', note: 'Örnek iş — Spareon Co., Limited kurumsal sitesi; Hong Kong şirket kaydı, kayıtlı ofis ve iletişim' },
    'ASIL': { category: 'Web tasarım / sunucu ve kurumsal e-posta', note: 'Örnek iş — Dubai’deki ASIL yem markası için web sitesi, sunucu kurulumu ve kurumsal e-posta' },
    'Supplify Trade': { category: 'Web tasarım / uluslararası B2B ticaret', note: 'Örnek iş — RAKEZ lisanslı BAE ticaret ve sourcing şirketinin kurumsal web sitesi' },
    'Kaya One AG': { category: 'Web tasarım / İsviçre B2B ticaret', note: 'Örnek iş — İsviçre AG ticaret ve endüstriyel çözümler kurumsal web sitesi (Brunnen)' },
    'Zed Diamond': { category: 'Web tasarım / mücevher mağazası', note: 'Örnek iş — e-ticaret sitesi ve içerik üretimi' },
    'BZ Broker': { category: 'Web tasarım / broker', note: 'Örnek iş — web sitesi tasarımı ve içerik üretimi' },
    'BZ Payment': { category: 'Ödeme' },
    'BlueNil Air': { category: 'Havacılık', note: 'Geçmiş proje — sunucu yenilenmediği için site erişilebilir değil' },
    'Bridged3': { category: 'B2B marketplace / mağaza', note: 'Tamamlanmamış örnek iş — B2B toptan marketplace hedefi (Alibaba modeli)' },
    'iBan2iBan': { category: 'E-posta altyapısı / SMTP', note: 'Örnek iş — SMTP yönetim sistemi kurulumu' },
    'Bear Event': { category: 'Etkinlik ve bilet' },
    'Netinode': { category: 'Domain, hosting ve sunucu', note: 'Bizdavar altyapı örnek işi ve servisi — domain kaydı, web hosting, WordPress hosting, kurumsal e-posta, DNS ve sunucular' },
    'Fast Web Studio': { category: 'Web tasarım', note: 'Bizdavar ürünü — 5 günde web sitesi teslimi' },
    'BizTab': { category: 'Özel ürün / IoT ve sağlık teknolojisi', note: 'Tebriz\'de ilk temasız duvar termometresi — Bizdavar ekibi, 0,3°C altı hata, Tebriz Üniversitesi onayı' },
    'BizClean V5': { category: 'Özel ürün / hijyen teknolojisi', note: 'Otomatik el dezenfektan V5 — COVID dönemi, Tebriz Üniversitesi sergisi (SNN), Digikala\'da satışta' },
    'FXGuard': { category: 'SaaS ürün / WhatsApp CRM', note: 'SaaS ürün — ekip paneli, toplu mesaj ve 7/24 otomatik yanıt ile WhatsApp CRM; TR/AE/EU/IR' },
    'BizSwap': { category: 'Web3 / ön satış ve token swap', note: 'Örnek iş — on-chain ön satış ve swap modülü (BEP-20), cüzdan bağlantısı ve DeFi arayüzü; Bizdavar ekibi' },
    'FXGuard Exchange': { category: 'Web tasarım / borsa ve fintech', note: 'Örnek iş — canlı kur, KYC ve sipariş takipli Toman–Lira değişim platformu' },
    'FXGuard Accounting': { category: 'Muhasebe yazılımı / finans', note: 'Örnek iş — finans ve borsa işletmeleri için profesyonel muhasebe sistemi' },
    'Marvispace': { category: 'Web tasarım / deri e-ticaret', note: 'Örnek iş — deri ürün mağazasının özel yazılımı ve geliştirilmesi: katalog, sepet ve yönetim paneli' },
    'Marvi Society': { category: 'Mobil uygulama geliştirme / lifestyle ve creator', note: 'Örnek iş — sıfırdan iOS uygulama geliştirme ve yayın: onaylı creator ve mekanları birleştiren davetli kulüp — discover, check-in, ziyaret kanıtı, TR/EN profil; App Store\'da yayında' },
    'GooPay AI': { category: 'Yapay zeka / özel yazılım', note: 'Örnek iş — özel yapay zeka sistemi tasarım ve geliştirme' },
    'Grafik Travel': { category: 'Web tasarım / turizm ve MICE', note: 'Örnek iş — turizm ve kurumsal seyahat hizmetleri için özel web sitesi' },
    'Biztejarat': { category: 'SMM yönetimi / Instagram', note: 'Geçmiş proje — bu işletme şu an pasif' },
    'Arian Pumps': { category: 'Web tasarım / B2B', note: 'Örnek iş — web tasarım ve dijital hizmetler' },
    'Marvelous Holding': { category: 'Web tasarım / holding ve yatırım', note: 'Örnek iş — holding, yatırım ve iştirak tanıtım web sitesi' },
    'SMM Turk': { category: 'Web tasarım / SMM paneli', note: 'Örnek iş — bayi programı ve kripto ödemeli SMM paneli web sitesi' },
    'JMS Elettropompe': { category: 'Web tasarım / endüstriyel pompa', note: 'Örnek iş — İtalyan motor ve pompa B2B web sitesi' },
    'Karen Leather': { category: 'Web tasarım / deri ve moda', note: 'Örnek iş — deri ve giyim markası; web, ürün pazarlaması, içerik ve endüstriyel fotoğrafçılık' },
    'Paparosi': { category: 'Web tasarım / ticari marka', note: 'Örnek iş — web tasarım ve marka kimliği' },
    'NIK Aesthetic': { category: 'Web tasarım / estetik klinik', note: 'Örnek iş — estetik klinik; web tasarım, SEO ve yapay zekâ arama optimizasyonu (GEO)' },
    'Adak Sepehr': { category: 'Tedarik ve satış / endüstriyel ekipman', note: 'Örnek iş — tedarik ve satış iş birliği' },
    'Alimila': { category: 'Marka ve 360° pazarlama', note: 'Örnek iş — logo, sosyal medya, içerik, web, pazarlama, satış stratejisi ve ambalaj' },
    'Bamauk Visa': { category: 'Web tasarım / göç ve vize', note: 'Örnek iş — İngiltere, Hollanda ve Avusturya göç danışmanlığı; eğitim, çalışma, yatırım ve aile vizeleri' },
    'Honar Shop': { category: 'Web tasarım / içerik üretimi', note: 'Örnek iş — ürün fotoğrafçılığı, içerik ve web sitesi tasarımı' },
    'Smith Tradeland': { category: 'Web tasarım / içerik / güvenlik', note: 'Örnek iş — web sitesi tasarımı, içerik ve güvenlik' },
    'Imensa': { category: 'Yatırım / inovasyon', note: 'Örnek iş — yatırım, yenilikçi ürünler, fikir geliştirme ve iş büyütme' },
    'HangerStyle': { category: 'Uluslararası sipariş / moda', note: 'Örnek iş — uluslararası web sitelerinden sipariş' },
    'Havana': { category: 'Web tasarım / restoran · Heppenheim', note: 'Örnek iş — Almanya Heppenheim’daki Havana restoranı: web sitesi, grafik tasarım ve Meta reklamları; ev servisi ve masa rezervasyonu' },
    'Sanat Moharek': { category: 'Web tasarım / endüstriyel pazarlama', note: 'Örnek iş — web tasarım, pazarlama, sosyal medya ve reklam danışmanlığı' },
    'هتل شایان تبریز': { category: 'Web tasarım / otelcilik ve turizm', note: 'Örnek iş — Tebriz 4 yıldızlı otel sitesi; rezervasyon, odalar ve konaklama hizmetleri', name: 'Hotel Shayan Tabriz' },
    'Ajansin': { category: 'Web tasarım / dijital ajans', note: 'Örnek iş — Next.js ve React ile İstanbul dijital ajans sitesi; web, UI/UX, e-ticaret ve SEO' },
    'Bizdavar Group': { category: 'Web tasarım / dijital ajans', note: 'Çok dilli kurumsal site (fa/tr/en) — dijital hizmetler, endüstriyel tedarik, ürünler, portföy ve Fast Studio' },
    'Ersan Jahed Tabrizi': { category: 'Web tasarım / kişisel portföy', note: 'Örnek iş — kurucu kişisel sitesi; kariyer timeline, beceriler, logo örnekleri ve CV indirme' },
    'Europe Imobilia': { category: 'Web tasarım / emlak ve yatırım', note: 'Örnek iş — Europe Imobilia (Europe Gayrimenkul) İstanbul emlak sitesi; satış, kiralama, oturum ve çok dilli danışmanlık (TR/EN/AR/FA/DE/RU)' },
    'Hatef Print': { category: 'Web tasarım / baskı ve ambalaj', note: 'Örnek iş — Hatef Print kurumsal sitesi; matbaa ve ambalaj hizmetleri, sipariş süreci ve marka kimliği; ekipman tedariki ve ofis otomasyonu' },
    'Erst Investment': { category: 'Web tasarım / yatırım', note: 'Örnek iş — yatırım şirketi web sitesi (hosting ve DNS kurulumu)' },
    'Mandella Chocolate': { category: 'Web tasarım / kafe ve restoran', note: 'Örnek iş — Palandöken Erzurum kahve ve çikolata kafesi; QR menü, galeri ve mekan tanıtımı' },
    'Netino Host': { category: 'Web tasarım / hosting', note: 'Örnek iş — Farsça hosting platformu; web, VPS, e-posta ve domain; WHMCS ve İran pazarı' },
    'پتروشیمی تبریز': { category: 'Endüstriyel tedarik / petrokimya', note: 'Örnek iş — endüstriyel ekipman tedariki', name: 'Tabriz Petrochemical (TPCO)' }
  };

  const ruAsil = { category: 'Веб-дизайн / сервер и корпоративная почта', note: 'Кейс — сайт, сервер и корпоративная почта для бренда кормов ASIL в Дубае' };
  const arAsil = { category: 'تصميم ويب / خادم وبريد الشركة', note: 'نموذج عمل — تصميم موقع وتشغيل خادم وبريد الشركة لعلامة ASIL للأعلاف في دبي' };

  function putPortfolioMeta(locale, row) {
    const loc = window.BIZDAVAR_LOCALES && window.BIZDAVAR_LOCALES[locale];
    if (!loc) return;
    if (!loc.portfolioMeta || typeof loc.portfolioMeta !== 'object' || Array.isArray(loc.portfolioMeta)) {
      loc.portfolioMeta = {};
    }
    loc.portfolioMeta.ASIL = row;
  }

  if (window.BIZDAVAR_LOCALES) {
    if (window.BIZDAVAR_LOCALES.en) window.BIZDAVAR_LOCALES.en.portfolioMeta = en;
    if (window.BIZDAVAR_LOCALES.tr) window.BIZDAVAR_LOCALES.tr.portfolioMeta = tr;
    putPortfolioMeta('ru', ruAsil);
    putPortfolioMeta('ar', arAsil);
    const ruNew = {
      'StackPayback': { category: 'Веб-дизайн / калькуляторы ROI для SaaS', note: 'Кейс — сайт калькуляторов окупаемости B2B-софта; модель ROI, критерии покупки и библиотека ПО для США, Великобритании, Канады и Австралии' },
      'Spareon': { category: 'Веб-дизайн / компания в Гонконге', note: 'Кейс — корпоративный сайт Spareon Co., Limited; данные о регистрации в Гонконге, юридический адрес и контакты' }
    };
    const arNew = {
      'StackPayback': { category: 'تصميم ويب / حاسبات عائد الاستثمار لبرمجيات SaaS', note: 'نموذج عمل — موقع حاسبات استرداد تكلفة برمجيات B2B؛ نموذج ROI ومعايير الشراء ومكتبة برمجيات لأسواق أمريكا وبريطانيا وكندا وأستراليا' },
      'Spareon': { category: 'تصميم ويب / شركة هونغ كونغ', note: 'نموذج عمل — الموقع التعريفي لشركة Spareon Co., Limited؛ بيانات التأسيس في هونغ كونغ والمكتب المسجل ووسائل التواصل' }
    };
    if (window.BIZDAVAR_LOCALES.ru && window.BIZDAVAR_LOCALES.ru.portfolioMeta) {
      Object.assign(window.BIZDAVAR_LOCALES.ru.portfolioMeta, ruNew);
    }
    if (window.BIZDAVAR_LOCALES.ar && window.BIZDAVAR_LOCALES.ar.portfolioMeta) {
      Object.assign(window.BIZDAVAR_LOCALES.ar.portfolioMeta, arNew);
    }
    // Entries without a Russian or Arabic text fall back to English, never Persian.
    for (const code of ['ru', 'ar']) {
      const loc = window.BIZDAVAR_LOCALES[code];
      if (loc) loc.portfolioMeta = { ...en, ...loc.portfolioMeta };
    }
  }
})();
