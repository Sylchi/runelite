import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FilterInputStream } from '../../../../../tools/runtime/java/io/FilterInputStream.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';

export class CountingInputStream extends FilterInputStream {
  changed;
  read = 0;

  static __ctorParams = {
    2: [{ type: "InputStream", ctor: () => InputStream }, { type: "IntConsumer" }],
  };

  constructor(in_, changed) {
    super(in_);
    (this.changed = changed);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CountingInputStream.__clinitDone) return;
    CountingInputStream.__clinitDone = true;
  }

  read(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.read$3(...__args);
    }
    if (__args.length === 0) {
      return this.read$0(...__args);
    }
  }

  read$3(b, off, len) {
    let thisRead = super.read(b, off, len);
    if ((thisRead > 0))
    {
      (this.read += thisRead);
    }
    this.changed.accept(this.read);
    return thisRead;
  }

  read$0() {
    let val = super.read();
    if ((val != (-1)))
    {
      (this.read++);
    }
    return val;
  }

  skip(n) {
    let thisRead = in_.skip(n);
    (this.read += thisRead);
    this.changed.accept(this.read);
    return thisRead;
  }

  markSupported() {
    return false;
  }

}

