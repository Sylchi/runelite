/** java.lang.Thread — minimal thread stand-in (runs synchronously when started). */
export class Thread {
  constructor(runnable, name) {
    this.runnable = runnable || null;
    this.name = name || `Thread-${Thread.__n = (Thread.__n || 0) + 1}`;
    this.daemon = false;
    this.priority = 5;
    this.state = 'new';
  }
  static currentThread() { return new Thread(null, 'main'); }
  static sleep(ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) { /* spin */ }
  }
  static yield() {}
  start() { this.state = 'runnable'; if (this.runnable) this.runnable.run(); this.state = 'terminated'; }
  run() { if (this.runnable) this.runnable.run(); }
  interrupt() {}
  isInterrupted() { return false; }
  isAlive() { return this.state === 'runnable'; }
  join() {}
  join_(ms) {}
  setDaemon(d) { this.daemon = d; return this; }
  isDaemon() { return this.daemon; }
  setPriority(p) { this.priority = p; return this; }
  getPriority() { return this.priority; }
  setName(n) { this.name = n; return this; }
  getName() { return this.name; }
  getId() { return 1; }
}
export default Thread;
