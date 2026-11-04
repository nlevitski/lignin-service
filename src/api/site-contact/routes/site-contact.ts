import { factories } from '@strapi/strapi';

// Editing stays in Content Manager; the website only needs the public list.
export default factories.createCoreRouter('api::site-contact.site-contact', {
  only: ['find'],
});
