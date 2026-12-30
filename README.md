# first-extation

Моё первое расширение для Chrome — «Hello, World!» на **Vue 3 + TypeScript + [WXT](https://wxt.dev)**.

## Что такое WXT

[WXT](https://wxt.dev) — фреймворк для браузерных расширений на базе Vite. Он берёт на себя генерацию `manifest.json`, сборку, hot reload при разработке и поддержку Chrome/Firefox. Попап, content-скрипты и background пишутся как обычные Vue-компоненты и TypeScript-файлы.

## Структура

```
entrypoints/
└── popup/
    ├── index.html   ← HTML-точка входа попапа
    ├── main.ts      ← монтирование Vue-приложения
    ├── App.vue      ← сам интерфейс (Hello, World! + счётчик)
    └── style.css    ← стили
public/
└── icon/            ← иконки расширения (16–128 px)
wxt.config.ts        ← настройки WXT и манифеста
```

Манифест руками не пишется — WXT собирает его из `wxt.config.ts`, `package.json` и найденных entrypoints.

## Команды

```bash
npm install        # установить зависимости (заодно выполнится wxt prepare)
npm run dev        # запустить Chrome с расширением и hot reload
npm run build      # собрать расширение в .output/chrome-mv3
npm run zip        # собрать zip для загрузки в Chrome Web Store
npm run compile    # проверить типы через vue-tsc
```

## Как установить собранное расширение

1. `npm run build`
2. Откройте `chrome://extensions`
3. Включите «Режим разработчика» (Developer mode)
4. Нажмите «Загрузить распакованное расширение» (Load unpacked)
5. Выберите папку `.output/chrome-mv3`
6. Закрепите расширение на панели и кликните по иконке

Для разработки проще использовать `npm run dev` — WXT сам откроет браузер и будет пересобирать расширение при изменениях.
