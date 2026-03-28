# Lab Internet Programming

Сайт AutoMarket: Bootstrap-вёрстка, Vite-сборка, ESLint, Prettier и простая JS-логика.

## Как запустить

```bash
npm install
npm run dev
```

## Как собрать

```bash
npm run build
```

Готовая сборка появится в `dist/`.

## Где что лежит

- `package.json` - скрипты и зависимости.
- `vite.config.js` - настройки Vite и multi-page build.
- `eslint.config.js` - правила ESLint.
- `prettier.config.js` - правила форматирования.
- `src/main.js` - импорт Bootstrap и запуск JS-логики.
- `src/modules/listings.js` - создание карточек и работа с формой.
- `src/styles/main.css` - минимальные собственные стили поверх Bootstrap.
- `*.html` в корне - страницы сайта.

## Что посмотреть в первую очередь

1. Открой `add.html` и найди форму с атрибутом `data-listing-form`.
2. Затем посмотри `src/main.js`: там есть `handleListingSubmit()`.
3. Внутри `src/modules/listings.js` создаётся DOM-элемент карточки через `createListingCard()`.
4. После этого карточка добавляется в контейнер `data-listings-grid`.

Основной поток работы: `форма -> проверка -> создание элемента -> добавление в контейнер`.
