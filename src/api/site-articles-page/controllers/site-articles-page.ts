import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::site-articles-page.site-articles-page', () => ({
  async find(ctx) {
    ctx.query.status = 'published';
    return super.find(ctx);
  },
}));
