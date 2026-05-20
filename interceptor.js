(function () {
  const PATTERN = /kick\.com\/api\/v2\/channels\//;

  function patchData(data) {
    if (!data || typeof data !== 'object') return;
    if ('subscription_enabled' in data) {
      data.subscription_enabled = true;
    }
    for (const key of Object.keys(data)) {
      if (data[key] && typeof data[key] === 'object') {
        patchData(data[key]);
      }
    }
  }

  // --- fetch override ---
  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    const response = await originalFetch.apply(this, args);
    const url = args[0] instanceof Request ? args[0].url : String(args[0]);
    if (!PATTERN.test(url)) return response;

    try {
      const data = await response.clone().json();
      patchData(data);
      return new Response(JSON.stringify(data), {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    } catch (_) {
      return response;
    }
  };

  // --- XHR override ---
  const nativeOpen = XMLHttpRequest.prototype.open;
  const nativeResponseText = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'responseText');
  const nativeResponse = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'response');

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    if (PATTERN.test(url)) {
      this.addEventListener('load', function () {
        try {
          const raw = nativeResponseText.get.call(this);
          const data = JSON.parse(raw);
          patchData(data);
          const patched = JSON.stringify(data);
          Object.defineProperty(this, 'responseText', { get: () => patched, configurable: true });
          Object.defineProperty(this, 'response', { get: () => patched, configurable: true });
        } catch (_) {}
      });
    }
    return nativeOpen.call(this, method, url, ...rest);
  };
})();
