import type { Context } from '@netlify/edge-functions';
import manifest from '../../../sites/local-demos/manifest.json' with { type: 'json' };
import { SITE_DOMAIN, SITE_URL } from '../../../shared/site.mjs';

export const LOCAL_DEMOS_HOST = `demo.${SITE_DOMAIN}`;
export const LOCAL_DEMOS_ROOT = '/_sites/local-demos';
const files = new Set(manifest.files.map(({ path }) => path));

function resolveFile(pathname: string): string | undefined {
  if (files.has(pathname)) return pathname;
  if (files.has(`${pathname.replace(/\/$/, '')}/index.html`)) return `${pathname.replace(/\/$/, '')}/index.html`;
  if (files.has(`${pathname}.html`)) return `${pathname}.html`;
  return undefined;
}

function publicLinks(html: string) {
  // Netlify Pretty URLs can rewrite relative KVKK/back links to the storage path.
  return html.replace(/\b(href|src)=(['"])(\/_sites\/local-demos\/[^'"\s]*)\2/g, (attribute, name, quote, value) => {
    const link = new URL(value, `https://${LOCAL_DEMOS_HOST}`);
    const file = resolveFile(link.pathname.slice(LOCAL_DEMOS_ROOT.length));
    if (!file) return attribute;
    const publicPath = file.endsWith('/index.html') ? file.slice(0, -10) : file;
    return `${name}=${quote}${publicPath}${link.search}${link.hash}${quote}`;
  });
}

function headersFor(response: Response, pathname: string) {
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('etag');
  headers.delete('Netlify-CDN-Cache-Control');
  headers.delete('CDN-Cache-Control');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Cache-Control', pathname.includes('/assets/') || pathname.includes('/images/optimized/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate');
  return headers;
}

export async function serveLocalDemos(request: Request, context: Context): Promise<Response | undefined> {
  const url = new URL(request.url);
  if (url.pathname === LOCAL_DEMOS_ROOT || url.pathname.startsWith(`${LOCAL_DEMOS_ROOT}/`)) {
    const pathname = url.pathname.slice(LOCAL_DEMOS_ROOT.length);
    if (!files.has(pathname)) return new Response('Not found', { status: 404 });
    const response = await context.next();
    return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers: headersFor(response, pathname) });
  }
  if (url.hostname !== LOCAL_DEMOS_HOST) return undefined;
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' } });
  if (['/', '/index', '/index.html'].includes(url.pathname)) {
    return new Response(null, { status: 302, headers: {
      Location: `${SITE_URL}/`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    } });
  }
  const file = resolveFile(url.pathname);
  if (!file) return new Response('Önizleme bulunamadı', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Content-Type': 'text/plain; charset=utf-8' } });
  if (file.endsWith('/index.html') && !url.pathname.endsWith('/') && !url.pathname.endsWith('/index.html')) {
    url.pathname += '/';
    return Response.redirect(url, 308);
  }
  const response = await fetch(new URL(`${LOCAL_DEMOS_ROOT}${file}`, url), { redirect: 'manual' });
  const type = response.headers.get('Content-Type') || '';
  const html = file.endsWith('.html') ? await response.text() : undefined;
  if (response.status !== 200 || (html !== undefined && (!type.includes('text/html') || !/<meta[^>]+name="robots"[^>]+content="noindex/.test(html))) || (file.endsWith('.json') && !type.includes('application/json')) || (file.endsWith('.js') && !/(?:java|ecma)script/.test(type))) {
    return new Response('Önizleme geçici olarak kullanılamıyor.', { status: 503, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
  }
  const body = request.method === 'HEAD' ? null : html !== undefined ? publicLinks(html) : response.body;
  return new Response(body, { status: 200, headers: headersFor(response, file) });
}
