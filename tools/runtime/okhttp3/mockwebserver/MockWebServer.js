/** okhttp3.mockwebserver.MockWebServer — loopback stub server. */
export class MockWebServer {
  constructor() { this.port = 0; this.requests = []; this.responses = []; this.dispatcherFn = null; }
  start() { this.port = 8080 + Math.floor(Math.random() * 1000); return this; }
  start(port) { this.port = port || 0; return this; }
  shutdown() {}
  urlByHost() { return `http://localhost:${this.port}`; }
  url(path) { return `http://localhost:${this.port}${path || ''}`; }
  baseUrl() { return `http://localhost:${this.port}/`; }
  hostName() { return 'localhost'; }
  port() { return this.port; }
  enqueue(Response) { this.responses.push(Response); return this; }
  enqueueSocket(policy) { return this; }
  setDispatcher(d) { this.dispatcherFn = d; return this; }
  dispatch(bookedResponse) { return this.responses.shift() || bookedResponse; }
  takeRequest() { return this.requests.shift() || null; }
  readRequest() { return this.requests.shift() || null; }
  getRequestCount() { return this.requests.length; }
}
export default MockWebServer;
