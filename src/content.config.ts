import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Gear pages: one Markdown file per piece of gear (or gear category).
const gear = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gear' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(),
      linkText: z.string(),
      thumbnail: image(),
      thumbnailAlt: z.string(),
      photos: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
    }),
});

// Studio rooms. Set page: false for a room that only appears on the Studios overview.
const rooms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/rooms' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      heading: z.string(),
      order: z.number(),
      summary: z.string(),
      page: z.boolean().default(true),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

// Merch. Paste the Stripe Payment Link into stripeLink to turn on the Buy button.
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      price: z.number(),
      order: z.number().default(1),
      sizes: z.array(z.string()).default([]),
      soldOut: z.array(z.string()).default([]),
      stripeLink: z.string().default(''),
      available: z.boolean().default(true),
      photos: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      description: z.string(),
    }),
});

// Testimonials shown on the homepage.
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().default(1),
      photo: image().optional(),
      photoAlt: z.string().default(''),
    }),
});

// Music players for the "Recorded at Oak Street" page. Add entries to src/content/music.json.
const music = defineCollection({
  loader: file('./src/content/music.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    artist: z.string(),
    url: z.string().url(),
    note: z.string().optional(),
  }),
});

export const collections = { gear, rooms, products, testimonials, music };
