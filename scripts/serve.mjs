import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const file = resolve(root, '.' + decodeURIComponent(pathname));
    if (!(file + sep).startsWith(root)) throw new Error('Invalid path');
    const folder = (await stat(file)).isDirectory();
    if (folder && !pathname.endsWith('/')) {
      response.writeHead(301, { Location: pathname + '/' }).end();
      return;
    }
    const target = folder ? resolve(file, 'index.html') : file;
    const contents = await readFile(target);
    response
      .writeHead(200, {
        'Content-Type': types[extname(target)] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      })
      .end(contents);
  } catch {
    const errorPage = await readFile(resolve(root, '404.html'), 'utf8').catch(
      () => 'Run npm run build first.',
    );
    response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(errorPage);
  }
}).listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + port + '/'));
