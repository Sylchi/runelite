import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class RunnableExceptionLogger {
  runnable;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (RunnableExceptionLogger.__clinitDone) return;
    RunnableExceptionLogger.__clinitDone = true;
  }

  run() {
    try {
      this.runnable.run();
    }
    catch (ex)
    {
      RunnableExceptionLogger.log.error("Uncaught exception in runnable {}", this.runnable, ex);
      throw ex;
    }
  }

  static wrap(runnable) {
    RunnableExceptionLogger.__clinit();
    return new RunnableExceptionLogger(runnable);
  }

}

