import { arrow, brand, escape, mark, origin, relativeLinks } from './site.mjs';

const nav = [
  ['Work', '/work/'],
  ['About', '/about/'],
  ['Contact', '/contact/'],
];
const identityId = origin + '/#person';

function structuredData(page, person) {
  const url = origin + page.route;
  const graph = [
    {
      '@type': 'WebSite',
      '@id': origin + '/#site',
      url: origin + '/',
      name: 'Adithyen',
      author: { '@id': identityId },
    },
    {
      '@type': 'Person',
      '@id': identityId,
      name: brand,
      alternateName: person.handle,
      url: origin + '/',
      sameAs: person.profiles.filter((p) => p.url && !/mailto:|t\.me\//.test(p.url)).map((p) => p.url),
      ...(person.portrait?.src && { image: origin + person.portrait.src }),
      ...(page.route === '/about/' && { award: person.recognition.map((item) => item.title) }),
      ...(person.education?.institution && {
        affiliation: { '@type': 'CollegeOrUniversity', name: person.education.institution },
      }),
    },
    {
      '@type': page.route === '/about/' ? 'ProfilePage' : 'WebPage',
      '@id': url + '#page',
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': origin + '/#site' },
      about: { '@id': identityId },
      mainEntity: { '@id': page.project ? url + '#project' : identityId },
    },
  ];
  if (page.project) {
    const p = page.project;
    const repo = p.links.find((link) => /^https:\/\/github\.com\/[^/]+\/[^/#?]+\/?$/.test(link.url));
    graph.push({
      '@type': repo ? 'SoftwareSourceCode' : 'CreativeWork',
      '@id': url + '#project',
      name: p.title,
      description: p.summary,
      url,
      ...(repo && { codeRepository: repo.url }),
      ...(p.images[0] && { image: origin + p.images[0].src }),
      ...(/solo|independent/i.test(p.role)
        ? { author: { '@id': identityId } }
        : { contributor: { '@id': identityId } }),
    });
  }
  if (page.route !== '/') {
    const trail = [
      ['Home', '/'],
      ...(page.project ? [['Work', '/work/']] : []),
      [page.shortTitle, page.route],
    ];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: origin + path,
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

export function layout(page, person) {
  const { route, title, description, preview, body, missing } = page;
  const url = origin + route;
  const links = nav
    .map(
      ([name, path]) =>
        `<a href="${path}"${route === path ? ' aria-current="page"' : route.startsWith(path) ? ' class="in-section"' : ''}>${name}${name === 'Contact' ? '<span class="contact-dot" aria-hidden="true"></span>' : ''}</a>`,
    )
    .join('');
  const social = person.profiles
    .filter((p) => ['GitHub', 'LinkedIn'].includes(p.name) && p.url)
    .map((p) => `<a href="${escape(p.url)}">${escape(p.name)} ${arrow()}</a>`)
    .join('');
  const footer = `<footer class="site-footer wrap"><div class="foot-identity">${mark}<span>${escape(person.name)} <span class="muted">/ ${escape(person.handle)}</span></span></div><div>${social}<a href="#top">Top ${arrow('↑')}</a></div></footer>`;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#f8f7f2">
${missing ? '<meta name="robots" content="noindex,follow">' : `<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Adithyen"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}${preview}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(page.shortTitle)} — Adithyan H, portfolio"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${origin}${preview}"><script type="application/ld+json">${structuredData(page, person)}</script>`}
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/fonts/instrument-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
${route === '/' ? '<link rel="preload" href="/fonts/instrument-italic.woff2" as="font" type="font/woff2" crossorigin>' : ''}
<link rel="stylesheet" href="/site.css"><script type="module" src="/site.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a><header class="site-header wrap"><a class="wordmark" href="/" aria-label="Adithyen home">${mark}<span>adithyen<span class="brand-stop">.</span></span></a><nav aria-label="Main navigation">${links}</nav></header>
<main id="main" tabindex="-1">${body}</main>${footer}</body></html>`;
  // A 404 can be served from any missing path. Resolve its assets from a known base.
  return missing
    ? relativeLinks(html, '/').replace('<head>', `<head><base href="${escape(page.errorBase)}">`)
    : relativeLinks(html, route);
}
