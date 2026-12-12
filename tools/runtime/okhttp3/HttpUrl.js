/** okhttp3.HttpUrl — URL parse/build subset. */
export class HttpUrl {
  constructor(parts = {}) {
    this.scheme = parts.scheme || 'http';
    this.host = parts.host || '';
    this.port = parts.port ?? -1;
    this.pathSegments = parts.pathSegments || [];
    this.queryParameters = parts.queryParameters || [];
    this.fragment = parts.fragment || '';
  }
  static get_(s) { return HttpUrl.parse(s); }
  static parse(s) {
    const m = String(s).match(/^([a-zA-Z][\w+.-]*):\/\/([^/?#]*)([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/);
    if (!m) throw new Error(`Expected URL scheme, authority, and path but URL was: ${s}`);
    const [, scheme, authority, path, query, fragment] = m;
    let host = authority; let port = -1;
    const at = authority.lastIndexOf(':');
    if (at > -1 && /^\d+$/.test(authority.slice(at + 1))) { host = authority.slice(0, at); port = parseInt(authority.slice(at + 1), 10); }
    const queryParameters = [];
    for (const pair of (query || '').split('&')) {
      if (!pair) continue;
      const i = pair.indexOf('=');
      queryParameters.push(i < 0 ? [decodeURIComponent(pair), ''] : [decodeURIComponent(pair.slice(0, i)), decodeURIComponent(pair.slice(i + 1))]);
    }
    return new HttpUrl({ scheme, host, port, pathSegments: path.split('/').filter(Boolean), queryParameters, fragment: fragment || '' });
  }
  static get(url) { return HttpUrl.parse(url); }
  newBuilder() {
    const u = this;
    return {
      __u: new HttpUrl({ ...u, pathSegments: [...u.pathSegments], queryParameters: [...u.queryParameters] }),
      scheme(s) { this.__u.scheme = s; return this; },
      host(h) { this.__u.host = h; return this; },
      port(p) { this.__u.port = p; return this; },
      addQueryParameter(k, v) { this.__u.queryParameters.push([k, v]); return this; },
      setQueryParameter(k, v) { this.__u.queryParameters = this.__u.queryParameters.filter(([a]) => a !== k); this.__u.queryParameters.push([k, v]); return this; },
      addPathSegment(seg) { this.__u.pathSegments.push(seg); return this; },
      build() { return this.__u; },
    };
  }
  queryParameter(name) { const p = this.queryParameters.find(([k]) => k === name); return p ? p[1] : null; }
  queryParameterValues(name) { return this.queryParameters.filter(([k]) => k === name).map(([, v]) => v); }
  pathSegments() { return this.pathSegments; }
  host() { return this.host; }
  schemeIsHttps() { return this.scheme === 'https'; }
  toString() {
    let s = `${this.scheme}://${this.host}`;
    if (this.port > 0) s += `:${this.port}`;
    if (this.pathSegments.length) s += '/' + this.pathSegments.join('/');
    if (this.queryParameters.length) s += '?' + this.queryParameters.map(([k, v]) => v ? `${k}=${v}` : k).join('&');
    if (this.fragment) s += `#${this.fragment}`;
    return s;
  }
}
export default HttpUrl;
