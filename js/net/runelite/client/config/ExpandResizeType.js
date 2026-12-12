import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ExpandResizeType {
  static KEEP_WINDOW_SIZE = Object.assign(new ExpandResizeType(), { __enumName: "KEEP_WINDOW_SIZE" });
  static KEEP_GAME_SIZE = Object.assign(new ExpandResizeType(), { __enumName: "KEEP_GAME_SIZE" });
  name() { return this.__enumName; }
  static values() { return [ExpandResizeType.KEEP_WINDOW_SIZE, ExpandResizeType.KEEP_GAME_SIZE]; }

  type;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ExpandResizeType.__clinitDone) return;
    ExpandResizeType.__clinitDone = true;
  }

  toString() {
    return this.type;
  }

}

