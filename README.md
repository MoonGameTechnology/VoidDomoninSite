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

Галерея хранит реальные снимки тестовых сборок из MoonGame, без внешнего хотлинкинга:
- public/screenshots/galaxy-map.jpg ← docs/previews/holographic-vector-map.jpg
- public/screenshots/fleet-orders.jpg ← docs/previews/holographic-fleet-window.jpg
- public/screenshots/mobile-map.jpg ← docs/previews/holographic-phone.jpg

Источник: коммит 8dbd1fb9ff55b5927c92ec4d55dc9d5db17cc241.
Это существующие снимки интерфейса, а не новая съёмка текущего production-сервера;
эта оговорка показана в галерее. Изображения открываются целиком по нажатию,
имеют локализованные подписи, alt, размеры и loading="lazy".

## Доступность

Адаптивная вёрстка, клавиатурный фокус и prefers-reduced-motion.
Кнопка «Анимация» останавливает фоновые анимации. Смена языка обновляет метаданные
документа. Изображения учитывают BASE_URL для GitHub Pages.
