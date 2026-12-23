export const languages = ['en', 'pt'] as const;
export type Lang = (typeof languages)[number];

export const routes = {
  home: { en: '/', pt: '/pt/' },
  robots: { en: '/robots/', pt: '/pt/robos/' },
  members: { en: '/members/', pt: '/pt/membros/' },
  about: { en: '/about/', pt: '/pt/sobre/' },
  electronics: { en: '/electronics/', pt: '/pt/eletronica/' },
  blog: { en: '/blog/', pt: '/pt/blog/' },
} satisfies Record<string, Record<Lang, string>>;

export const postPath = (lang: Lang, slug: string) => (lang === 'en' ? `/${slug}/` : `/pt/${slug}/`);
export const robotPath = (lang: Lang, id: string) => `${routes.robots[lang]}${id}/`;
