# 🚀 Getting started with Strapi

## Контакты сайтов

**Content Manager → Контакты сайтов** содержит по одной записи для
`lignin.by` и `ligninsorbent.ru` (поле `site` уникально).
При первом запуске новые записи заполняются прежними контактами из фронтенда;
существующие записи не изменяются. WhatsApp изначально соответствует телефону
своего домена. Публичному API разрешено только чтение списка `/api/site-contacts`.

Поля: `legalName` — организация; `country` — страна; `showCountry` — показывать
страну в подвале; `phone` — международный номер с `+` без пробелов;
`phoneFormatted` — тот же номер с пробелами для отображения; `email` — почта;
`whatsappUrl`, `telegramUrl`, `instagramUrl` — полные HTTPS-ссылки (можно очистить).
Для ограниченных админских ролей предоставьте права на новую коллекцию.

Изменения сохраняются без отдельной публикации. Фронтенд получает контакты
при сборке и обновляет через ISR с интервалом кеша 60 секунд. Пересборка после
редактирования не нужна: запрос после истечения кеша запускает фоновое обновление,
а следующие загрузки получают новые данные. Уже открытая вкладка сама не обновляется.

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project including [Strapi Cloud](https://cloud.strapi.io). Browse the [deployment section of the documentation](https://docs.strapi.io/dev-docs/deployment) to find the best solution for your use case.

```
yarn strapi deploy
```

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
