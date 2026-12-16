import { arrow, benchSlugs, escape as e, external, featuredSlugs, imageSources, workPath } from './site.mjs';

const count = (i) => String(i).padStart(2, '0');
const button = (url, label, symbol = '→') =>
  `<a class="button" href="${e(url)}">${e(label)}${arrow(symbol)}</a>`;
const textLink = (url, label, symbol = '→') =>
  `<a class="text-link" href="${e(url)}">${e(label)}${arrow(symbol)}</a>`;
const eyebrow = (text) => `<p class="eyebrow">${e(text)}</p>`;
const projectBy = (projects, slug) => projects.find((project) => project.slug === slug);
function image(img, opts, sizes = '(max-width: 690px) 90vw, 45vw') {
  const sources = imageSources(img)
    .map((s) => `${e(s.src)} ${s.width}w`)
    .join(', ');
  return `<img src="${e(img.src)}" srcset="${sources}" sizes="${sizes}" width="${img.width}" height="${img.height}" alt="${e(img.alt)}" ${opts}>`;
}
const sectionTitle = (text, italic) => `<h2 class="section-title">${e(text)} <em>${e(italic)}</em></h2>`;

function bench(projects) {
  const labels = [
    { title: 'IntelliSense', subject: 'Sensor assembly', caption: 'ESP32 sensor prototype' },
    { title: 'VitalGuard', subject: 'Prototype test', caption: 'Wearable and supervisor dashboard' },
  ];
  const slides = benchSlugs
    .map((slug, i) => {
      const p = projectBy(projects, slug);
      const shot = p.images[0];
      const label = labels[i];
      return `<div class="bench-slide" data-slide ${i ? 'hidden' : ''}>
      <div class="blueprint"><div class="plate-head"><span>Hardware studies</span><span>Fig. ${count(i + 1)}</span></div>
      <div class="plate-field"><div class="registration" aria-hidden="true"></div><div class="photo-paper">
      ${image(shot, i ? 'loading="lazy"' : 'fetchpriority="high"', '(max-width: 690px) 62vw, (min-width: 1550px) 460px, 30vw')}
      <span class="paper-caption"><i>${e(label.subject)}</i><span>${e(p.year.match(/20\d\d/)?.[0] || p.year)}</span></span></div></div></div>
      <a class="bench-caption" href="${workPath(p)}"><span class="figure-id">Fig. ${count(i + 1)}</span><span><strong>${e(label.title)}</strong><span class="bench-detail"> / ${e(label.caption)}</span></span>${arrow('↗')}</a>
      </div>`;
    })
    .join('');
  return `<section class="bench" aria-label="From the workbench" data-bench>${slides}<div class="bench-controls" hidden>
    <button type="button" data-step="-1" aria-label="Previous bench photograph">${arrow('←')}</button><button type="button" data-step="1" aria-label="Next bench photograph">${arrow('→')}</button>
    </div><span aria-live="polite" class="sr-only" data-announcement></span></section>`;
}

function projectVisual(p, loading = 'lazy') {
  if (!p.images.length) return '';
  const first = p.images[0];
  const format = first.height > first.width * 1.2 ? 'phones' : 'screen';
  const chosen = format === 'phones' ? p.images.filter((i) => i.height > i.width * 1.2).slice(0, 2) : [first];
  const sizes =
    format === 'phones'
      ? '(max-width: 690px) 30vw, 230px'
      : loading === 'lazy'
        ? '(max-width: 690px) 72vw, 36vw'
        : '80vw';
  return `<div class="project-visual visual-${e(p.slug)} ${format}"><div class="visual-inner">${chosen.map((img) => image(img, `loading="${loading}" decoding="async"`, sizes)).join('')}</div></div>`;
}

function projectFeature(p) {
  return `<article class="feature"><a href="${workPath(p)}" class="feature-link">
    ${projectVisual(p)}<div class="feature-meta"><span>${e(p.discipline)}</span><span>${e(p.year)}</span></div>
    <div class="feature-title"><h3>${e(p.title)}</h3>${arrow('↗')}</div></a><p>${e(p.summary)}</p></article>`;
}

function contactStrip() {
  return `<aside class="contact-strip wrap"><div>${eyebrow('Contact')}<h2>Get in <em>touch.</em></h2></div>${button('/contact/', 'Find me online')}</aside>`;
}

