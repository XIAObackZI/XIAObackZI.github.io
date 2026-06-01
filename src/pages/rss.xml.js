import rss from '@astrojs/rss';
import { getPublishedWriting } from '../lib/content';

export async function GET(context) {
  const posts = await getPublishedWriting();

  return rss({
    title: 'AAA',
    description: 'Projects, tools, writing, and notes.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/writing/${post.slug}/`
    }))
  });
}
