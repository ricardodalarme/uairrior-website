import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.object({ en: z.string().min(1), pt: z.string().min(1) });

const blocks = ({ image }: SchemaContext) =>
  z.array(
    z.discriminatedUnion('type', [
      z.strictObject({ type: z.literal('paragraph'), text: z.string().min(1) }),
      z.strictObject({ type: z.literal('heading'), level: z.union([z.literal(2), z.literal(3)]), text: z.string() }),
      z.strictObject({ type: z.literal('list'), items: z.array(z.string()).min(1) }),
      z.strictObject({ type: z.literal('image'), src: image(), alt: z.string(), caption: z.string().optional() }),
      z.strictObject({ type: z.literal('video'), youtubeId: z.string().regex(/^[\w-]{11}$/) }),
    ]),
  );

const json = (name: string) => glob({ pattern: '*.json', base: `./src/content/${name}` });

export const collections = {
  robots: defineCollection({
    loader: json('robots'),
    schema: (context) =>
      z.strictObject({
        name: z.string(),
        group: z.enum(['combat', 'hockey', 'autonomous', 'retired']),
        order: z.number(),
        hasPage: z.boolean(),
        weightClass: text.optional(),
        year: z.string().optional(),
        category: text.optional(),
        type: text.optional(),
        photo: context.image().optional(),
        hero: context.image().optional(),
        videos: z.array(z.url()).default([]),
        story: z.object({ en: blocks(context), pt: blocks(context) }).optional(),
        achievements: z
          .array(z.strictObject({ year: z.string(), competition: z.string(), position: z.string() }))
          .default([]),
      }),
  }),
  members: defineCollection({
    loader: json('members'),
    schema: ({ image }) =>
      z.strictObject({
        name: z.string().optional(),
        area: z.enum(['management', 'electronics', 'mechanics']),
        joined: z.number().int(),
        order: z.number(),
        photo: image().optional(),
      }),
  }),
  boards: defineCollection({
    loader: json('boards'),
    schema: (context) =>
      z.strictObject({
        name: z.string(),
        order: z.number(),
        year: z.string().optional(),
        body: z.object({ en: blocks(context), pt: blocks(context) }),
      }),
  }),
  posts: defineCollection({
    loader: json('posts'),
    schema: (context) => {
      const translation = z.strictObject({
        slug: z.string(),
        title: z.string(),
        excerpt: z.string(),
        body: blocks(context),
      });
      return z
        .strictObject({
          date: z.coerce.date(),
          cover: context.image().optional(),
          en: translation.optional(),
          pt: translation.optional(),
        })
        .refine((post) => post.en || post.pt, 'A post needs at least one language');
    },
  }),
  pages: defineCollection({
    loader: json('pages'),
    schema: (context) =>
      z.strictObject({
        en: z.strictObject({ title: z.string(), description: z.string(), body: blocks(context) }),
        pt: z.strictObject({ title: z.string(), description: z.string(), body: blocks(context) }),
      }),
  }),
};
