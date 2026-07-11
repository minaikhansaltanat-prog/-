import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const ALL = [
  { slug: 'balka', heroImg: 'yard-02', unit: 'см', sizes: ['10×20', '10×15', '10×10', '15×15', '20×20'], gallery: ['yard-02', 'yard-17', 'yard-11', 'yard-03'] },
  { slug: 'stropila', heroImg: 'yard-17', unit: 'см', sizes: ['50×20', '5×15', '5×12', '5×10'], gallery: ['yard-17', 'yard-22', 'yard-02', 'yard-19'] },
  { slug: 'obreshetka', heroImg: 'yard-11', unit: 'см', sizes: ['25×20', '25×15', '25×10'], gallery: ['yard-11', 'yard-21', 'yard-13', 'yard-09'] },
  { slug: 'reyka', heroImg: 'yard-10', unit: 'см', sizes: ['5×5', '5×4', '4×4', '3×5', '2×5'], gallery: ['yard-10', 'yard-16', 'yard-06', 'yard-15'] },
  { slug: 'vagonka', heroImg: 'yard-06', unit: '', items: ['item_1', 'item_2', 'item_3', 'item_4', 'item_5'], gallery: ['yard-06', 'yard-16', 'yard-10', 'yard-14'] },
  { slug: 'fanera', heroImg: 'yard-05', unit: 'мм', sizes: ['9', '12', '15', '18', '21'], gallery: ['yard-05', 'yard-04', 'yard-19', 'yard-13'] },
];

const NAV_ORDER = ['balka', 'stropila', 'obreshetka', 'reyka', 'vagonka', 'fanera'];

function relatedOf(slug) {
  return NAV_ORDER.filter((s) => s !== slug).slice(0, 3);
}

function catLine(slug) {
  return `common.cat_${slug}`;
}

function head(cat) {
  return `<!doctype html>
<html lang="ru" data-meta-title="categories.${cat.slug}.meta_title" data-meta-description="categories.${cat.slug}.meta_description">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>СтройЛес — ${cat.slug}</title>
<meta name="description" content="">
<link rel="canonical" href="https://stroyles.kz/${cat.slug}.html">
<meta property="og:title" content="СтройЛес — ${cat.slug} оптом">
<meta property="og:type" content="website">
<meta property="og:image" content="assets/img/${cat.heroImg}-lg.webp">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%231F1811'/%3E%3Cpath d='M20 65 L50 25 L80 65 Z' fill='none' stroke='%23C1602C' stroke-width='7'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/css/styles.css?v=3">
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          paper: '#F5EFE3', ink: '#1F1811', 'ink-soft': '#2B2118', 'ink-elevated': '#34281C',
          amber: '#C1602C', 'amber-dark': '#9C4A20', 'amber-light': '#E08A4F',
          pine: '#3B4A34', 'pine-light': '#54684B', muted: '#6B5D4C', cream: '#F9F5EA',
        },
        fontFamily: { display: ['Bitter', 'serif'], sans: ['Manrope', 'sans-serif'] },
      },
    },
  };
</script>
<script>
  (function () {
    var l = localStorage.getItem('stroyles_lang') || 'ru';
    document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  })();
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "${cat.slug}",
  "category": "Пиломатериалы",
  "brand": { "@type": "Organization", "name": "СтройЛес" },
  "offers": { "@type": "AggregateOffer", "areaServed": "KZ", "availability": "https://schema.org/InStock" }
}
</script>
</head>`;
}

