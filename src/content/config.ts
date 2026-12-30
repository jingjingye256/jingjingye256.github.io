import { defineCollection, z } from 'astro:content';

// 每篇文章 = src/content/posts/ 下一个 .md，frontmatter 字段就是下面这些
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    cat: z.string(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string()
  })
});

export const collections = { posts };
