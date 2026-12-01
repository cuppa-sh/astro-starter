import { cuppaArticlesLoader, cuppaPagesLoader } from '@cuppa-ai/astro';
import { defineCollection } from 'astro:content';

export const collections = {
  articles: defineCollection({ loader: cuppaArticlesLoader() }),
  pages: defineCollection({ loader: cuppaPagesLoader() }),
};
