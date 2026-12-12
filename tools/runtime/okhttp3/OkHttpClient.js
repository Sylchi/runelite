/** okhttp3.OkHttpClient — stub HTTP client. */
export class OkHttpClient {
  constructor(builder = new OkHttpClientBuilder()) {
    this.interceptors = builder.interceptors || [];
    this.baseUrl = builder.baseUrl || null;
  }
  newCall(request) {
    return {
      request,
      execute() { return new Response({ request, code: 200, message: 'OK', body: '' }); },
      enqueue(cb) { try { cb.onResponse(new Response({ request, code: 200, message: 'OK', body: '' })); } catch (e) { cb.onFailure(e); } },
      cancel() {},
      isExecuted() { return false; },
      clone() { return this; },
      timeout() { return { timeout() { return 0; } }; },
    };
  }
  newWebSocket() { return null; }
  cache() { return null; }
  dispatcher() { return null; }
  interceptors() { return this.interceptors; }
  static get Builder() { return OkHttpClientBuilder; }
}
export class OkHttpClientBuilder {
  constructor() { this.interceptors = []; }
  addInterceptor(i) { this.interceptors.push(i); return this; }
  interceptors() { return this; }
  addNetworkInterceptor(i) { this.interceptors.push(i); return this; }
  baseUrl(u) { this.baseUrl = u; return this; }
  cache(c) { return this; }
  dispatcher(d) { return this; }
  connectTimeout(d) { return this; }
  readTimeout(d) { return this; }
  writeTimeout(d) { return this; }
  pingInterval(d, unit) { return this; }
  pingIntervalMillis(ms) { return this; }
  retryOnConnectionFailure(b) { return this; }
  protocols(p) { return this; }
  connectionSpecs(s) { return this; }
  proxy(s, a, p) { return this; }
  proxySelector(s) { return this; }
  proxyAuthenticator(a) { return this; }
  authenticator(a) { return this; }
  cookieJar(j) { return this; }
  socketFactory(f) { return this; }
  sslSocketFactory(f, t) { return this; }
  hostnameVerifier(v) { return this; }
  certificateChainCleaner(c) { return this; }
  dns(d) { return this; }
  listener(l, e) { return this; }
  eventListener(l) { return this; }
  build() { return new OkHttpClient(this); }
}
export class Response {
  constructor({ request = null, code = 200, message = 'OK', body = '' } = {}) {
    this.request = request; this.code = code; this.message = message; this.body = body;
  }
  isSuccessful() { return this.code >= 200 && this.code < 300; }
  code() { return this.code; }
  body() { return this.body; }
  header(name) { return null; }
  headers() { return null; }
  close() {}
  peekBody(byteCount) { return this; }
}
export class Request {
  constructor(builder) { Object.assign(this, builder); }
  url() { return this.url; }
  header(name) { return this.headers ? this.headers[name] : null; }
  method() { return this.method || 'GET'; }
  body() { return this.body; }
}
export class RequestBuilder {
  constructor() { this.headers = {}; }
  url(u) { this.url = u; return this; }
  header(name, value) { this.headers[name] = value; return this; }
  addHeader(name, value) { this.headers[name] = value; return this; }
  get() { this.method = 'GET'; return this; }
  post(body) { this.method = 'POST'; this.body = body; return this; }
  method(name, body) { this.method = name; this.body = body; return this; }
  build() { return new Request(this); }
}
export class RequestBody {
  static create(contentType, content) { return { contentType, content, writeTo: () => {} }; }
}
export class MediaType {
  static parse(s) { return s; }
  static get(s) { return s; }
}
export const Interceptor = class Interceptor { intercept(chain) { return chain.proceed(chain.request()); } };
export class Chain {
  constructor(request) { this.request = request; }
  request() { return this.request; }
  proceed(request) { return new Response({ request, code: 200, message: 'OK', body: '' }); }
}
export default OkHttpClient;
