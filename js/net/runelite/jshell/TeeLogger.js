import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { PrintWriter } from '../../../../tools/runtime/java/io/PrintWriter.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../tools/runtime/java/lang/StringBuilder.js';

export class TeeLogger {
  static __f_TRACE_done = false;
  static get TRACE() {
    if (!TeeLogger.__f_TRACE_done) { TeeLogger.__f_TRACE_done = true; TeeLogger.__f_TRACE = "[TRACE] "; }
    return TeeLogger.__f_TRACE;
  }
  static set TRACE(v) { TeeLogger.__f_TRACE = v; TeeLogger.__f_TRACE_done = true; }
  static __f_DEBUG_done = false;
  static get DEBUG() {
    if (!TeeLogger.__f_DEBUG_done) { TeeLogger.__f_DEBUG_done = true; TeeLogger.__f_DEBUG = "[DEBUG] "; }
    return TeeLogger.__f_DEBUG;
  }
  static set DEBUG(v) { TeeLogger.__f_DEBUG = v; TeeLogger.__f_DEBUG_done = true; }
  static __f_INFO_done = false;
  static get INFO() {
    if (!TeeLogger.__f_INFO_done) { TeeLogger.__f_INFO_done = true; TeeLogger.__f_INFO = "[INFO] "; }
    return TeeLogger.__f_INFO;
  }
  static set INFO(v) { TeeLogger.__f_INFO = v; TeeLogger.__f_INFO_done = true; }
  static __f_WARN_done = false;
  static get WARN() {
    if (!TeeLogger.__f_WARN_done) { TeeLogger.__f_WARN_done = true; TeeLogger.__f_WARN = "[WARN] "; }
    return TeeLogger.__f_WARN;
  }
  static set WARN(v) { TeeLogger.__f_WARN = v; TeeLogger.__f_WARN_done = true; }
  static __f_ERROR_done = false;
  static get ERROR() {
    if (!TeeLogger.__f_ERROR_done) { TeeLogger.__f_ERROR_done = true; TeeLogger.__f_ERROR = "[ERROR] "; }
    return TeeLogger.__f_ERROR;
  }
  static set ERROR(v) { TeeLogger.__f_ERROR = v; TeeLogger.__f_ERROR_done = true; }
  delegate;
  messageConsumer;

  static __clinitDone = false;
  static __clinit() {
    if (TeeLogger.__clinitDone) return;
    TeeLogger.__clinitDone = true;
  }

  getName() {
    return "RLShell";
  }

  isTraceEnabled(...__args) {
    if (__args.length === 0) {
      return this.isTraceEnabled$0(...__args);
    }
    if (__args.length === 1) {
      return this.isTraceEnabled$1(...__args);
    }
  }

  isTraceEnabled$0() {
    return true;
  }

  isTraceEnabled$1(marker) {
    return true;
  }

  log(level, message, format) {
    let fmt = MessageFormatter.arrayFormat(message, format);
    let msg = new StringBuilder();
    msg.append(level).append(fmt.getMessage());
    let throwable = fmt.getThrowable();
    if ((throwable != null))
    {
      msg.append("\n");
      let caw = new CharArrayWriter();
      {
        const pw = new PrintWriter(caw);
        try {
          throwable.printStackTrace(pw);
        }
        finally
        {
          pw.close();
        }
      }
      msg.append(caw.toString());
    }
    this.messageConsumer.accept(msg.toString());
  }

