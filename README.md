# TeachGuide MVP 2

Открыть: `index.html` в браузере (сервер не нужен). Один файл: `python3 build.py bundle.html`.

```
index.html          каркас: панель доступности, шапка, боковое меню разделов
css/base.css        цвета, цветовые схемы, типографика
css/layout.css      баннер, боковая навигация, подвал
css/components.css  карточки, формы, чат, прогресс
js/core/config.js   разделы меню (ROUTES), внешние ссылки (EXT), ссылка MAX
js/core/utils.js    поиск, хранение отметок
js/core/a11y.js     размер шрифта, схемы, изображения
js/data/*.js        контент: guide (контакты), handbook (справочник), steps (достижения)
js/pages/*.js       страницы разделов
js/router.js        маршрутизация по #hash
```
Помощник обращается к `POST /api/chat` и `GET /api/health`; без сервера работает локальный поиск.
