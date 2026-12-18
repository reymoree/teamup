# TeamUp

Платформа для подбора команд на хакатоны, CTF, ML-соревнования и IT-мероприятия.

## Возможности

- Регистрация и профили участников
- Поиск и создание команд
- Подача заявок в команды и их модерация капитаном
- Объявления «ищу команду»
- Каталог участников и календарь мероприятий
- Раздел для организаторов

## Как запустить

Откройте `index.html` в браузере или поднимите статический сервер:

```bash
npx serve .
# или
python -m http.server 8080
```

Данные хранятся в `localStorage` браузера (демо без бэкенда).

### Демо-аккаунты

- `anna@example.com` / `demo123`
- `dmitry@example.com` / `demo123`

## Структура

```
├── index.html          # Главная
├── events.html         # Календарь мероприятий
├── find-team.html      # Поиск/создание команд
├── participants.html   # Участники
├── profile.html        # Профиль
├── my-team.html        # Управление своей командой
├── organizers.html     # Для организаторов
├── login.html / register.html
└── js/app.js           # Логика (auth, teams, applications)
```

## Стек

HTML, Tailwind CSS (CDN), vanilla JavaScript, localStorage.
