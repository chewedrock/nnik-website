// one file per project in src/content/work/<slug>.json; the file name is the page address (nikhilnagaraj.in/works/<slug>)
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/work' }),
});

export const collections = { work };
