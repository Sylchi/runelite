import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Iterable } from '../../../../tools/runtime/java/lang/Iterable.js';

export class IndexedObjectSet extends Iterable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (IndexedObjectSet.__clinitDone) return;
    IndexedObjectSet.__clinitDone = true;
  }

  byIndex(index) {
  }

  stream() {
    return StreamSupport.stream(this.spliterator(), false);
  }

  spliterator() {
    return Spliterators.spliteratorUnknownSize(this.iterator(), (Spliterator.DISTINCT | Spliterator.ORDERED));
  }

}

