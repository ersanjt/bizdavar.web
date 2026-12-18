/**
 * Enterprise AI request — posts to the existing BizHub lead endpoint.
 */
(function () {
  function t(key, fb) {
    return window.BIZDAVAR_I18N ? window.BIZDAVAR_I18N.t(key, fb) : fb;
  }

  function selectedText(form, name) {
    const el = form.elements[name];
    const option = el && el.selectedOptions && el.selectedOptions[0];
    return option ? option.textContent.trim() : '';
  }

  function splitName(full) {
    const parts = full.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return { first: '', last: '' };
    if (parts.length === 1) return { first: parts[0], last: '—' };
    return { first: parts[0], last: parts.slice(1).join(' ') };
  }

  function showStatus(form, message, tone) {
    const status = document.getElementById('eaiStatus');
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
    status.classList.remove('form-feedback--error', 'form-feedback--sending');
    if (tone) status.classList.add('form-feedback--' + tone);
  }

  function injectFaqSchema() {
    const nodes = [...document.querySelectorAll('#faq details')];
    if (!nodes.length || typeof window.injectJsonLd !== 'function') return;
    const lang = document.documentElement.lang || 'fa';
    window.injectJsonLd('jsonld-enterprise-ai', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : 'Enterprise AI',
          serviceType: 'Enterprise AI setup and support',
          provider: { '@type': 'Organization', name: 'Bizdavar Group', url: 'https://bizdavar.com/' },
          areaServed: [
            { '@type': 'Country', name: 'Iran' },
            { '@type': 'Country', name: 'Russia' }
          ],
          description: (document.querySelector('.eai-answer') || {}).textContent || ''
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: nodes.map(function (node) {
            const q = node.querySelector('summary');
            const a = node.querySelector('p');
            return {
              '@type': 'Question',
              name: q ? q.textContent.trim() : '',
              acceptedAnswer: { '@type': 'Answer', text: a ? a.textContent.trim() : '' }
            };
          })
        }
      ]
    });
  }

  window.initEnterpriseAiPage = function () {
    injectFaqSchema();
    const form = document.getElementById('enterpriseAiForm');
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';

    document.querySelectorAll('[data-eai-intent]').forEach(function (link) {
      link.addEventListener('click', function () {
        form.elements.intent.value = link.getAttribute('data-eai-intent') || 'consult';
      });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('intent') === 'supply') form.elements.intent.value = 'supply';

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const intent = (event.submitter && event.submitter.getAttribute('data-intent')) || form.elements.intent.value || 'consult';
      form.elements.intent.value = intent;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = splitName(form.elements.name.value);
      const channel = form.elements.channel.value.trim();
      const email = channel.indexOf('@') !== -1 ? channel : '';
      const phone = email ? '' : channel;
      if (!name.first || (!email && !phone) || !form.elements.country.value || !form.elements.tool.value || !form.elements.range.value) {
        showStatus(form, t('enterpriseAiPage.form.invalid', 'نام، راه ارتباطی، کشور، ابزار و بازهٔ کاربران لازم است.'), 'error');
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus(form, t('enterpriseAiPage.form.invalid', 'نام، راه ارتباطی، کشور، ابزار و بازهٔ کاربران لازم است.'), 'error');
        return;
      }

      const note = form.elements.note.value.trim();
      const message = [
        form.elements.country.labels && form.elements.country.labels[0] ? form.elements.country.labels[0].textContent.replace('*', '').trim() + ': ' + selectedText(form, 'country') : selectedText(form, 'country'),
        selectedText(form, 'tool'),
        selectedText(form, 'range'),
        note
      ].filter(Boolean).join('\n');

      const buttons = [...form.querySelectorAll('button[type="submit"]')];
      buttons.forEach(function (button) { button.disabled = true; });
      showStatus(form, t('enterpriseAiPage.form.sending', 'در حال ارسال…'), 'sending');

      const cfg = window.BIZDAVAR_CONFIG || {};
      const apiBase = ((cfg.bizhub && cfg.bizhub.apiBase) || '/api').replace(/\/$/, '');
      if (!cfg.bizhub || !cfg.bizhub.enabled) {
        showStatus(form, t('enterpriseAiPage.form.error', 'ارسال انجام نشد. دوباره تلاش کنید یا به info@bizdavar.com بنویسید.'), 'error');
        buttons.forEach(function (button) { button.disabled = false; });
        return;
      }

      try {
        const res = await fetch(apiBase + '/public/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            firstName: name.first,
            lastName: name.last,
            email: email,
            phone: phone,
            service: intent === 'supply' ? 'enterprise-ai-supply' : 'enterprise-ai-consult',
            message: message,
            locale: (window.BIZDAVAR_I18N && window.BIZDAVAR_I18N.locale) || 'fa',
            pageUrl: window.location.href,
            source: 'enterprise-ai-form',
            website: form.elements.website ? form.elements.website.value : ''
          })
        });
        const json = await res.json().catch(function () { return {}; });
        if (!res.ok || !json.ok) throw new Error(json.error || 'submit failed');
        showStatus(form, t('enterpriseAiPage.form.success', 'درخواست ثبت شد. برای همین موضوع با شما تماس می‌گیریم.'), null);
        form.reset();
        form.elements.intent.value = 'consult';
      } catch (err) {
        showStatus(form, t('enterpriseAiPage.form.error', 'ارسال انجام نشد. دوباره تلاش کنید یا به info@bizdavar.com بنویسید.'), 'error');
      } finally {
        buttons.forEach(function (button) { button.disabled = false; });
      }
    });
  };
})();
