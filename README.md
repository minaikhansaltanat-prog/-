# СтройЛес — оптовая база пиломатериалов

Двуязычный (RU/KZ) B2B-сайт-каталог оптовой базы пиломатериалов. Статические HTML-страницы, без сборки — Tailwind CSS через CDN, ванильный JS.

## Страницы

- `index.html` — главная: УТП, каталог, калькулятор кубатуры, условия доставки, галерея, отзывы, контакты
- `balka.html`, `stropila.html`, `obreshetka.html`, `reyka.html`, `vagonka.html`, `fanera.html` — страницы категорий с таблицами размеров

## Запуск локально

```
npm install
node serve.mjs
```

Откроется на `http://localhost:3000`.

## Скриншоты для проверки вёрстки

```
node screenshot.mjs http://localhost:3000
```

Сохраняются в `./temporary screenshots/` (не версионируется).

## Структура

- `assets/css/styles.css` — дизайн-токены и общие стили
- `assets/js/i18n.js` — словарь переводов RU/KZ и движок применения
- `assets/js/main.js` — шапка, мобильное меню, WhatsApp-ссылки
- `assets/js/calculator.js` — калькулятор кубатуры
- `assets/js/carousel.js` — бесконечная карусель (галерея и отзывы)
- `Photo/` — исходные фото склада (временные, на замену)
- `generate-category-pages.mjs` — генератор страниц категорий из шаблона
- `optimize-images.mjs` — конвертация фото в WebP (`assets/img/`)