function header(cat) {
  const catDropdown = NAV_ORDER.map((s) => `            <a href="${s}.html" class="block px-4 py-2.5 rounded-xl ${s === cat.slug ? 'text-amber-light bg-cream/10' : 'text-cream/85'} hover:text-cream hover:bg-cream/10 transition-colors" data-i18n="${catLine(s)}">${s}</a>`).join('\n');
  return `
<header id="site-header" class="bg-ink/95 backdrop-blur-sm">
  <div class="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
    <a href="index.html" class="flex items-center gap-2.5 shrink-0 group">
      <svg width="34" height="34" viewBox="0 0 100 100" class="shrink-0">
        <rect width="100" height="100" rx="22" fill="#C1602C"/>
        <path d="M22 68 L50 28 L78 68 Z" fill="none" stroke="#F9F5EA" stroke-width="7" stroke-linejoin="round"/>
        <rect x="30" y="68" width="40" height="7" fill="#F9F5EA"/>
      </svg>
      <span class="font-display text-2xl text-cream tracking-tight">СтройЛес</span>
    </a>

    <nav class="hidden lg:flex items-center gap-7">
      <div class="relative group/cat">
        <a href="index.html#catalog" class="nav-link active flex items-center gap-1" data-i18n="common.nav_catalog">Каталог
          <svg width="12" height="12" viewBox="0 0 12 12" class="opacity-70"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
        <div class="absolute left-0 top-full pt-3 opacity-0 invisible group-hover/cat:opacity-100 group-hover/cat:visible transition-all duration-200">
          <div class="bg-ink-elevated rounded-2xl shadow-warm-lg border border-cream/10 p-2 w-64">
${catDropdown}
          </div>
        </div>
      </div>
      <a href="index.html#calculator" class="nav-link" data-i18n="common.nav_calculator">Калькулятор</a>
      <a href="index.html#reviews" class="nav-link" data-i18n="common.nav_reviews">Отзывы</a>
      <a href="index.html#contacts" class="nav-link" data-i18n="common.nav_contacts">Контакты</a>
    </nav>

    <div class="hidden lg:flex items-center gap-3">
      <div class="lang-switch"><button data-lang="ru">РУС</button><button data-lang="kk">ҚАЗ</button></div>
      <a data-tel href="tel:+77751247234" class="btn btn-ghost-light !px-4 !py-2.5 text-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C11 21 3 13 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.2 2.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        +7 775 124 72 34
      </a>
      <a data-wa="generic" href="#" target="_blank" rel="noopener" class="btn btn-whatsapp !px-4 !py-2.5 text-sm" data-i18n="common.cta_whatsapp">WhatsApp</a>
    </div>

    <div class="flex items-center gap-3.5 lg:hidden">
      <div class="lang-switch"><button data-lang="ru">РУС</button><button data-lang="kk">ҚАЗ</button></div>
      <button id="hamburger-toggle" class="hamburger" aria-label="Меню" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>`;
}

function drawer(cat) {
  const links = NAV_ORDER.map((s) => `      <a href="${s}.html" class="py-3 ${s === cat.slug ? 'text-amber-light' : 'text-cream/90'} border-b border-cream/10" data-i18n="${catLine(s)}">${s}</a>`).join('\n');
  return `
<div id="mobile-drawer">
  <div class="drawer-overlay"></div>
  <div class="drawer-panel grain relative">
    <div class="flex items-center justify-between px-5 h-20 border-b border-cream/10 relative z-10">
      <span class="font-display text-xl text-cream">СтройЛес</span>
      <button id="drawer-close" aria-label="Закрыть меню" class="w-11 h-11 rounded-full bg-cream/10 flex items-center justify-center text-cream">
        <svg width="18" height="18" viewBox="0 0 18 18"><path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="px-5 py-6 flex flex-col gap-1 relative z-10 flex-1">
      <div class="lang-switch self-start mb-4"><button data-lang="ru">РУС</button><button data-lang="kk">ҚАЗ</button></div>
      <a href="index.html" class="py-3 text-cream font-display text-xl border-b border-cream/10" data-i18n="common.nav_home">Главная</a>
      <span class="pt-4 pb-1 text-xs uppercase tracking-wider text-cream/50" data-i18n="common.nav_catalog">Каталог</span>
${links}
      <a href="index.html#calculator" class="py-3 mt-3 text-cream font-display text-xl border-b border-cream/10" data-i18n="common.nav_calculator">Калькулятор</a>
      <a href="index.html#reviews" class="py-3 text-cream font-display text-xl border-b border-cream/10" data-i18n="common.nav_reviews">Отзывы</a>
      <a href="index.html#contacts" class="py-3 text-cream font-display text-xl" data-i18n="common.nav_contacts">Контакты</a>
    </div>
    <div class="px-5 pb-8 pt-2 flex flex-col gap-3 relative z-10">
      <a data-tel href="tel:+77751247234" class="btn btn-ghost-light w-full">+7 775 124 72 34</a>
      <a data-wa="generic" href="#" target="_blank" rel="noopener" class="btn btn-whatsapp w-full" data-i18n="common.cta_whatsapp">WhatsApp</a>
    </div>
  </div>
</div>`;
}

