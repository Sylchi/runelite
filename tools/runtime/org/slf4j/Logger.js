/** org.slf4j.Logger — hand-written logger interface (no-op by default). */

export class Logger {
  constructor(name) { this.name = name; }

  trace(msg) { }
  debug(msg) { }
  info(msg) { }
  warn(msg) { }
  error(msg) { }

  tracef(fmt, ...args) { }
  debugf(fmt, ...args) { }
  infof(fmt, ...args) { }
  warnf(fmt, ...args) { }
  errorf(fmt, ...args) { }

  isTraceEnabled() { return false; }
  isDebugEnabled() { return false; }
  isInfoEnabled() { return false; }
  isWarnEnabled() { return false; }
  isErrorEnabled() { return true; }

  getName() { return this.name; }
}