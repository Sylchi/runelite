import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { LocalPoint } from '../../api/coords/LocalPoint.js';

export class ItemStack {
  id = 0;
  quantity = 0;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
    3: [{ type: "int" }, { type: "int" }, { type: "LocalPoint", ctor: () => LocalPoint }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && __args[2] instanceof LocalPoint) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(id, quantity) {
    (this.id = id);
    (this.quantity = quantity);
  }

  __ctor1(id, quantity, location) {
    (this.id = id);
    (this.quantity = quantity);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStack.__clinitDone) return;
    ItemStack.__clinitDone = true;
  }

  getLocation() {
    return null;
  }

}

