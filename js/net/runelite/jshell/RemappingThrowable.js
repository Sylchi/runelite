import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { Stream } from '../../../../tools/runtime/java/util/stream/Stream.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class RemappingThrowable extends Throwable {
  source;
  offsets;
  wrapped;
  dejaVu;

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "Map" }, { type: "Throwable" }],
    4: [{ type: "String", ctor: () => String }, { type: "Map" }, { type: "Throwable" }, { type: "Map" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(source, offsets, other) {
    this.__ctor1(source, offsets, other, new HashMap());
  }

  __ctor1(source, offsets, other, dejaVu) {
    (this.source = source);
    (this.offsets = offsets);
    (this.wrapped = other);
    (this.dejaVu = dejaVu);
    dejaVu.put(this.wrapped, this);
    setStackTrace(Stream.of_(this.wrapped.getStackTrace()).map((e) => {
      let boxOffset = offsets.get_(e.getFileName());
      if ((boxOffset == null))
      {
        return e;
      }
      let offset = boxOffset;
      let line = e.getLineNumber();
      for (let i = 0; ((i <= offset) && (i < source.length)); (i++))
      {
        if ((source.charCodeAt(i) == 10))
        {
          (line++);
        }
      }
      return new StackTraceElement((Strings.isNullOrEmpty(e.getClassName()) ? "Shell" : e.getClassName()), (Strings.isNullOrEmpty(e.getMethodName()) ? "global" : e.getMethodName()), "", line);
}).toArray(__mref(StackTraceElement, "new")));
    if ((this.wrapped.getCause() != null))
    {
      initCause(this.remap(this.wrapped.getCause()));
    }
    for (const suppressed of this.wrapped.getSuppressed())
    {
      addSuppressed(this.remap(suppressed));
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (RemappingThrowable.__clinitDone) return;
    RemappingThrowable.__clinitDone = true;
  }

  remap(other) {
    let remap = this.dejaVu.get_(other);
    if ((remap == null))
    {
      (remap = new RemappingThrowable(this.source, this.offsets, other, this.dejaVu));
    }
    return remap;
  }

  getMessage() {
    return this.wrapped.getMessage();
  }

  getLocalizedMessage() {
    return this.wrapped.getLocalizedMessage();
  }

  fillInStackTrace() {
    return this;
  }

  toString() {
    let className;
    if ((this.wrapped instanceof EvalException))
    {
      (className = this.wrapped.getExceptionClassName());
    }
    else
    {
      (className = this.wrapped.getClass().getName());
    }
    let message = this.wrapped.getLocalizedMessage();
    if ((message == null))
    {
      return className;
    }
    return ((className + ": ") + message);
  }

}

