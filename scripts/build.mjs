import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { person } from '../content/person.mjs';
import { projects } from '../content/projects.mjs';
import { home, work, about, contact, study, notFound } from '../src/pages.mjs';
import { layout } from '../src/layout.mjs';
import { origin, workPath, imageSources } from '../src/site.mjs';
import { icons, preview } from '../src/preview.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const slugs = new Set();
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.slug) || slugs.has(p.slug))
    throw new Error('Invalid or duplicate project path ' + p.slug);
  slugs.add(p.slug);
  if (!p.images.length || !p.sections.length) throw new Error('Missing case study for ' + p.slug);
}

const pages = [
  {
    route: '/',
    shortTitle: 'Adithyan H.',
    shareLine: 'Software & circuits.',
    title: 'Adithyan H (Adithyen) — Software & circuits',
    description:
      'Adithyan H, also known as Adithyen, is a computer science student in Kerala building campus software, civic apps and embedded electronics. Explore selected projects and open-source work.',
    body: home(projects, person),
    photo: 'intellisense',
  },
  {
    route: '/work/',
    shortTitle: 'The work.',
    shareLine: 'Projects by Adithyan H',
    title: 'Projects and case studies — Adithyan H',
    description:
      'Explore Adithyan H’s software and electronics projects, including Nivara, VibeVenue and VitalGuard, with source code, screenshots, demos and releases.',
    body: work(projects),
    photo: 'vibevenue',
  },
  {
    route: '/about/',
    shortTitle: 'About me.',
    shareLine: 'Adithyan H',
    title: 'About Adithyan H — Education, community and recognition',
    description:
      'Meet Adithyan H, a computer science student at SCTCE. Read about Hack The Stack 2.0, VitalGuard, open-source contributions and student organisations in Kerala.',
    body: about(person),
    photo: 'vitalguard',
  },
  {
    route: '/contact/',
    shortTitle: 'Get in touch.',
    shareLine: 'Adithyan H',
    title: 'Contact Adithyan H — Adithyen',
    description:
      'Contact Adithyan H by email or find Adithyen on GitHub, LinkedIn, Instagram and developer communities.',
    body: contact(person),
    photo: 'nivara',
  },
  ...projects.map((p) => ({
    route: workPath(p),
    project: p,
    shortTitle: p.title,
    title: p.title + ' — ' + p.discipline + ' · Adithyan H',
    description: p.summary,
    body: study(p, projects),
  })),
];

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });
for (const img of projects.flatMap((p) => p.images)) {
  const variants = imageSources(img).filter((v) => v.src !== img.src);
  await Promise.all(
    variants.map(({ width, src }) =>
      sharp('public' + img.src)
        .resize({ width })
        .webp({ quality: 82 })
        .toFile('dist' + src),
    ),
  );
}
await mkdir('dist/fonts', { recursive: true });
await mkdir('dist/share', { recursive: true });
const sans = 'node_modules/@fontsource-variable/dm-sans/';
const serif = 'node_modules/@fontsource/instrument-serif/';
await cp(sans + 'files/dm-sans-latin-wght-normal.woff2', 'dist/fonts/dm-sans.woff2');
await cp(serif + 'files/instrument-serif-latin-400-normal.woff2', 'dist/fonts/instrument-regular.woff2');
await cp(serif + 'files/instrument-serif-latin-400-italic.woff2', 'dist/fonts/instrument-italic.woff2');
await cp(sans + 'LICENSE', 'dist/fonts/dm-sans-LICENSE.txt');
await cp(serif + 'LICENSE', 'dist/fonts/instrument-serif-LICENSE.txt');
await writeFile('dist/favicon.svg', await icons());
for (const page of pages) {
  page.preview = '/share/' + (page.project?.slug || page.route.split('/')[1] || 'index') + '.jpg';
  const source = page.project || projects.find((p) => p.slug === page.photo);
  const photo = page.route === '/about/' && person.portrait ? person.portrait : source.images[0];
  await preview(page, photo);
  await mkdir('dist' + page.route, { recursive: true });
  await writeFile('dist' + page.route + 'index.html', layout(page, person));
}

await writeFile(
  'dist/404.html',
  layout(
    {
      route: '/404.html',
      title: 'Page missing — Adithyan H',
      description: 'Find your way back to Adithyan H’s portfolio.',
      body: notFound(),
      missing: true,
      errorBase: process.env.SITE_BASE_PATH || '/',
    },
    person,
  ),
);
const entries = pages.map((p) => '  <url><loc>' + origin + p.route + '</loc></url>').join('\n');
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries +
    '\n</urlset>\n',
);
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
console.log('Generated ' + pages.length + ' pages and share images, plus the custom 404.');
