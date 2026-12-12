import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';
import { ItemComposition } from '../../../../../api/ItemComposition.js';

export class SingleItemRequirement {
  itemId = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(itemId) {
    (this.itemId = itemId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SingleItemRequirement.__clinitDone) return;
    SingleItemRequirement.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
    return (this.itemId == itemId);
  }

  fulfilledBy$1(items) {
    for (const item of items)
    {
      if ((item.getId() == this.itemId))
      {
        return true;
      }
    }
    return false;
  }

  getCollectiveName(client) {
    let definition = client.getItemDefinition(this.itemId);
    if ((definition == null))
    {
      return "N/A";
    }
    return definition.getName();
  }

}

