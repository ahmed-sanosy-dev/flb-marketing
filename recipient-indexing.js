// Runs before the application graph. Legacy gift aliases must not retain the
// public homepage metadata while the recipient bundle loads. HTTP protection
// is supplied separately by the query-aware Cloudflare response-header rule.
(() => {
  const url = new URL(window.location.href);
  const giftRoute = /^\/g(?:\/|$)/.test(url.pathname)
    || (['/', '/index.html'].includes(url.pathname) && (url.searchParams.has('gift') || url.searchParams.has('id') || /^#\/?g\//.test(url.hash)));
  const privateRoute = giftRoute
    || /^\/(?:c|preview)(?:\/|$)/.test(url.pathname)
    || /^\/checkout(?:\.html)?\/?$/.test(url.pathname)
    || (['/', '/index.html'].includes(url.pathname) && ['mode', 'phased', 'lock', 'labPreview'].some(key => url.searchParams.has(key)));
  if (!privateRoute) return;
  // The gift's own data, asked for now: the app asks for it only once its code has arrived, seconds later on a slow
  // line. src/recipient-hosting-access.ts takes this answer, once.
  const giftId = url.pathname === '/' ? url.searchParams.get('gift') : null;
  if (giftId && /^[0-9a-z]{10}$/.test(giftId) && typeof fetch === 'function') {
    const response = fetch(`/api/gift-data?id=${giftId}&_cb=${Date.now().toString(36)}`, { credentials: 'omit', cache: 'no-store' });
    response.catch(() => {});
    window.__giftDataEarly = { id: giftId, response };
  }
  const root = document.documentElement;
  root?.setAttribute('data-private-recipient', '');
  // Match /g/<id> serveGiftMeta frame-0 tint before <body> parses so redirecting
  // into /?gift=<id>&loaderColor=<palette> never flashes cream (#F2EAD9).
  // Scoped to data-loader-shroud-active="1", which dismissGiftLoadingShroud()
  // clears on every exit path before the template reveals.
  const loaderColors = {
    blush: '#F4C6D2',
    rose: '#AD4B67',
    lavender: '#CFC0E6',
    sky: '#C6DFF2',
    sage: '#BDD1BC',
    midnight: '#1E1B2E',
  };
  const privacyStyle = document.createElement('style');
  privacyStyle.textContent = '[data-public-prerender] { display: none !important; }';
  function applyTint(color) {
    if (!root || !color || !Object.prototype.hasOwnProperty.call(loaderColors, color)) return false;
    root.dataset.loaderColor = color;
    if (giftRoute) {
      root.setAttribute('data-loader-shroud-active', '1');
      privacyStyle.textContent += ` html[data-loader-shroud-active="1"][data-loader-color="${color}"], html[data-loader-shroud-active="1"][data-loader-color="${color}"] body { background: ${loaderColors[color]}; }`;
    }
    return true;
  }
  const explicit = applyTint(url.searchParams.get('loaderColor'));
  document.head.appendChild(privacyStyle);
  // Bare /g/id redirects have no gift document. Use the existing request's
  // headers without consuming the app's JSON or delaying navigation.
  if (root && giftId && !explicit && window.__giftDataEarly?.id === giftId) {
    window.__giftDataEarly.response.then(response => {
      if (!response.ok) return;
      if (window.location.href !== url.href && window.location.pathname !== `/g/${giftId}`) return;
      if (!window.__giftDataEarly && !root.hasAttribute('data-loader-shroud-active')) return;
      if (applyTint(response.headers.get('x-gift-loader-color'))) {
        window.dispatchEvent(new Event('gift-loader-color'));
      }
    }).catch(() => {});
  }
  document.querySelectorAll('meta[name="robots"]').forEach(meta => meta.remove());
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex, nofollow, noarchive, noimageindex';
  document.head.appendChild(robots);
  document.querySelectorAll('link[rel="canonical"], #shell-jsonld').forEach(node => node.remove());
})();
