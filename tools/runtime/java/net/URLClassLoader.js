/** java.net.URLClassLoader — no-op class loader for the port. */
export class URLClassLoader {
  constructor(urls = []) { this.urls = urls; }
  static newInstance(urls, parent) { return new URLClassLoader(urls); }
  getURLs() { return this.urls; }
  findClass(name) { throw new Error(`ClassNotFoundException: ${name}`); }
  loadClass(name) { return this.findClass(name); }
  findResource(name) { return null; }
  getResources(name) { return []; }
  close() {}
}
export default URLClassLoader;