function sizeRows(cat) {
  if (cat.items) {
    return cat.items.map((key) => `
        <tr>
          <td class="font-display text-lg" data-i18n="categories.${cat.slug}.${key}">—</td>
          <td class="text-right">
            <a href="#" data-wa="category" data-category-ru="" data-category-kk="" data-item-key="${key}" class="btn btn-primary !py-2 !px-4 !text-sm inline-flex" data-i18n="common.table_order">Заказать</a>
          </td>
        </tr>`).join('');
  }
  return cat.sizes.map((size) => `
        <tr>
          <td class="font-display text-lg">${size}${cat.unit ? ' ' + cat.unit : ''}</td>
          <td class="text-right">
            <a href="#" data-wa="category" data-category-ru="" data-category-kk="" data-size="${size}${cat.unit ? ' ' + cat.unit : ''}" class="btn btn-primary !py-2 !px-4 !text-sm inline-flex" data-i18n="common.table_order">Заказать</a>
          </td>
        </tr>`).join('');
}

function relatedCards(cat) {
  return relatedOf(cat.slug).map((s) => {
    const rel = ALL.find((c) => c.slug === s);
    return `
    <a href="${s}.html" class="cat-card group shadow-warm-md">
      <div class="photo-treated h-48"><img src="assets/img/${rel.heroImg}-md.webp" alt="${s}" loading="lazy" width="800" height="1067"></div>
      <div class="absolute inset-x-0 bottom-0 p-5 z-10">
        <h3 class="font-display text-cream text-xl mb-1" data-i18n="${catLine(s)}">${s}</h3>
        <span class="inline-flex items-center gap-1.5 text-amber-light text-sm font-bold group-hover:gap-2.5 transition-all"><span data-i18n="index.cat_open">Смотреть размеры</span><svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </div>
    </a>`;
  }).join('');
}

function galleryCards(cat) {
  return cat.gallery.map((img) => `
          <div class="ic-slide w-[220px] md:w-[280px]"><div class="photo-treated rounded-2xl h-60 md:h-72 shadow-warm-md"><img src="assets/img/${img}-md.webp" alt="${cat.slug}" loading="lazy" width="800" height="1067"></div></div>`).join('');
}

