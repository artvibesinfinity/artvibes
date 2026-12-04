// Serves the sites on the VPS under workers.dev addresses. Each Worker picks its origin by its own
// name: artvibes.<account>.workers.dev -> WordPress, hub.<account>.workers.dev -> Product Hub.
// The static copy that used to be here is in this branch's git history (d20d5d6).
const ORIGINS = {
  artvibes: 'https://artvibes.222-255-184-96.sslip.io',
  hub: 'https://hub.222-255-184-96.sslip.io',
};

export default {
  fetch(request) {
    const url = new URL(request.url);
    const origin = ORIGINS[url.hostname.split('.')[0]];
    if (!origin) return new Response('Not found', { status: 404 });
    const upstream = new Request(origin + url.pathname + url.search, request);
    upstream.headers.set('X-Public-Host', url.host); // WordPress builds its links from this host
    return fetch(upstream, { redirect: 'manual' });
  },
};
