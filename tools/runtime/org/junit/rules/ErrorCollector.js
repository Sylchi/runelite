/** org.junit.rules.ErrorCollector — collects test errors instead of failing fast. */
export class ErrorCollector {
  constructor() { this.errors = []; }
  addError(t) {
    const e = typeof t === 'string' ? new Error(t) : t;
    this.errors.push(e);
    return this;
  }
  checkThat(asssert) {
    try { (typeof asssert === 'function' ? asssert() : asssert); } catch (e) { this.errors.push(e); }
    return this;
  }
  check(runnable) {
    try { runnable(); } catch (e) { this.errors.push(e); }
    return this;
  }
  getErrorCount() { return this.errors.length; }
  toThrowable() {
    if (!this.errors.length) return null;
    const e = new Error(`${this.errors.length} error(s): ${this.errors.map((x) => x.message).join('; ')}`);
    e.causes = this.errors;
    return e;
  }
}
export default ErrorCollector;
