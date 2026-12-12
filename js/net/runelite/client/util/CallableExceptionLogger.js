import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class CallableExceptionLogger {
  callable;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (CallableExceptionLogger.__clinitDone) return;
    CallableExceptionLogger.__clinitDone = true;
  }

  call() {
    try {
      return this.callable.call();
    }
    catch (ex)
    {
      CallableExceptionLogger.log.error("Uncaught exception in callable {}", this.callable, ex);
      throw ex;
    }
  }

  static wrap(callable) {
    CallableExceptionLogger.__clinit();
    return new CallableExceptionLogger(callable);
  }

}

