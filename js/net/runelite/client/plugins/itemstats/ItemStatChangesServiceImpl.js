import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemStatChangesService } from './ItemStatChangesService.js';
import { ItemStatChanges } from './ItemStatChanges.js';

export class ItemStatChangesServiceImpl {
  itemstatchanges;

  static __ctorParams = {
    1: [{ type: "ItemStatChanges", ctor: () => ItemStatChanges }],
  };

  constructor(itemstatchanges) {
    (this.itemstatchanges = itemstatchanges);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatChangesServiceImpl.__clinitDone) return;
    ItemStatChangesServiceImpl.__clinitDone = true;
  }

  getItemStatChanges(id) {
    return this.itemstatchanges.get_(id);
  }

}

