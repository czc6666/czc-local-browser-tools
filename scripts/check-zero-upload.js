/**
 * Paste this snippet into browser DevTools Console on any client-side web tool
 * before dropping a local image or PDF to verify zero outbound file uploads.
 */
(() => {
  const hits = [];
  const origFetch = window.fetch.bind(window);
  window.fetch = (...args) => {
    const [url, opts] = args;
    const method = (opts?.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      hits.push({ api: 'fetch', method, url: String(url) });
      console.warn('[ZeroUploadAudit] Non-GET fetch detected:', method, url);
    }
    return origFetch(...args);
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    const m = String(method || 'GET').toUpperCase();
    if (m !== 'GET' && m !== 'HEAD') {
      hits.push({ api: 'XHR', method: m, url: String(url) });
      console.warn('[ZeroUploadAudit] Non-GET XHR detected:', m, url);
    }
    return origOpen.call(this, method, url, ...rest);
  };

  window.__zeroUploadAuditHits = hits;
  console.log('[ZeroUploadAudit] Active. Perform your edit/export, then check window.__zeroUploadAuditHits (expect []).');
})();
