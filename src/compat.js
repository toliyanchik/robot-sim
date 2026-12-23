// Минимальная совместимость со старыми Android WebView (Chromium 61 / Android 8.1).
// AbortController появился только в Chrome 66, а main.js использует его для
// таймаутов и отмены AI-запросов.
if (typeof window !== 'undefined' && typeof window.AbortController !== 'function') {
  class AbortSignalPolyfill {
    constructor() {
      this.aborted = false;
      this.reason = undefined;
      this.onabort = null;
      this._listeners = [];
    }
    addEventListener(type, fn) {
      if (type === 'abort' && typeof fn === 'function') this._listeners.push(fn);
    }
    removeEventListener(type, fn) {
      if (type !== 'abort') return;
      const i = this._listeners.indexOf(fn);
      if (i >= 0) this._listeners.splice(i, 1);
    }
    dispatchEvent() {
      if (typeof this.onabort === 'function') {
        try { this.onabort(); } catch { /* ignore */ }
      }
      const list = this._listeners.slice();
      for (const fn of list) {
        try { fn({ type: 'abort', target: this }); } catch { /* ignore */ }
      }
    }
  }
  window.AbortSignalPolyfill = AbortSignalPolyfill;
  window.AbortController = class AbortController {
    constructor() {
      this.signal = new AbortSignalPolyfill();
    }
    abort(reason) {
      if (this.signal.aborted) return;
      this.signal.aborted = true;
      this.signal.reason = reason !== undefined ? reason : new Error('Aborted');
      this.signal.dispatchEvent();
    }
  };

  // fetch в Chrome 61 не умеет signal — оборачиваем, чтобы таймаут реально
  // отклонял промис и запрос не висел.
  const nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (nativeFetch) {
    window.fetch = function compatFetch(input, init) {
      const signal = init && init.signal;
      if (!signal || typeof signal.addEventListener !== 'function') {
        return nativeFetch(input, init);
      }
      if (signal.aborted) {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        return Promise.reject(err);
      }
      return new Promise((resolve, reject) => {
        let settled = false;
        const onAbort = () => {
          if (settled) return;
          settled = true;
          const err = new Error('Aborted');
          err.name = 'AbortError';
          reject(err);
        };
        signal.addEventListener('abort', onAbort);
        nativeFetch(input, init).then(
          (res) => {
            if (settled) return;
            settled = true;
            signal.removeEventListener('abort', onAbort);
            resolve(res);
          },
          (err) => {
            if (settled) return;
            settled = true;
            signal.removeEventListener('abort', onAbort);
            reject(err);
          }
        );
      });
    };
  }
}
