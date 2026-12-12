import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';

export class ItemRequirement {
  static __clinitDone = false;
  static __clinit() {
    if (ItemRequirement.__clinitDone) return;
    ItemRequirement.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
  }

  fulfilledBy$1(items) {
  }

  getCollectiveName(client) {
  }

}

