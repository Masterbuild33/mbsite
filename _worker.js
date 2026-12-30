// Static assets stay on Pages. Phone counters are read only in the private D1 dashboard.
const aliases = new Set(['www.latinconcept.ro', 'latinconcept.pages.dev']);
const pages = new Set(['index', 'galerie', 'caracteristici', 'localizare',
  'informatii-tehnice', 'achizitie', 'contact']);
const localDay = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit'
});
async function phoneClick(request, env, url) {
  const page = url.pathname.slice('/clic-telefon/'.length);
  const reply = status => new Response(null, {status, headers: {
    'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex'
  }});
  if (url.origin !== 'https://latinconcept.ro' || !pages.has(page) || url.search) return reply(404);
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('Origin') !== url.origin ||
      request.headers.get('X-Latin-Event') !== 'phone' ||
      (request.headers.has('Sec-Fetch-Site') && request.headers.get('Sec-Fetch-Site') !== 'same-origin')) {
    return reply(403);
  }
  try {
    await env.CONTOR.prepare(
      'INSERT INTO clicuri_telefon (zi, pagina, total) VALUES (?, ?, 1) ' +
      'ON CONFLICT(zi, pagina) DO UPDATE SET total=total+1'
    ).bind(localDay.format(new Date()), page).run();
    return reply(204);
  } catch {
    return reply(503);
  }
}
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/clic-telefon/')) return phoneClick(request, env, url);
    if (aliases.has(url.hostname)) {
      url.protocol = 'https:';
      url.hostname = 'latinconcept.ro';
      url.pathname = url.pathname.replace(/^\/index(?:\.html)?\/?$/, '/')
        .replace(/\.html$/, '').replace(/(.+)\/$/, '$1');
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  }
};
