import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class RangeItemRequirement {
  name;
  startItemId = 0;
  endItemId = 0;

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }],
  };

  constructor(name, startItemId, endItemId) {
    (this.name = name);
    (this.startItemId = startItemId);
    (this.endItemId = endItemId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RangeItemRequirement.__clinitDone) return;
    RangeItemRequirement.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
    return ((itemId >= this.startItemId) && (itemId <= this.endItemId));
  }

  fulfilledBy$1(items) {
    for (const item of items)
    {
      if (((item.getId() >= this.startItemId) && (item.getId() <= this.endItemId)))
      {
        return true;
      }
    }
    return false;
  }

  getCollectiveName(client) {
    return this.name;
  }

}

