// Fails the build on spam, on links to domains we do not know, and on broken internal links or images.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const site = 'uairrior.com.br';

// Add a domain here only after checking that the link is intentional. Subdomains are included.
const allowedDomains = [
  site,
  'schema.org',
  'w3.org',
  'sitemaps.org',
  'google.com/schemas',
  'youtube.com',
  'youtube-nocookie.com',
  'instagram.com',
  'facebook.com',
  'linkedin.com',
  'wa.me',
  'api.web3forms.com',
  'robocore.net',
  'battlebots.com',
  'unifei.edu.br',
  // Suppliers named in the team's own posts.
  'dardi.com.br',
  'hvex.com.br',
];
const spam = [
  /\bcrack(ed|eado|eada)?\b/i,
  /\bkeygen\b/i,
  /\bproduct[ -]?keys?\b/i,
  /\bserial[ -]?keys?\b/i,
  /\bchave de (produto|ativação)\b/i,
  /\bkms(pico|auto)\b/i,
  /\bactivator\b/i,
  /\bcasino\b/i,
  /\bviagra\b/i,
  /\bslot gacor\b/i,
  /\bpharmacy\b/i,
];

const files = readdirSync(dist, { recursive: true })
  .map(String)
  .filter((file) => statSync(path.join(dist, file)).isFile());
// Literal sources of the redirect rules in .htaccess, so links to them are not reported as broken.
const redirects = [
  ...readFileSync(path.join(dist, '.htaccess'), 'utf8').matchAll(/^RedirectMatch \d+ "\^(.*)\$"/gm),
].map(([, source]) => source.replaceAll('\\', ''));
const problems = [];

const isAllowed = (url) => {
  const host = url.hostname.replace(/^www\./, '');
  return allowedDomains.some((domain) => host === domain || host.endsWith(`.${domain}`));
};

const exists = (pathname) => {
  const target = path.join(dist, decodeURIComponent(pathname));
  return (
    redirects.includes(pathname) ||
    (pathname.endsWith('/') ? existsSync(path.join(target, 'index.html')) : existsSync(target))
  );
};

for (const file of files.filter((name) => /\.(html|xml|txt|js|css)$/.test(name))) {
  const content = readFileSync(path.join(dist, file), 'utf8');
  const isPage = file.endsWith('.html');

  if (!file.endsWith('.js')) {
    for (const pattern of spam) {
      const match = content.match(pattern);
      if (match) problems.push(`${file}: spam term "${match[0]}"`);
    }
  }

  for (const [found] of content.matchAll(/https?:\/\/[^\s"'<>);\\]+/g)) {
    // Script bundles contain namespace and documentation URLs that are never requested.
    if (file.endsWith('.js')) continue;
    const url = URL.parse(found);
    if (url && !isAllowed(url) && url.hostname !== 'www.google.com') problems.push(`${file}: unknown domain ${found}`);
  }

  if (!isPage) continue;
  const ids = new Set([...content.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, attribute, value] of content.matchAll(/\s(href|src|srcset|action)="([^"]*)"/g)) {
    const targets = attribute === 'srcset' ? value.split(',').map((part) => part.trim().split(' ')[0]) : [value];
    for (const target of targets) {
      const url = URL.parse(target.replaceAll('&#38;', '&').replaceAll('&amp;', '&'), `https://${site}/`);
      if (!url || !/^https?:$/.test(url.protocol)) continue;
      if (target.startsWith('#')) {
        if (target.length > 1 && !ids.has(target.slice(1))) problems.push(`${file}: missing anchor ${target}`);
      } else if (url.hostname !== site) {
        if (!isAllowed(url)) problems.push(`${file}: unknown domain ${target}`);
      } else if (!exists(url.pathname)) {
        problems.push(`${file}: broken ${attribute} ${target}`);
      }
    }
  }
}

if (problems.length > 0) {
  console.error([...new Set(problems)].join('\n'));
  console.error(`\n${new Set(problems).size} problem(s) found.`);
  process.exit(1);
}
console.log(`Site check passed (${files.length} files).`);
