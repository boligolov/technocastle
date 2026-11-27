import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Who translated a story or book; LLM translations get a badge instead of a credit in JSON-LD. */
const translator = z.object({
  name: z.string(),
  type: z.enum(['human', 'llm']),
  email: z.email().optional(),
});

const latest = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/latest' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: image().optional(),
    link: z.string(),
    lang: z.enum(['ru', 'pl', 'en']),
    date: z.coerce.date(),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: image().optional(),
    epigraph: z.string().optional(),
    epigraphAuthor: z.string().optional(),
    lang: z.enum(['ru', 'pl', 'en']),
    date: z.coerce.date(),
    location: z.string().optional(),
    storySlug: z.string(),
    translator: translator.optional(),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    readMore: z.string().optional(),
    genre: z.string(),
    cover: image(),
    ageRating: z.string().optional(),
    status: z.enum(['published', 'in-progress']),
    year: z.number(),
    lang: z.enum(['ru', 'pl', 'en']),
    bookSlug: z.string(),
    chapters: z.array(z.object({
      id: z.string(),
      title: z.string(),
    })),
    translator: translator.optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: image().optional(),
    lang: z.enum(['ru', 'pl', 'en']),
    date: z.coerce.date(),
    projectSlug: z.string(),
    status: z.enum(['active', 'archived', 'planned']).optional(),
    url: z.string().optional(),
  }),
});

export const collections = { latest, stories, books, projects };