function page(cat) {
  return `${head(cat)}
<body class="bg-paper text-ink font-sans" data-page="${cat.slug}">
${header(cat)}
${drawer(cat)}

<main>
<!-- BREADCRUMB -->
<div class="max-w-7xl mx-auto px-5 md:px-8 pt-6 pb-2">
  <nav class="flex items-center gap-2 text-sm text-muted">
    <a href="index.html" class="hover:text-amber transition-colors" data-i18n="common.breadcrumb_home">Главная</a>
    <span>/</span>
    <span class="text-ink font-bold" data-i18n="${catLine(cat.slug)}">${cat.slug}</span>
  </nav>
</div>

<!-- CATEGORY HERO -->
<section class="relative min-h-[52vh] md:min-h-[58vh] flex items-end mt-2">
  <div class="absolute inset-0 photo-treated">
    <picture>
      <source media="(max-width:767px)" srcset="assets/img/${cat.heroImg}-md.webp">
      <img src="assets/img/${cat.heroImg}-xl.webp" alt="${cat.slug}" loading="eager" width="1920" height="1280">
    </picture>
  </div>
  <div class="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-12 md:pb-16">
    <h1 class="font-display text-cream text-4xl md:text-6xl mb-2" data-reveal data-i18n="categories.${cat.slug}.hero_title">${cat.slug}</h1>
    <p class="text-amber-light text-sm font-bold uppercase tracking-wide mb-5" data-reveal data-i18n="categories.${cat.slug}.hero_kk_note">—</p>
    <p class="text-cream/80 text-lg max-w-2xl mb-8 leading-relaxed" data-reveal data-i18n="categories.${cat.slug}.hero_subtitle">—</p>
    <div class="flex flex-wrap gap-3.5" data-reveal>
      <a data-wa="category" data-category-ru="" data-category-kk="" href="#" target="_blank" rel="noopener" class="btn btn-whatsapp" data-i18n="common.cta_order">Заказать эту позицию</a>
      <a href="index.html#calculator" class="btn btn-ghost-light" data-i18n="common.page_calc_cta">Рассчитать объём</a>
    </div>
  </div>
</section>

<!-- SIZE TABLE -->
<section class="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
  <h2 class="font-display text-3xl md:text-4xl tracking-tight mb-8" data-reveal data-i18n="categories.${cat.slug}.sizes_title">—</h2>
  <div class="size-table-wrap shadow-warm-md" data-reveal>
    <table class="size-table">
      <thead>
        <tr>
          <th data-i18n="common.table_size_col">Размер</th>
          <th class="text-right" data-i18n="common.table_action_col">Заказ</th>
        </tr>
      </thead>
      <tbody>${sizeRows(cat)}
      </tbody>
    </table>
  </div>
  <p class="text-muted text-sm mt-5" data-i18n="common.table_note">—</p>
</section>

<!-- GALLERY -->
<section class="py-16 md:py-20 bg-ink-soft grain relative overflow-hidden">
  <div class="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
    <h2 class="font-display text-cream text-2xl md:text-3xl mb-6" data-i18n="index.gallery_title">Галерея склада</h2>
    <div class="ic" data-carousel data-autoplay="true" data-interval="3600">
      <div class="ic-viewport">
        <div class="ic-track gap-4">${galleryCards(cat)}
        </div>
      </div>
      <button class="ic-arrow ic-prev" aria-label="Назад"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M10 2L4 8l6 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="ic-arrow ic-next" aria-label="Вперёд"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M6 2l6 6-6 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
  </div>
</section>

<!-- TRUST RECAP -->
<section class="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
  <div class="flex flex-wrap gap-3">
    <span class="badge" data-i18n="common.badge_nds">Работаем с ТОО/ИП, с НДС</span>
    <span class="badge" data-i18n="common.badge_docs">Полный пакет документов</span>
    <span class="badge" data-i18n="common.badge_delivery">Доставка от 20 м³ — бесплатно</span>
  </div>
</section>

<!-- RELATED -->
<section class="max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28">
  <h2 class="font-display text-2xl md:text-3xl tracking-tight mb-6" data-i18n="common.related_title">Смотрите также</h2>
  <div class="grid sm:grid-cols-3 gap-5">${relatedCards(cat)}
  </div>
</section>
</main>

<!-- FOOTER -->
<footer class="bg-ink pt-16 pb-8 border-t border-cream/10">
  <div class="max-w-7xl mx-auto px-5 md:px-8">
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
      <div>
        <div class="flex items-center gap-2.5 mb-4">
          <svg width="30" height="30" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#C1602C"/><path d="M22 68 L50 28 L78 68 Z" fill="none" stroke="#F9F5EA" stroke-width="7" stroke-linejoin="round"/><rect x="30" y="68" width="40" height="7" fill="#F9F5EA"/></svg>
          <span class="font-display text-xl text-cream">СтройЛес</span>
        </div>
        <p class="text-cream/50 text-sm leading-relaxed" data-i18n="common.footer_rights">© 2026 «СтройЛес».</p>
      </div>
      <div>
        <div class="text-cream/40 text-xs font-bold uppercase tracking-wide mb-4" data-i18n="common.footer_nav_title">Навигация</div>
        <div class="flex flex-col gap-2.5">
          <a href="index.html" class="text-cream/70 hover:text-amber-light transition-colors text-sm" data-i18n="common.nav_home">Главная</a>
          <a href="index.html#calculator" class="text-cream/70 hover:text-amber-light transition-colors text-sm" data-i18n="common.nav_calculator">Калькулятор</a>
          <a href="index.html#reviews" class="text-cream/70 hover:text-amber-light transition-colors text-sm" data-i18n="common.nav_reviews">Отзывы</a>
          <a href="index.html#gallery" class="text-cream/70 hover:text-amber-light transition-colors text-sm" data-i18n="common.nav_gallery">Галерея</a>
        </div>
      </div>
      <div>
        <div class="text-cream/40 text-xs font-bold uppercase tracking-wide mb-4" data-i18n="common.footer_catalog_title">Каталог</div>
        <div class="flex flex-col gap-2.5">
${NAV_ORDER.map((s) => `          <a href="${s}.html" class="text-cream/70 hover:text-amber-light transition-colors text-sm" data-i18n="${catLine(s)}">${s}</a>`).join('\n')}
        </div>
      </div>
      <div>
        <div class="text-cream/40 text-xs font-bold uppercase tracking-wide mb-4" data-i18n="common.footer_contacts_title">Контакты</div>
        <div class="flex flex-col gap-2.5 text-sm">
          <span class="text-cream/70" data-i18n="common.footer_address">трасса Астана – Караганда, 2е</span>
          <span class="text-cream/70" data-i18n="common.footer_hours">Пн–Вс: 09:00–18:00</span>
          <a data-tel href="tel:+77751247234" class="text-cream/70 hover:text-amber-light transition-colors">+7 775 124 72 34</a>
          <a data-wa="generic" href="#" target="_blank" rel="noopener" class="text-cream/70 hover:text-amber-light transition-colors">WhatsApp: +7 702 502 9293</a>
        </div>
      </div>
    </div>
    <div class="border-t border-cream/10 pt-6 text-center text-cream/35 text-xs" data-i18n="common.footer_rights">© 2026 «СтройЛес». Все права защищены.</div>
  </div>
</footer>

<a id="wa-float" data-wa="generic" href="#" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">
  <span class="wa-icon-wrap">
    <svg viewBox="0 0 32 32" fill="#fff"><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.5.7 4.8 1.9 6.8L3 29l6.7-2.1c1.9 1 4.1 1.6 6.3 1.6 7 0 12.7-5.7 12.7-12.7C28.7 8.7 23 3 16 3zm0 23.1c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.2 1.2-3.9-.3-.4a10.4 10.4 0 01-1.6-5.6C5.3 9.9 10.1 5.1 16 5.1S26.7 9.9 26.7 15.7 21.9 26.1 16 26.1zm5.8-7.7c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-1 1.2-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7.2-.2.3-.4.5-.6.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6 0-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.3 2.4 3.7 5.9 5.1.8.3 1.5.6 2 .7.8.3 1.6.2 2.1.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/></svg>
  </span>
</a>

<script src="assets/js/i18n.js?v=3"></script>
<script src="assets/js/main.js?v=3"></script>
<script src="assets/js/carousel.js?v=3"></script>
<script>
  document.addEventListener('DOMContentLoaded', function () {
    var ruName = window.StroylesI18n.t('${catLine(cat.slug)}', 'ru');
    var kkName = window.StroylesI18n.t('${catLine(cat.slug)}', 'kk');
    document.querySelectorAll('[data-wa="category"]').forEach(function (el) {
      var extra = el.getAttribute('data-size') || (el.getAttribute('data-item-key') ? window.StroylesI18n.t('categories.${cat.slug}.' + el.getAttribute('data-item-key')) : '');
      el.setAttribute('data-category-ru', extra ? ruName + ' ' + extra : ruName);
      el.setAttribute('data-category-kk', extra ? kkName + ' ' + extra : kkName);
    });
    window.StroylesI18n.applyI18n();
    if (window.StroylesWA) {
      document.querySelectorAll('[data-wa="category"]').forEach(function (el) {
        var lang = window.StroylesI18n.currentLang();
        el.setAttribute('href', window.StroylesWA.waLink(window.StroylesWA.categoryMessage(el.getAttribute('data-category-ru'), el.getAttribute('data-category-kk'), lang)));
      });
    }
    document.addEventListener('stroyles:i18n-applied', function () {
      document.querySelectorAll('[data-wa="category"]').forEach(function (el) {
        var lang = window.StroylesI18n.currentLang();
        el.setAttribute('href', window.StroylesWA.waLink(window.StroylesWA.categoryMessage(el.getAttribute('data-category-ru'), el.getAttribute('data-category-kk'), lang)));
      });
    });
  });
</script>
</body>
</html>
`;
}

for (const cat of ALL) {
  const outPath = path.join(ROOT, `${cat.slug}.html`);
  fs.writeFileSync(outPath, page(cat), 'utf8');
  console.log('Wrote', outPath);
}
