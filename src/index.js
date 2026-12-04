// Serves the live Artvibes WordPress from the VPS under this workers.dev address.
// The static copy that used to be here is in this branch's git history (d20d5d6).
const ORIGIN = 'https://artvibes.222-255-184-96.sslip.io';

export default {
  fetch(request) {
    const url = new URL(request.url);
    const upstream = new Request(ORIGIN + url.pathname + url.search, request);
    upstream.headers.set('X-Public-Host', url.host); // WordPress builds its links from this host
    return fetch(upstream, { redirect: 'manual' });
  },
};
