import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const releases = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/music' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string(),
      artists: z.array(z.string()).min(1),
      roles: z.array(z.string()),
      links: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
      types: z.array(z.string()),
      img: image(),
    }),
});

const works = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string(),
      summary: z.string(),
      url: z.url(),
      note: z.string(),
      about: z.array(z.string().trim().min(1)).min(1).optional(),
      img: image(),
      alt: z.string(),
      cardImg: image().optional(),
      cardAlt: z.string().trim().min(1).optional(),
      youtube: z
        .string()
        .regex(/^[\w-]{11}$/, 'Use the 11-character video ID, not the URL')
        .optional(),
      credits: z.array(
        z.object({
          role: z.string(),
          name: z.string(),
          url: z.url().optional(),
        }),
      ),
    })
    .superRefine((work, ctx) => {
      if (work.cardImg && !work.cardAlt) {
        ctx.addIssue({
          code: 'custom',
          message: 'Provide cardAlt when cardImg is set',
          path: ['cardAlt'],
        });
      }
      if (!work.cardImg && work.cardAlt) {
        ctx.addIssue({
          code: 'custom',
          message: 'Remove cardAlt when cardImg is not set',
          path: ['cardImg'],
        });
      }
    }),
});

export const collections = { releases, works };
