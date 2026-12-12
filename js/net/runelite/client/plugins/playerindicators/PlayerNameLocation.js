import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PlayerNameLocation {
  static DISABLED = Object.assign(new PlayerNameLocation(), { __enumName: "DISABLED" });
  static ABOVE_HEAD = Object.assign(new PlayerNameLocation(), { __enumName: "ABOVE_HEAD" });
  static MODEL_CENTER = Object.assign(new PlayerNameLocation(), { __enumName: "MODEL_CENTER" });
  static MODEL_RIGHT = Object.assign(new PlayerNameLocation(), { __enumName: "MODEL_RIGHT" });
  name() { return this.__enumName; }
  static values() { return [PlayerNameLocation.DISABLED, PlayerNameLocation.ABOVE_HEAD, PlayerNameLocation.MODEL_CENTER, PlayerNameLocation.MODEL_RIGHT]; }

  name;

  constructor(a0) {
    this.name = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerNameLocation.__clinitDone) return;
    PlayerNameLocation.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

