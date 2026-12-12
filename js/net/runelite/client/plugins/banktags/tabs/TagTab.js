import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TagTab {
  tag;
  iconItemId = 0;

  getTag() {
    return this.tag;
  }

  setTag(v) {
    this.tag = v;
  }

  getIconItemId() {
    return this.iconItemId;
  }

  setIconItemId(v) {
    this.iconItemId = v;
  }

  static __ctorParams = {
    2: [{ type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(iconItemId, tag) {
    (this.iconItemId = iconItemId);
    (this.tag = tag);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TagTab.__clinitDone) return;
    TagTab.__clinitDone = true;
  }

}

