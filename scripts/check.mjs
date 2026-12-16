import { readdir, readFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const output = new URL('../dist/', import.meta.url);
const origin = 'https://adithyen.xyz';
const files = new Set();
const pages = new Map();
const ids = new Map();
const failures = new Set();
const external = new Set();
const previews = new Set();
const titles = new Map();
const descriptions = new Map();

async function walk(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) await walk(new URL(entry.name + '/', directory), name + '/');
    else if (entry.isFile()) files.add(name);
  }
}

function attrs(tag) {
  const out = {};
  for (const attr of tag.matchAll(/\s+([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    out[attr[1].toLowerCase()] = (attr[2] ?? attr[3] ?? attr[4]).replaceAll('&amp;', '&');
  }
  return out;
}

function check(ok, message) {
  if (!ok) failures.add(message);
}

function unique(map, value, what, route) {
  check(value && !map.has(value), `${route}: empty or repeated ${what} (${map.get(value) ?? ''})`);
  if (value) map.set(value, route);
}

function validateLink(raw, route, fragment = true) {
  if (!raw) {
    failures.add(`${route}: empty link or asset URL`);
    return;
  }
  let url;
  try {
    url = new URL(raw, origin + route);
  } catch {
    failures.add(`${route}: invalid URL ${raw}`);
    return;
  }
  if (['mailto:', 'tel:', 'data:'].includes(url.protocol)) return;
  if (url.origin !== origin) {
    check(url.protocol === 'https:', `${route}: unexpected URL protocol in ${raw}`);
    if (url.protocol === 'https:') external.add(url.href);
    return;
  }
  const path = decodeURIComponent(url.pathname.slice(1));
  const index = posix.join(path, 'index.html');
  const file = files.has(path) ? path : index;
  check(files.has(file), `${route}: missing local target ${raw}`);
  if (fragment && url.hash && pages.has(file)) {
    check(ids.get(file).has(decodeURIComponent(url.hash.slice(1))), `${route}: missing fragment ${raw}`);
  }
}

await walk(output);
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(new URL(file, output), 'utf8');
  // Ownership-verification documents are intentionally single-line provider files.
  if (/^google[a-f\d]+\.html$/i.test(file) && html.trim().startsWith('google-site-verification:')) continue;
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  const tags = [...html.matchAll(/<(?![!/])([a-z][\w-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)].map((m) => ({
    tag: m[1].toLowerCase(),
    ...attrs(m[0]),
  }));
  pages.set(file, { html, route, tags });
  const allIds = tags.filter((t) => t.id).map((t) => t.id);
  ids.set(file, new Set(allIds));
  check(allIds.length === ids.get(file).size, `${route}: duplicate HTML id`);
}

const expectedSitemap = new Set();
for (const { html, route, tags } of pages.values()) {
  const meta = new Map(tags.filter((t) => t.tag === 'meta').map((t) => [t.property ?? t.name, t.content]));
  const canonical = tags.find((t) => t.tag === 'link' && t.rel === 'canonical')?.href;
  const notFound = route === '/404.html';
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  unique(titles, title, 'title', route);
  check(tags.find((t) => t.tag === 'html')?.lang, `${route}: missing document language`);
  check(tags.filter((t) => t.tag === 'h1').length === 1, `${route}: expected one H1`);
  check(
    tags.some((t) => t.tag === 'main'),
    `${route}: missing main landmark`,
  );
  check(meta.get('viewport')?.includes('width=device-width'), `${route}: missing device viewport`);
  if (notFound) {
    check(meta.get('robots')?.includes('noindex'), '404.html: expected noindex');
  } else {
    expectedSitemap.add(origin + route);
    unique(descriptions, meta.get('description')?.trim(), 'meta description', route);
    check(canonical === origin + route, `${route}: unexpected canonical ${canonical}`);
    check(!meta.get('robots')?.includes('noindex'), `${route}: page excluded from indexing`);
    for (const key of ['og:title', 'og:description', 'og:image', 'og:type', 'twitter:card']) {
      check(meta.get(key)?.trim(), `${route}: missing ${key}`);
    }
    check(meta.get('og:url') === canonical, `${route}: sharing URL differs from canonical`);
    const image = meta.get('og:image');
    if (image) {
      check(image.startsWith(origin + '/'), `${route}: expected a first-party social preview URL`);
      validateLink(image, route);
      if (image.startsWith(origin + '/')) previews.add(new URL(image).pathname.slice(1));
    }
    const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(
      (m) => attrs(' ' + m[1]).type === 'application/ld+json',
    );
    check(blocks.length > 0, `${route}: missing JSON-LD`);
    for (const [, , value] of blocks) {
      try {
        const data = JSON.parse(value);
        check(data['@context'] === 'https://schema.org', `${route}: unexpected JSON-LD vocabulary`);
        const entities = data['@graph'] ?? [data];
        check(
          entities.length > 0 && entities.every((entity) => entity['@type']),
          `${route}: untyped JSON-LD entity`,
        );
      } catch (error) {
        failures.add(`${route}: ${error.message}`);
      }
    }
  }
  for (const t of tags) {
    if (t.tag === 'img') check(Object.hasOwn(t, 'alt'), `${route}: missing alt on ${t.src}`);
    for (const key of ['href', 'src', 'poster']) {
      if (Object.hasOwn(t, key)) validateLink(t[key], route, t.tag === 'a');
    }
    if (t.srcset) {
      for (const candidate of t.srcset.split(',')) validateLink(candidate.trim().split(/\s+/)[0], route);
    }
  }
}

for (const file of files) {
  if (!file.endsWith('.css')) continue;
  const css = await readFile(new URL(file, output), 'utf8');
  for (const m of css.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g)) validateLink(m[1].trim(), '/' + file);
}

for (const image of previews) {
  if (!files.has(image)) continue;
  const { format, width, height } = await sharp(fileURLToPath(new URL(image, output))).metadata();
  check(
    ['jpeg', 'png'].includes(format) && width >= 1000 && height >= 500,
    `Unexpected social preview format or size: ${image}`,
  );
}

for (const required of ['index.html', '404.html', 'robots.txt', 'sitemap.xml'])
  check(files.has(required), `Missing ${required}`);
if (files.has('robots.txt')) {
  const robots = await readFile(new URL('robots.txt', output), 'utf8');
  check(
    /^Sitemap:\s*https:\/\/adithyen\.xyz\/sitemap\.xml\s*$/im.test(robots),
    'robots.txt: missing canonical sitemap',
  );
  check(!/^Disallow:\s*\/\s*$/im.test(robots), 'robots.txt: site-wide disallow');
}
if (files.has('sitemap.xml')) {
  const xml = await readFile(new URL('sitemap.xml', output), 'utf8');
  const entries = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
  const listed = new Set(entries);
  check(listed.size === entries.length, 'sitemap.xml: duplicate URL');
  for (const url of listed) check(expectedSitemap.has(url), `sitemap.xml: unexpected URL ${url}`);
  for (const url of expectedSitemap) check(listed.has(url), `sitemap.xml: missing URL ${url}`);
}

if (failures.size) {
  console.error([...failures].join('\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${pages.size} pages, ${files.size} files, ${previews.size} social previews and ${expectedSitemap.size} sitemap entries.`,
  );
}
if (process.argv.includes('--list-external')) console.log([...external].sort().join('\n'));
if (process.argv.includes('--online')) {
  const pending = [...external].sort();
  let reachable = 0;
  const inconclusive = [];
  const broken = [];
  async function worker() {
    while (pending.length) {
      const url = pending.shift();
      try {
        // Request headers first to avoid fetching large downloadable release assets.
        let response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20000) });
        if (!response.ok) {
          response = await fetch(url, { signal: AbortSignal.timeout(20000) });
          await response.body?.cancel();
        }
        if (response.status === 404 || response.status === 410) broken.push(`${response.status} ${url}`);
        else if (!response.ok) inconclusive.push(`${response.status} ${url}`);
        else if (/\/(login|authwall|challenge)(\/|\?|$)/i.test(response.url))
          inconclusive.push(`sign-in ${url}`);
        else reachable++;
      } catch (error) {
        inconclusive.push(`${error.cause?.code ?? error.message} ${url}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, pending.length) }, worker));
  console.log(
    `External HTTP checks: ${reachable} reachable, ${broken.length} missing, ${inconclusive.length} require manual verification.`,
  );
  if (inconclusive.length) console.log(inconclusive.sort().join('\n'));
  if (broken.length) {
    console.error(broken.sort().join('\n'));
    process.exitCode = 1;
  }
}
