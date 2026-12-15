import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: 'Blog du Cabinet Samuel Glaumé — droit du travail & droit social',
    description:
      "Analyses de décisions de justice et conseils pratiques en droit social pour les PME/PMI, DRH et cadres d'Île-de-France.",
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
    })),
    customData: '<language>fr-FR</language>',
  });
}
