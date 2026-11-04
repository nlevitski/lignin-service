import type { Core } from '@strapi/strapi';

const uid = 'api::site-contact.site-contact' as const;

// Initial migration of the contacts previously stored in the frontend.
// WhatsApp now follows the phone number of the corresponding site.
const initialContacts = [
  {
    site: 'lignin.by' as const,
    legalName: 'ЧП "Функе-Бел"',
    country: 'Беларусь',
    showCountry: true,
    phone: '+375297290243',
    phoneFormatted: '+375 29 729 02 43',
    email: 'alex.bizby@gmail.com',
    whatsappUrl: 'https://wa.me/375297290243',
    telegramUrl: 'https://t.me/ligninby',
    instagramUrl: 'https://instagram.com/lignin.by',
  },
  {
    site: 'ligninsorbent.ru' as const,
    legalName: 'ЧП "Функе-Бел"',
    country: 'Россия',
    showCountry: false,
    phone: '+79997181966',
    phoneFormatted: '+7 999 718 19 66',
    email: 'alex.bizby@gmail.com',
    whatsappUrl: 'https://wa.me/79997181966',
    telegramUrl: 'https://t.me/ligninby',
    instagramUrl: 'https://instagram.com/lignin.by',
  },
];

export async function initializeSiteContacts(strapi: Core.Strapi) {
  const migration = strapi.store({ type: 'core', name: 'site-contacts' });
  if (await migration.get({ key: 'initialized' })) return;

  for (const data of initialContacts) {
    const existing = await strapi.documents(uid).findFirst({
      filters: { site: data.site },
    });
    if (!existing) {
      await strapi.documents(uid).create({ data });
    }
  }

  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole) throw new Error('Cannot initialize site contacts: Public role is missing');

  const permissions = strapi.db.query('plugin::users-permissions.permission');
  const action = `${uid}.find`;
  const existingPermission = await permissions.findOne({
    where: { action, role: publicRole.id },
  });
  if (!existingPermission) {
    await permissions.create({ data: { action, role: publicRole.id } });
  }

  const contentTypes = strapi.plugin('content-manager').service('content-types');
  const contentType = strapi.contentType(uid);
  const configuration = await contentTypes.findConfiguration(contentType);
  const labels = {
    site: ['Сайт', 'Одна запись на домен. Изменения появляются через ISR после истечения кеша (60 секунд) и следующей загрузки сайта.'],
    legalName: ['Организация', 'Название в подвале и разметке статей.'],
    country: ['Страна', 'Например, Беларусь или Россия.'],
    showCountry: ['Показывать страну', 'Выводить название страны рядом с телефоном в подвале.'],
    phone: ['Телефон для звонка', 'Международный номер: + и цифры без пробелов.'],
    phoneFormatted: ['Телефон для отображения', 'Тот же номер, с пробелами или скобками.'],
    email: ['Email', 'Почта в подвале и в ссылке на email.'],
    whatsappUrl: ['WhatsApp', 'Полная HTTPS-ссылка. Пустое поле скрывает иконку.'],
    telegramUrl: ['Telegram', 'Полная HTTPS-ссылка. Пустое поле скрывает иконку.'],
    instagramUrl: ['Instagram', 'Полная HTTPS-ссылка. Пустое поле скрывает иконку.'],
  };
  for (const [field, [label, description]] of Object.entries(labels)) {
    const metadata = configuration.metadatas[field];
    metadata.edit = { ...metadata.edit, label, description };
    metadata.list = { ...metadata.list, label };
  }
  await contentTypes.updateConfiguration(contentType, {
    ...configuration,
    settings: { ...configuration.settings, mainField: 'site' },
    layouts: {
      ...configuration.layouts,
      list: ['site', 'phoneFormatted', 'email', 'legalName'],
      edit: [
        [{ name: 'site', size: 12 }],
        [{ name: 'legalName', size: 12 }],
        [{ name: 'country', size: 6 }, { name: 'showCountry', size: 6 }],
        [{ name: 'phone', size: 6 }, { name: 'phoneFormatted', size: 6 }],
        [{ name: 'email', size: 12 }],
        [{ name: 'whatsappUrl', size: 12 }],
        [{ name: 'telegramUrl', size: 12 }],
        [{ name: 'instagramUrl', size: 12 }],
      ],
    },
  });

  // Never overwrite editor changes or restore deliberately removed permissions.
  await migration.set({ key: 'initialized', value: true });
  strapi.log.info('Site contacts initialized for lignin.by and ligninsorbent.ru');
}
