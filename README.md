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

## Deploy to KingHost

Every push to `main` is checked, built and uploaded over FTPS by `.github/workflows/ci.yml`. Set these in the
repository's Actions settings:

| Kind     | Name                   | Value                                                               |
| -------- | ---------------------- | ------------------------------------------------------------------- |
| Secret   | `FTP_USERNAME`         | FTP user from the KingHost panel                                    |
| Secret   | `FTP_PASSWORD`         | FTP password                                                        |
| Variable | `FTP_SERVER_DIR`       | Target folder ending in `/`. The deploy is skipped while it's empty |
| Variable | `PUBLIC_WEB3FORMS_KEY` | Optional, turns on the contact form                                 |

The upload only removes files that an earlier upload created. Anything else in the folder stays there.

`public/.htaccess` keeps old addresses working and sets the security headers. `astro preview` ignores it.
