// Apply display preferences before parsed public content can paint.
(() => {
  if (!['/', '/index.html'].includes(location.pathname) || document.documentElement.hasAttribute('data-private-recipient')) return;
  const params = new URLSearchParams(location.search);
  const hide = params.get('showWebApp') !== '1' && (params.get('hideWebApp') === '1'
    || document.cookie.split(';').some(value => value.trim() === 'flowers_hide_web_app=1'));
  if (hide) document.documentElement.setAttribute('data-hide-compose', '');
  const supported = new Set(document.querySelector('meta[name="flowers-locales"]')?.content.split(',') ?? ['en']);
  const normalize = value => {
    const code = String(value || '').toLowerCase().replace('_', '-');
    const base = code.split('-')[0];
    return [...supported].find(item => item.toLowerCase() === code)
      || [...supported].find(item => item === base)
      || (base === 'tl' ? 'fil' : base === 'in' ? 'id' : null);
  };
  const root = document.documentElement;
  const language = normalize(params.get('lang') || params.get('locale'));
  if (language && language !== 'en') root.setAttribute('data-public-locale-pending', '');

  // Cached boot scripts must also work with older HTML whose entry never signals readiness.
  if (document.querySelector('meta[name="flowers-landing-recovery"]')?.content !== '1') return;

  const retryKey = '_giftAssetRetry';
  const barId = 'flowers-landing-recovery';
  const assets = new Set();
  let recovering = false;
  const inactive = () => window.__flowersLandingReady || window.__flowersAssetRetryPending || window.__flowersLeaving;
  const remember = raw => {
    if (!raw) return false;
    try {
      const url = new URL(raw, location.href);
      if (!url.pathname.startsWith('/assets/') ||
          (url.origin !== location.origin && url.origin !== 'https://flowerisblooming.com')) return false;
      assets.add(url.href);
      return true;
    } catch { return false; }
  };

  async function retry(manual) {
    if (window.__flowersAssetRetryPending || window.__flowersLeaving) return;
    window.__flowersAssetRetryPending = true;
    const next = new URL(location.href);
    if (manual) next.searchParams.delete(retryKey);
    else next.searchParams.set(retryKey, '1');
    document.querySelectorAll('script[src],link[href]').forEach(el => remember(el.src || el.href));
    const refresh = async url => {
      try { await fetch(url, { cache: 'reload', mode: 'cors' }); } catch { /* Navigation still gets a chance. */ }
    };
    await Promise.race([Promise.all([...assets].map(refresh)), new Promise(resolve => setTimeout(resolve, 1500))]);
    if (!window.__flowersLeaving) location.replace(next.href);
  }

  function mountBar(stalled) {
    if (!recovering || inactive()) return;
    document.getElementById('flowers-landing-curtain')?.remove();
    if (document.getElementById(barId)) return;
    const bar = document.createElement('div');
    bar.id = barId;
    bar.dataset.landingRecovery = '1';
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:sticky;top:0;z-index:2147483001;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;padding:12px;background:#193d2d;color:white;font:16px/1.4 system-ui';
    bar.textContent = stalled
      ? 'Some page files are taking too long to load. You can still browse below or try again.'
      : "Some page files couldn't finish loading. You can still browse below or try again.";
    function button(label, action) {
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = label;
      el.style.cssText = 'font:inherit;cursor:pointer;padding:8px 14px;border:0;border-radius:20px;background:#fff;color:#193d2d';
      el.onclick = action;
      bar.append(el);
      return el;
    }
    button('Try again', () => retry(true)).setAttribute('data-landing-retry', '');
    if (!root.hasAttribute('data-hide-compose')) {
      const link = document.createElement('a');
      link.href = 'https://create.flowerisblooming.com/dashboard/gifts/create';
      link.textContent = 'Create a gift';
      link.style.cssText = 'font:inherit;color:white;text-decoration:underline';
      bar.append(link);
    }
    button('×', () => bar.remove()).setAttribute('aria-label', 'Dismiss');
    document.body.prepend(bar);
  }

  let timer;
  let elapsed = 0;
  let visibleSince;
  function stopWatching() {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', watch);
  }

  function unmask() {
    root.removeAttribute('data-public-locale-pending');
    document.getElementById('flowers-landing-curtain')?.remove();
  }

  function showRecovery(reason) {
    if (inactive() || recovering) return;
    stopWatching();
    recovering = true;
    unmask();
    if (document.body) mountBar(reason === 'timeout');
    else document.addEventListener('readystatechange', () => mountBar(reason === 'timeout'), { once: true });
  }

  function markReady() {
    recovering = false;
    window.__flowersLandingReady = true;
    stopWatching();
    root.removeAttribute('data-public-locale-pending');
    document.getElementById(barId)?.remove();
  }

  // DOMContentLoaded can be waiting on the very asset we are watching.
  function watch() {
    clearTimeout(timer);
    const now = performance.now();
    if (visibleSince !== undefined) elapsed += now - visibleSince;
    visibleSince = undefined;
    if (inactive() || document.visibilityState !== 'visible') return;
    visibleSince = now;
    if (elapsed >= 3000) unmask();
    if (elapsed >= 10000) return showRecovery('timeout');
    timer = setTimeout(watch, (elapsed < 3000 ? 3000 : 10000) - elapsed);
  }
  document.addEventListener('visibilitychange', watch);
  watch();
  window.__flowersLandingRecovery = { markReady, showRecovery };
  const moduleError = /Importing a module script failed|dynamically imported module|Unable to preload CSS|module script/i;
  function failed(event, error) {
    if (inactive() && !window.__flowersAssetRetryPending) return;
    // The generic inline retry also listens to these events. Only one handler may navigate.
    event.stopImmediatePropagation();
    const message = String(error?.message || error || '');
    remember(message.match(/(?:https?:\/\/[^/\s]+)?\/assets\/[^\s"']+/)?.[0]);
    if (params.get(retryKey) === '1') return showRecovery(event.type);
    stopWatching();
    retry(false);
  }
  window.addEventListener('error', event => {
    const el = event.target;
    if (el?.tagName === 'LINK' && el.rel === 'stylesheet' && remember(el.href)) {
      // A blocked font @import also fires error on the parent sheet, whose rules still work.
      // Failed requests may still expose a sheet object with inaccessible or empty rules.
      try { if (el.sheet?.cssRules.length) return; } catch { /* No readable CSS. */ }
      el.dataset.landingFailed = '1';
      failed(event);
      return;
    }
    if (el?.tagName === 'SCRIPT' && el.type === 'module' && remember(el.src)) failed(event);
    else if (moduleError.test(event.message) && !inactive()) event.stopImmediatePropagation();
  }, true);
  window.addEventListener('vite:preloadError', event => failed(event, event.payload));
  window.addEventListener('unhandledrejection', event => {
    if (moduleError.test(event.reason?.message || event.reason)) failed(event, event.reason);
  });
})();
