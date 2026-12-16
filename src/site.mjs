export const origin = 'https://adithyen.xyz';
export const brand = 'Adithyan H';
export const featuredSlugs = ['nivara', 'vibevenue', 'vitalguard'];
export const benchSlugs = ['intellisense', 'vitalguard'];

export function escape(value = '') {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
}

export const monogram =
  '<g fill="currentColor"><path d="M1 27 13 5h5l1.2 22h-5l-.3-5H9l2.3-4.4h2.4l-.3-5.1L6 27H1ZM20.5 27l4.2-22h5l-1.6 8.4h5L34.7 5h4.7l-4.2 22h-4.8l1.8-9h-5l-1.7 9z"/></g>';
export const mark = `<svg viewBox="0 0 39 32" aria-hidden="true" focusable="false">${monogram}</svg>`;
export const arrow = (symbol = '↗') => `<span aria-hidden="true" class="arrow">${symbol}</span>`;
export const workPath = (p) => `/work/${p.slug}/`;
export const external = (url, label) =>
  `<a class="outlink" href="${escape(url)}">${escape(label)} ${arrow()}</a>`;

// Keep project-site previews portable while sharing always uses the custom domain.
export function relativeLinks(html, route) {
  const depth = route.split('/').filter(Boolean).length;
  const prefix = '../'.repeat(depth) || './';
  return html
    .replace(/\b(href|src|poster)="\/(?!\/)([^"]*)"/g, (_, attr, file) => `${attr}="${prefix}${file}"`)
    .replace(/srcset="([^"]+)"/g, (_, list) => 'srcset="' + list.replace(/(^|, )\//g, '$1' + prefix) + '"');
}

export function imageSources(img) {
  const sources = [160, 320, 520, 800]
    .filter((width) => width < img.width * 0.9)
    .map((width) => ({ width, src: img.src.replace(/\.webp$/, '-' + width + '.webp') }));
  return [...sources, { width: img.width, src: img.src }];
}
