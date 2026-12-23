// Only public page routes pass through the worker. Static assets stay on Pages.
const aliases = new Set(['www.latinconcept.ro', 'latinconcept.pages.dev']);
export default {
  fetch(request, env) {
    const url = new URL(request.url);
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
