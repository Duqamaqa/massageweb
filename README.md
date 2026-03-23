# Daniel Website

Легкий многостраничный сайт без сборки: `index.html`, `about.html`, `services.html`, `articles.html`, `contact.html`.

## Что важно заменить перед публикацией

- Контакты, WhatsApp и ссылки на соцсети находятся в [`assets/main.js`](/Users/coconut/Desktop/massageweb/assets/main.js).
- Видео на главной странице пока ведут на плейсхолдер YouTube и тоже настраиваются в [`assets/main.js`](/Users/coconut/Desktop/massageweb/assets/main.js).
- При необходимости легко добавить вторую языковую версию, создав дубликаты страниц с новым контентом.

## Локальный запуск

Откройте сайт через простой статический сервер, например:

```bash
python3 -m http.server 4173
```

После этого сайт будет доступен по адресу `http://127.0.0.1:4173`.