  trace(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.trace$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.trace$2(...__args);
      if (typeof __args[0] === 'string') return this.trace$2(...__args);
      if (typeof __args[0] === 'string') return this.trace$2(...__args);
      if (typeof __args[1] === 'string') return this.trace$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.trace$3(...__args);
      if (typeof __args[1] === 'string') return this.trace$3(...__args);
      if (typeof __args[1] === 'string') return this.trace$3(...__args);
      if (typeof __args[1] === 'string') return this.trace$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'string') return this.trace$4(...__args);
    }
  }

  trace$1(msg) {
    this.delegate.trace(msg);
    this.log(TeeLogger.TRACE, msg);
  }

  trace$2(format, arg) {
    this.delegate.trace(format, arg);
    this.log(TeeLogger.TRACE, format, arg);
  }

  trace$3(format, arg1, arg2) {
    this.delegate.trace(format, arg1, arg2);
    this.log(TeeLogger.TRACE, format, arg1, arg2);
  }

  trace$2(format, arguments_) {
    this.delegate.trace(format, arguments_);
    this.log(TeeLogger.TRACE, format, arguments_);
  }

  trace$2(msg, t) {
    this.delegate.trace(msg, t);
    this.log(TeeLogger.TRACE, msg, t);
  }

  trace$2(marker, msg) {
    this.delegate.trace(marker, msg);
    this.log(TeeLogger.TRACE, msg);
  }

  trace$3(marker, format, arg) {
    this.delegate.trace(marker, format, arg);
    this.log(TeeLogger.TRACE, format, arg);
  }

  trace$4(marker, format, arg1, arg2) {
    this.delegate.trace(marker, format, arg1, arg2);
    this.log(TeeLogger.TRACE, format, arg1, arg2);
  }

  trace$3(marker, format, argArray) {
    this.delegate.trace(marker, format, argArray);
    this.log(TeeLogger.TRACE, format, argArray);
  }

  trace$3(marker, msg, t) {
    this.delegate.trace(marker, msg, t);
    this.log(TeeLogger.TRACE, msg, t);
  }

  isDebugEnabled(...__args) {
    if (__args.length === 0) {
      return this.isDebugEnabled$0(...__args);
    }
    if (__args.length === 1) {
      return this.isDebugEnabled$1(...__args);
    }
  }

  isDebugEnabled$0() {
    return true;
  }

  isDebugEnabled$1(marker) {
    return true;
  }

  debug(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.debug$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.debug$2(...__args);
      if (typeof __args[0] === 'string') return this.debug$2(...__args);
      if (typeof __args[0] === 'string') return this.debug$2(...__args);
      if (typeof __args[1] === 'string') return this.debug$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.debug$3(...__args);
      if (typeof __args[1] === 'string') return this.debug$3(...__args);
      if (typeof __args[1] === 'string') return this.debug$3(...__args);
      if (typeof __args[1] === 'string') return this.debug$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'string') return this.debug$4(...__args);
    }
  }

  debug$1(msg) {
    this.delegate.debug(msg);
    this.log(TeeLogger.DEBUG, msg);
  }

  debug$2(format, arg) {
    this.delegate.debug(format, arg);
    this.log(TeeLogger.DEBUG, format, arg);
  }

  debug$3(format, arg1, arg2) {
    this.delegate.debug(format, arg1, arg2);
    this.log(TeeLogger.DEBUG, format, arg1, arg2);
  }

  debug$2(format, arguments_) {
    this.delegate.debug(format, arguments_);
    this.log(TeeLogger.DEBUG, format, arguments_);
  }

  debug$2(msg, t) {
    this.delegate.debug(msg, t);
    this.log(TeeLogger.DEBUG, msg, t);
  }

  debug$2(marker, msg) {
    this.delegate.debug(marker, msg);
    this.log(TeeLogger.DEBUG, msg);
  }

  debug$3(marker, format, arg) {
    this.delegate.debug(marker, format, arg);
    this.log(TeeLogger.DEBUG, format, arg);
  }

  debug$4(marker, format, arg1, arg2) {
    this.delegate.debug(marker, format, arg1, arg2);
    this.log(TeeLogger.DEBUG, format, arg1, arg2);
  }

  debug$3(marker, format, arguments_) {
    this.delegate.debug(marker, format, arguments_);
    this.log(TeeLogger.DEBUG, format, arguments_);
  }

  debug$3(marker, msg, t) {
    this.delegate.debug(marker, msg, t);
    this.log(TeeLogger.DEBUG, msg, t);
  }

  isInfoEnabled(...__args) {
    if (__args.length === 0) {
      return this.isInfoEnabled$0(...__args);
    }
    if (__args.length === 1) {
      return this.isInfoEnabled$1(...__args);
    }
  }

  isInfoEnabled$0() {
    return true;
  }

  isInfoEnabled$1(marker) {
    return true;
  }

  info(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.info$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.info$2(...__args);
      if (typeof __args[0] === 'string') return this.info$2(...__args);
      if (typeof __args[0] === 'string') return this.info$2(...__args);
      if (typeof __args[1] === 'string') return this.info$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.info$3(...__args);
      if (typeof __args[1] === 'string') return this.info$3(...__args);
      if (typeof __args[1] === 'string') return this.info$3(...__args);
      if (typeof __args[1] === 'string') return this.info$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'string') return this.info$4(...__args);
    }
  }

  info$1(msg) {
    this.delegate.info(msg);
    this.log(TeeLogger.INFO, msg);
  }

  info$2(format, arg) {
    this.delegate.info(format, arg);
    this.log(TeeLogger.INFO, format, arg);
  }

  info$3(format, arg1, arg2) {
    this.delegate.info(format, arg1, arg2);
    this.log(TeeLogger.INFO, format, arg1, arg2);
  }

  info$2(format, arguments_) {
    this.delegate.info(format, arguments_);
    this.log(TeeLogger.INFO, format, arguments_);
  }

  info$2(msg, t) {
    this.delegate.info(msg, t);
    this.log(TeeLogger.INFO, msg, t);
  }

  info$2(marker, msg) {
    this.delegate.info(marker, msg);
    this.log(TeeLogger.INFO, msg);
  }

  info$3(marker, format, arg) {
    this.delegate.info(marker, format, arg);
    this.log(TeeLogger.INFO, format, arg);
  }

  info$4(marker, format, arg1, arg2) {
    this.delegate.info(marker, format, arg1, arg2);
    this.log(TeeLogger.INFO, format, arg1, arg2);
  }

  info$3(marker, format, arguments_) {
    this.delegate.info(marker, format, arguments_);
    this.log(TeeLogger.INFO, format, arguments_);
  }

  info$3(marker, msg, t) {
    this.delegate.info(marker, msg, t);
    this.log(TeeLogger.INFO, msg, t);
  }

  isWarnEnabled(...__args) {
    if (__args.length === 0) {
      return this.isWarnEnabled$0(...__args);
    }
    if (__args.length === 1) {
      return this.isWarnEnabled$1(...__args);
    }
  }

  isWarnEnabled$0() {
    return true;
  }

  isWarnEnabled$1(marker) {
    return true;
  }

  warn(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.warn$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.warn$2(...__args);
      if (typeof __args[0] === 'string') return this.warn$2(...__args);
      if (typeof __args[0] === 'string') return this.warn$2(...__args);
      if (typeof __args[1] === 'string') return this.warn$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.warn$3(...__args);
      if (typeof __args[1] === 'string') return this.warn$3(...__args);
      if (typeof __args[1] === 'string') return this.warn$3(...__args);
      if (typeof __args[1] === 'string') return this.warn$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'string') return this.warn$4(...__args);
    }
  }

  warn$1(msg) {
    this.delegate.warn(msg);
    this.log(TeeLogger.WARN, msg);
  }

  warn$2(format, arg) {
    this.delegate.warn(format, arg);
    this.log(TeeLogger.WARN, format, arg);
  }

  warn$2(format, arguments_) {
    this.delegate.warn(format, arguments_);
    this.log(TeeLogger.WARN, format, arguments_);
  }

  warn$3(format, arg1, arg2) {
    this.delegate.warn(format, arg1, arg2);
    this.log(TeeLogger.WARN, format, arg1, arg2);
  }

  warn$2(msg, t) {
    this.delegate.warn(msg, t);
    this.log(TeeLogger.WARN, msg, t);
  }

  warn$2(marker, msg) {
    this.delegate.warn(marker, msg);
    this.log(TeeLogger.WARN, msg);
  }

  warn$3(marker, format, arg) {
    this.delegate.warn(marker, format, arg);
    this.log(TeeLogger.WARN, format, arg);
  }

  warn$4(marker, format, arg1, arg2) {
    this.delegate.warn(marker, format, arg1, arg2);
    this.log(TeeLogger.WARN, format, arg1, arg2);
  }

  warn$3(marker, format, arguments_) {
    this.delegate.warn(marker, format, arguments_);
    this.log(TeeLogger.WARN, format, arguments_);
  }

  warn$3(marker, msg, t) {
    this.delegate.warn(marker, msg, t);
    this.log(TeeLogger.WARN, msg, t);
  }

  isErrorEnabled(...__args) {
    if (__args.length === 0) {
      return this.isErrorEnabled$0(...__args);
    }
    if (__args.length === 1) {
      return this.isErrorEnabled$1(...__args);
    }
  }

  isErrorEnabled$0() {
    return true;
  }

  isErrorEnabled$1(marker) {
    return true;
  }

  error(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.error$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.error$2(...__args);
      if (typeof __args[0] === 'string') return this.error$2(...__args);
      if (typeof __args[0] === 'string') return this.error$2(...__args);
      if (typeof __args[1] === 'string') return this.error$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.error$3(...__args);
      if (typeof __args[1] === 'string') return this.error$3(...__args);
      if (typeof __args[1] === 'string') return this.error$3(...__args);
      if (typeof __args[1] === 'string') return this.error$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'string') return this.error$4(...__args);
    }
  }

  error$1(msg) {
    this.delegate.error(msg);
    this.log(TeeLogger.ERROR, msg);
  }

  error$2(format, arg) {
    this.delegate.error(format, arg);
    this.log(TeeLogger.ERROR, format, arg);
  }

  error$3(format, arg1, arg2) {
    this.delegate.error(format, arg1, arg2);
    this.log(TeeLogger.ERROR, format, arg1, arg2);
  }

  error$2(format, arguments_) {
    this.delegate.error(format, arguments_);
    this.log(TeeLogger.ERROR, format, arguments_);
  }

  error$2(msg, t) {
    this.delegate.error(msg, t);
    this.log(TeeLogger.ERROR, msg, t);
  }

  error$2(marker, msg) {
    this.delegate.error(marker, msg);
    this.log(TeeLogger.ERROR, msg);
  }

  error$3(marker, format, arg) {
    this.delegate.error(marker, format, arg);
    this.log(TeeLogger.ERROR, format, arg);
  }

  error$4(marker, format, arg1, arg2) {
    this.delegate.error(marker, format, arg1, arg2);
    this.log(TeeLogger.ERROR, format, arg1, arg2);
  }

  error$3(marker, format, arguments_) {
    this.delegate.error(marker, format, arguments_);
    this.log(TeeLogger.ERROR, format, arguments_);
  }

  error$3(marker, msg, t) {
    this.delegate.error(marker, msg, t);
    this.log(TeeLogger.ERROR, msg, t);
  }

}

