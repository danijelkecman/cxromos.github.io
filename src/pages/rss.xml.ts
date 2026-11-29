import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (await getCollection('insights')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'CxRomos, LLC - Insights',
    description:
      'Technical notes from CxRomos, LLC on aerospace and satellite intelligence, risk and financial systems, markets, IoT, telemetry, graph routing, and real-time operations.',
    site: context.site ?? 'https://cxromos.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/insights/${post.id}`
    }))
  });
}
