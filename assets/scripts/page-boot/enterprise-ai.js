bizdavarPageInit(function () {
  const crumbs = [
    { page: 'home', url: 'index' },
    { page: 'services', url: 'services' },
    { page: 'enterpriseAi', url: 'enterprise-ai' }
  ];
  if (typeof injectPageSeo === 'function') {
    injectPageSeo('enterpriseAi', {
      canonical: 'https://bizdavar.com/pages/enterprise-ai',
      ogImage: 'assets/images/brand/bizdavar-logo-square.png'
    });
  }
  if (typeof renderBreadcrumbs === 'function') renderBreadcrumbs(crumbs);
  if (typeof injectBreadcrumbSchema === 'function') injectBreadcrumbSchema(crumbs);
  if (typeof renderGeoStrip === 'function') {
    renderGeoStrip('geoStrip', { textKey: 'enterpriseAiPage.geoText' });
  }
  const related = {
    fa: [
      { title: 'خدمات بیزدوار', url: 'services', desc: 'بازاریابی، وب و نرم‌افزار' },
      { title: 'وب و اپ اختصاصی', url: 'custom-web-app', desc: 'اگر به سامانهٔ اختصاصی نیاز دارید' },
      { title: 'تماس', url: 'contact', desc: 'راه‌های دیگر ارتباط' }
    ],
    ru: [
      { title: 'Услуги Bizdavar', url: 'services', desc: 'Маркетинг, веб и софт' },
      { title: 'Веб и приложения', url: 'custom-web-app', desc: 'Если нужна своя система' },
      { title: 'Контакты', url: 'contact', desc: 'Другие способы связи' }
    ],
    en: [
      { title: 'Bizdavar services', url: 'services', desc: 'Marketing, web and software' },
      { title: 'Custom web and app', url: 'custom-web-app', desc: 'When you need your own system' },
      { title: 'Contact', url: 'contact', desc: 'Other ways to reach us' }
    ],
    tr: [
      { title: 'Bizdavar hizmetleri', url: 'services', desc: 'Pazarlama, web ve yazılım' },
      { title: 'Özel web ve uygulama', url: 'custom-web-app', desc: 'Kendi sisteminiz gerekirse' },
      { title: 'İletişim', url: 'contact', desc: 'Diğer iletişim yolları' }
    ],
    ar: [
      { title: 'خدمات بيزدوار', url: 'services', desc: 'تسويق وويب وبرمجيات' },
      { title: 'ويب وتطبيق مخصص', url: 'custom-web-app', desc: 'عند الحاجة إلى نظام خاص' },
      { title: 'تواصل', url: 'contact', desc: 'طرق تواصل أخرى' }
    ]
  };
  const lang = document.documentElement.lang || 'fa';
  if (typeof renderRelatedLinks === 'function') renderRelatedLinks(related[lang] || related.en);
  if (typeof window.initEnterpriseAiPage === 'function') window.initEnterpriseAiPage();
});
