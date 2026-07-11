/* СтройЛес — header, mobile drawer, WhatsApp helpers, scroll reveal */
(function () {
  const WHATSAPP_NUMBER = '77025029293';
  const PHONE_NUMBER = '+77025029293';

  function waLink(message) {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }

  function priceListMessage(lang) {
    return lang === 'kk'
      ? 'Сәлеметсіз бе! «СтройЛес» көтерме прайс-парағын жіберіңізші.'
      : 'Здравствуйте! Пришлите, пожалуйста, оптовый прайс-лист «СтройЛес».';
  }

  function categoryMessage(categoryRu, categoryKk, lang) {
    const name = lang === 'kk' ? categoryKk : categoryRu;
    return lang === 'kk'
      ? `Сәлеметсіз бе! «${name}» позициясы бойынша бағаны білгім келеді.`
      : `Здравствуйте! Хочу узнать цену по позиции «${name}».`;
  }

  window.StroylesWA = { waLink, priceListMessage, categoryMessage, WHATSAPP_NUMBER, PHONE_NUMBER };

  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initDrawer() {
    const toggle = document.getElementById('hamburger-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('drawer-close');
    const overlay = drawer ? drawer.querySelector('.drawer-overlay') : null;
    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.classList.add('open');
      toggle.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-locked');
    }
    function closeDrawer() {
      drawer.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-locked');
    }
    toggle.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  function initLangSwitch() {
    document.querySelectorAll('.lang-switch button').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StroylesI18n.setLang(btn.getAttribute('data-lang'));
        wireDynamicLinks();
      });
    });
  }

  function wireDynamicLinks() {
    const lang = window.StroylesI18n.currentLang();
    document.querySelectorAll('[data-wa="price-list"]').forEach((el) => {
      el.setAttribute('href', waLink(priceListMessage(lang)));
    });
    document.querySelectorAll('[data-wa="generic"]').forEach((el) => {
      const msg = lang === 'kk' ? 'Сәлеметсіз бе! Сұрағым бар еді.' : 'Здравствуйте! У меня есть вопрос.';
      el.setAttribute('href', waLink(msg));
    });
    document.querySelectorAll('[data-wa="category"]').forEach((el) => {
      const ru = el.getAttribute('data-category-ru');
      const kk = el.getAttribute('data-category-kk');
      el.setAttribute('href', waLink(categoryMessage(ru, kk, lang)));
    });
    document.querySelectorAll('[data-tel]').forEach((el) => {
      el.setAttribute('href', `tel:${PHONE_NUMBER}`);
    });
  }

  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('revealed'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function initActiveNav() {
    const page = document.body.getAttribute('data-page');
    if (!page) return;
    document.querySelectorAll(`.nav-link[data-page-link="${page}"]`).forEach((el) => el.classList.add('active'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initDrawer();
    initLangSwitch();
    wireDynamicLinks();
    initReveal();
    initActiveNav();
    window.StroylesI18n.applyI18n();
    wireDynamicLinks();
  });
})();
