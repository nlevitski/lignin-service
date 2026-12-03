import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::site-articles-page.site-articles-page', {
  only: ['find'],
});
