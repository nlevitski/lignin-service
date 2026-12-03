import type { Core } from '@strapi/strapi';
import { initializeSiteArticlesPages } from './bootstrap/site-articles-pages';
import { initializeSiteContacts } from './bootstrap/site-contacts';
// import whatsappService from './api/form/services/whatsapp';
export default {
	/**
	 * An asynchronous register function that runs before
	 * your application is initialized.
	 *
	 * This gives you an opportunity to extend code.
	 */
	async register(/* { strapi }: { strapi: Core.Strapi } */) {},

	/**
	 * An asynchronous bootstrap function that runs before
	 * your application gets started.
	 *
	 * This gives you an opportunity to set up your data model,
	 * run jobs, or perform some special logic.
	 */
	async bootstrap({ strapi }: { strapi: Core.Strapi }) {
		await initializeSiteContacts(strapi);
		await initializeSiteArticlesPages(strapi);
		// try {
		// 	await whatsappService.initialize();
		// 	strapi.log.info('WhatsApp клиент успешно инициализирован');
		// } catch (error) {
		// 	strapi.log.error('Не удалось инициализировать WhatsApp клиент:', error);
		// }
	},
};