export function home(projects, person) {
  const [first, second, third] = featuredSlugs.map((s) => projectBy(projects, s));
  const recognitions = person.recognition
    .slice(0, 3)
    .map(
      (a) =>
        `<li><div><p class="list-meta">${e(a.period)}${a.organisation ? ' · ' + e(a.organisation) : ''}</p><h3>${e(a.title)}</h3></div>${a.url ? `<a href="${e(a.url)}" class="row-end" aria-label="Source for ${e(a.title)}">${arrow('↗')}</a>` : ''}</li>`,
    )
    .join('');
  return `<div class="hero wrap"><div class="hero-copy"><p class="location"><span aria-hidden="true"></span> ${e(person.location)}</p>
    <h1>${e(person.name)}<span>.</span></h1><p class="hero-line">${e(person.headline)}</p>
    <p class="hero-intro">${e(person.intro)}</p>
    <div class="actions">${button('#selected-work', 'Explore my work', '↓')}${textLink('/about/', 'About me')}</div></div>${bench(projects)}</div>
    <section id="selected-work" class="selected wrap"><div class="section-head">${sectionTitle('Selected', 'work.')} ${textLink('/work/', 'All projects (' + projects.length + ')')}</div>
    <div class="selected-pair">${projectFeature(first)}${projectFeature(second)}</div>
    <a class="wide-feature" href="${workPath(third)}"><div class="wide-photo">${image(third.images[0], 'loading="lazy"')}</div><div>
    ${eyebrow(third.discipline)}<h3>${e(third.title)}</h3><p>${e(third.summary)}</p><span class="text-link">Read case study ${arrow()}</span></div></a></section>
    ${recognitions ? `<section class="recognition wrap"><div>${sectionTitle('Awards &', 'recognition.')}${textLink('/about/#recognition', 'More about my work')}</div><ul class="record-list">${recognitions}</ul></section>` : ''}
    ${contactStrip()}`;
}

export function work(projects) {
  return `<div class="wrap"><header class="page-head">${eyebrow('Project archive')}<h1>The <em>work.</em></h1>
    <p>From a bus stop alarm to the check-in desk at a college fest. These are the projects I’ve built on my own and with teammates.</p></header>
    <ol class="archive">${projects
      .map(
        (p, i) => `<li><a href="${workPath(p)}"><span class="archive-n">${count(i + 1)}</span>
      <span class="archive-name"><strong>${e(p.title)}</strong><span>${e(p.discipline)}</span></span><span class="archive-year">${e(p.year)}</span>
      ${p.images[0] ? image(p.images[0], 'class="archive-thumb" loading="lazy"', '96px') : ''}${arrow('↗')}</a></li>`,
      )
      .join('')}</ol></div>${contactStrip()}`;
}

function recordList(items) {
  return `<ul class="record-list">${items
    .map(
      (
        x,
      ) => `<li><div><p class="list-meta">${[x.period, x.organisation, x.status].filter(Boolean).map(e).join(' · ')}</p>
  <h3>${e(x.title)}</h3>${x.description ? `<p>${e(x.description)}</p>` : ''}${x.url ? external(x.url, x.linkLabel || 'Source') : ''}</div></li>`,
    )
    .join('')}</ul>`;
}

export function about(person) {
  const edu = person.education;
  const info = (id, title, items) =>
    items?.length
      ? `<section id="${id}" class="profile-section"><h2>${title}</h2>${recordList(items)}</section>`
      : '';
  return `<div class="wrap"><header class="page-head">${eyebrow('About Adithyan')}<h1>Behind the <em>work.</em></h1></header>
    <div class="bio"><div class="bio-aside">${person.portrait?.src ? `<img class="portrait" src="${e(person.portrait.src)}" alt="${e(person.portrait.alt)}" width="320" height="320">` : ''}
    <p class="eyebrow">Education</p><h2>${e(edu.program)}</h2><p>${edu.url ? external(edu.url, edu.institution) : e(edu.institution)}</p><p class="list-meta">${e(edu.period)}</p></div>
    <div class="bio-text"><h2>Adithyan H<span class="ink">.</span></h2>${person.about.map((s) => `<p>${e(s)}</p>`).join('')}</div></div>
    ${info('recognition', 'Recognition', person.recognition)}${info('experience', 'Experience & involvement', person.roles)}
    ${info('contributions', 'Open-source contributions', person.contributions)}${info('credentials', 'Credentials', person.credentials)}
    </div>${contactStrip()}`;
}

