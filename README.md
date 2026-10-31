# Void Dominion — сайт игры

Лендинг на React, TypeScript и Vite с локализациями RU/EN/ZH.
Название игры сохранено до отдельного решения о переименовании.

- Игра на сервере: https://77-221-140-87.sslip.io/
- Игровой Android APK: https://77-221-140-87.sslip.io/downloads/android/player/latest.apk
- Лендинг на GitHub Pages: https://moongametechnology.github.io/VoidDomoninSite/

Все основные кнопки используют GAME из src/data.ts. Ссылка APK ведёт на player,
как кнопка хаба игры. Это отдельный пакет от старого dev/alpha APK; пользователям
старого alpha нельзя обещать обновление поверх через player. Каждый установленный
пакет обновляется по своей ленте.

## Разработка

Node 22:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

CI проверяет lint и production build для PR. GitHub Pages публикует main через
.github/workflows/deploy.yml. VITE_BASE задаёт префикс project-site.

## Источники содержания

Тексты сверены 2026-10-31 с MoonGameTechnology/MoonGame:
docs/state.md, docs/readiness.md, data/factions.json, mobile/README.md.
Матчи Galactic War имеют 2–50 мест в зависимости от карты; это вместимость,
а не число активных игроков. Sector Zero — отдельная PvE-кампания из шести глав.
Доступность конкретных партий определяется сервером.

## Скриншоты

Галерея хранит снимки актуального игрового клиента Galactic War, снятые
2026-10-31 с английским интерфейсом в Chromium:

- public/screenshots/galaxy-map-en-2026-10-31.jpg — карта, 2160×1620.
- public/screenshots/fleet-orders-en-2026-10-31.jpg — приказы флоту и состав, 2160×1620.
- public/screenshots/mobile-map-en-2026-10-31.jpg — телефон, 828×1792.

Источник клиента: MoonGameTechnology/MoonGame, коммит
8dbd1fb9ff55b5927c92ec4d55dc9d5db17cc241. Готовый player HTML взят из
подписанного образа, работающего на игровом сервере на момент съёмки. Кадры сняты
в отдельной локальной учебной партии через обычный интерфейс; видимость карты
определяется игровым туманом войны. Desktop viewport — 1440×1080 при DPR 1.5,
телефон — 414×896 при DPR 2. Панель флота перемещена штатным перетаскиванием.

Язык самих изображений — английский при любом языке сайта. Подписи и alt остаются
локализованными. Имена файлов содержат дату съёмки, чтобы новая версия галереи
получала новые URL изображений. Изображения открываются целиком по нажатию,
имеют явные размеры и loading="lazy".

## Доступность

Адаптивная вёрстка, клавиатурный фокус и prefers-reduced-motion.
Кнопка «Анимация» останавливает фоновые анимации. Смена языка обновляет метаданные
документа. Изображения учитывают BASE_URL для GitHub Pages.
