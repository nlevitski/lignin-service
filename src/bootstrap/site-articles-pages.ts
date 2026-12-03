import { isDeepStrictEqual } from 'node:util';
import type { Core } from '@strapi/strapi';

const uid = 'api::site-articles-page.site-articles-page' as const;
const sites = ['lignin.by', 'ligninsorbent.ru'] as const;
type Site = (typeof sites)[number];

async function loadLegacyPages(strapi: Core.Strapi) {
  const legacy = strapi.documents('api::articles-page.articles-page');
  const populate = { seo: { populate: { metaImage: true, openGraph: { populate: { ogImage: true } } } } } as const;
  const published = await legacy.findFirst({ status: 'published', populate });
  const draft = await legacy.findFirst({ status: 'draft', populate });
  return { published, draft };
}

type LegacyPage = NonNullable<Awaited<ReturnType<typeof loadLegacyPages>>['published']>;

function copyPage(page: LegacyPage, site: Site) {
  const url = `https://${site}/articles`;
  const { seo } = page;
  const { openGraph } = seo ?? {};
  return {
    site,
    title: page.title,
    seo: seo ? {
      metaTitle: seo.metaTitle,
      metaDescription: seo.metaDescription,
      keywords: seo.keywords,
      metaRobots: seo.metaRobots,
      metaViewport: seo.metaViewport,
      structuredData: seo.structuredData,
      canonicalURL: url,
      metaImage: seo.metaImage?.id ?? null,
      openGraph: openGraph ? {
        ogTitle: openGraph.ogTitle,
        ogDescription: openGraph.ogDescription,
        ogType: openGraph.ogType,
        ogUrl: url,
        ogImage: openGraph.ogImage?.id ?? null,
      } : null,
    } : null,
  };
}

export async function initializeSiteArticlesPages(strapi: Core.Strapi) {
  const migration = strapi.store({ type: 'core', name: 'site-articles-pages' });
  if (await migration.get({ key: 'initialized' })) return;

  await strapi.db.transaction(async () => {
    const { published, draft } = await loadLegacyPages(strapi);
    const source = published ?? draft;
    const pages = strapi.documents(uid);
    if (source) {
      for (const site of sites) {
        const filters = { site };
        const existing = await pages.findFirst({ filters, status: 'draft' })
          ?? await pages.findFirst({ filters, status: 'published' });
        if (existing) continue;

        const data = copyPage(source, site);
        const entry = await pages.create({ data, status: published ? 'published' : 'draft' });
        if (published && draft) {
          const draftData = copyPage(draft, site);
          if (!isDeepStrictEqual(data, draftData)) {
            await pages.update({ documentId: entry.documentId, data: draftData, status: 'draft' });
          }
        }
      }
    }

    const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
      where: { type: 'public' },
    });
    if (!publicRole) throw new Error('Cannot initialize site articles pages: Public role is missing');

    const permissions = strapi.db.query('plugin::users-permissions.permission');
    const action = `${uid}.find`;
    const permission = await permissions.findOne({ where: { action, role: publicRole.id } });
    if (!permission) await permissions.create({ data: { action, role: publicRole.id } });

    await migration.set({ key: 'initialized', value: true });
  });
  strapi.log.info('Site articles pages initialized');
}
