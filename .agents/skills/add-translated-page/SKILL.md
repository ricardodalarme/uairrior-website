---
name: add-translated-page
description: Add a new page that exists in English and Portuguese to the Uai!rrior site, for example a sponsors or recruitment page.
---

1. Add both URLs to `routes` in `src/i18n/routes.ts`, for example `join: { en: '/join/', pt: '/pt/participe/' }`.
2. Create `src/views/Join.astro`:

```astro
---
import PageTitle from '../components/PageTitle.astro';
import { routes, type Lang } from '../i18n/routes';
import Base from '../layouts/Base.astro';

const { lang } = Astro.props as { lang: Lang };
const text = {
  en: { title: 'Join us', description: 'How to join Uai!rrior.', body: 'Selection opens every year.' },
  pt: { title: 'Participe', description: 'Como entrar na Uai!rrior.', body: 'A seleção abre todos os anos.' },
}[lang];
---

<Base lang={lang} title={text.title} description={text.description} alternates={routes.join}>
  <PageTitle title={text.title} />
  <div class="container prose">
    <p>{text.body}</p>
  </div>
</Base>
```

3. Create `src/pages/join.astro` and `src/pages/pt/participe.astro`, each importing the view and passing `lang`
   (see `src/pages/blog.astro`).
4. To show it in the menu, add the key to `nav` in both languages in `src/i18n/ui.ts` and to the list in
   `src/components/Header.astro`.
5. Run the `verify-before-commit` skill and check that the language switch goes from one page to the other.
