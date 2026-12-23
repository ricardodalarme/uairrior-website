---
name: add-post
description: Publish a blog post on the Uai!rrior site, in English, Portuguese or both. Use for competition reports and news.
---

1. Put images in `src/assets/images/posts/`, named `<post>-1.webp`, `<post>-2.webp`, at most 1920px wide.
2. Create `src/content/posts/<id>.json`:

```json
{
  "date": "2027-03-01",
  "cover": "../../assets/images/posts/example-1.webp",
  "en": {
    "slug": "example-post",
    "title": "Example post",
    "excerpt": "One sentence shown in the blog list and in search results.",
    "body": [
      { "type": "paragraph", "text": "Text with a [link](https://www.youtube.com/) and **bold**." },
      { "type": "heading", "level": 2, "text": "A section" },
      { "type": "image", "src": "../../assets/images/posts/example-1.webp", "alt": "What the photo shows" },
      { "type": "video", "youtubeId": "sUcruTsOyXc" }
    ]
  }
}
```

Add a `pt` object with the same fields for Portuguese. The English address is `/<slug>/`, the Portuguese one
`/pt/<slug>/`. A slug must not match an existing page such as `about` or `robots`. Remove `cover` if there is no image.

3. A link to a new domain fails the build until it is added to the allowlist in `scripts/check-site.mjs`.
4. Run the `verify-before-commit` skill and look at the post and the blog list.
