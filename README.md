# Business English Trainer
Тренажёр делового английского: карточки с озвучкой, уровни (по 20), марафон-аудио, квиз.
- `data/` — фразы (topics, cases, words, gen), `all.js` собирает список и id.
- `audio/<id>.mp3` — готовая озвучка (`python tools_audio.py`, после `node tools_export.js`). Нет файла — голос браузера.
- Прогресс хранится в localStorage телефона. Токен бота в приложении НЕ хранится.
Запуск локально: `python -m http.server 8791` → http://localhost:8791
Для iPhone/Telegram нужен публичный HTTPS-адрес (GitHub Pages / Netlify), затем кнопка меню бота на этот адрес.
