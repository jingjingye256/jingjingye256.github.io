import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, postSlug } from '../data/site';

export async function GET(context) {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  return rss({
    title: `${SITE.name} · 个人博客`,
    description: SITE.description,
    site: context.site,
    customData: '<language>zh-CN</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: `/posts/${postSlug(post.id)}/`
    }))
  });
}
