import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { StructComposition } from '../StructComposition.js';

export class PostStructComposition {
  structComposition;

  getStructComposition() {
    return this.structComposition;
  }

  setStructComposition(v) {
    this.structComposition = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PostStructComposition.__clinitDone) return;
    PostStructComposition.__clinitDone = true;
  }

}