export function contact(person) {
  const email = person.email;
  const profiles = person.profiles.filter((p) => !p.url?.startsWith('mailto:'));
  return `<div class="wrap"><header class="page-head">${eyebrow('Contact')}<h1>Get in <em>touch.</em></h1>
    <p>For a project, a collaboration, or a question about one of my builds, email is the most direct way to reach me.</p></header>
    <a class="email-link" href="mailto:${e(email)}">${e(email)}${arrow('↗')}</a>
    <section class="profile-section"><h2>Elsewhere</h2><ul class="social-list">${profiles
      .map(
        (p) => `<li><div><strong>${e(p.name)}</strong><span>${e(p.handle)}</span></div>
    ${p.url ? `<a aria-label="Visit ${e(p.name)} profile for ${e(p.handle)}" href="${e(p.url)}">Visit ${arrow()}</a>` : `<button hidden type="button" data-copy="${e(p.handle)}" aria-label="Copy ${e(p.name)} username">Copy <span aria-hidden="true">⧉</span></button>`}</li>`,
      )
      .join('')}</ul></section>
    <p class="sr-only" aria-live="polite" id="copy-status"></p></div>`;
}

function releases(p) {
  if (!p.releases?.length) return '';
  return `<section class="release-section"><h2>Releases</h2><ul>${p.releases
    .map(
      (
        r,
      ) => `<li><div><strong>${external(r.url, r.tag)}</strong><span class="list-meta">${e(r.date)}${r.prerelease ? ' · Prerelease' : ' · Stable'}</span></div>
    ${r.assets?.length ? `<div class="release-assets">${r.assets.map((asset) => external(asset.url, asset.label)).join('')}</div>` : ''}</li>`,
    )
    .join('')}</ul></section>`;
}

export function study(p, projects) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return `<article class="wrap study"><header class="page-head study-head">${textLink('/work/', 'Project archive', '↗')}
    <div class="study-heading"><div>${eyebrow(p.discipline)}<h1>${e(p.title)}<span class="ink">.</span></h1></div><span class="study-year">${e(p.year)}</span></div><p>${e(p.summary)}</p></header>
    ${projectVisual(p, 'eager')}<div class="study-columns"><aside class="facts">${eyebrow('Project details')}<dl><dt>Role</dt><dd>${e(p.role)}</dd>
    ${p.recognition ? `<dt>Recognition</dt><dd>${e(p.recognition)}</dd>` : ''}${p.stack?.length ? `<dt>Built with</dt><dd>${p.stack.map(e).join(', ')}</dd>` : ''}</dl>
    ${p.links.length ? `<h2 class="eyebrow">Explore</h2><div class="project-links">${p.links.map((l) => external(l.url, l.label)).join('')}</div>` : ''}</aside>
    <div class="story">${p.sections.map((s) => `<section><h2>${e(s.heading)}</h2>${s.paragraphs.map((t) => `<p>${e(t)}</p>`).join('')}</section>`).join('')}${releases(p)}</div></div>
    ${p.images.length ? `<section class="gallery"><h2>The project in <em>detail.</em></h2><div class="gallery-grid">${p.images.map((img, i) => `<figure class="${img.height > img.width * 1.2 ? 'portrait-shot' : 'landscape-shot'}"><a href="${e(img.src)}" aria-label="Open full image: ${e(img.alt)}">${image(img, 'loading="lazy" decoding="async"')}</a><figcaption><span>Fig. ${count(i + 1)}</span>${e(img.caption)}</figcaption></figure>`).join('')}</div></section>` : ''}
    <a class="next-project" href="${workPath(next)}"><div>${eyebrow('Next project')}<span>${e(next.title)}</span></div>${arrow('→')}</a></article>`;
}

export function notFound() {
  return `<div class="wrap"><header class="page-head">${eyebrow('404')}<h1>Page <em>missing.</em></h1><p>That address doesn’t match a page in this portfolio.</p><div class="actions">${button('/', 'Back to home')}${textLink('/work/', 'Project archive')}</div></header></div>`;
}
