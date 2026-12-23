# Uai!rrior website

The website of Uai!rrior, the robotics team of UNIFEI. Built with [Astro](https://docs.astro.build) as a static site.

## Set up

You need [Bun](https://bun.sh) and Node.js 22.23.4 or newer.

```sh
bun install
cp .env.example .env   # optional, see "Contact form"
bun run dev
```

Open http://localhost:4321. To change content, see [AGENTS.md](AGENTS.md) and the guides in `.agents/skills/`.

## Contact form

Create a free access key at [web3forms.com](https://web3forms.com) with the team's e-mail address and set it as
`PUBLIC_WEB3FORMS_KEY`. The key is visible in the page by design. Without it, the site shows an e-mail link.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare, create a Pages project connected to the repository.
3. Build command: `bun run build`. Output directory: `dist`.
4. Add the environment variables `PUBLIC_WEB3FORMS_KEY` and `NODE_VERSION` = `24`.
5. Check the preview URL: both languages, the contact form and an old address such as `/robos/`.
6. Only then point the domain to the project.

`public/_redirects` keeps old addresses working and `public/_headers` sets the security headers. `astro preview`
ignores both; to try them locally, run `bunx wrangler pages dev dist` after building.

Free plan limits to keep in mind: 20,000 files per site and 25 MiB per file.
