import { getCollection } from 'astro:content';
import { postPath, type Lang } from '../i18n/routes';

/** Posts available in a language, newest first. */
export async function postsFor(lang: Lang) {
  const posts = await getCollection('posts');
  return posts
    .flatMap((post) => {
      const translation = post.data[lang];
      if (!translation) return [];
      const alternates: Partial<Record<Lang, string>> = {};
      if (post.data.en) alternates.en = postPath('en', post.data.en.slug);
      if (post.data.pt) alternates.pt = postPath('pt', post.data.pt.slug);
      return [
        {
          ...translation,
          date: post.data.date,
          cover: post.data.cover,
          alternates,
          href: postPath(lang, translation.slug),
        },
      ];
    })
    .sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export type Post = Awaited<ReturnType<typeof postsFor>>[number];

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' });
