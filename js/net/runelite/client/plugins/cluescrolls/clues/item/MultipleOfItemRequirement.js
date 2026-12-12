import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';
import { ItemComposition } from '../../../../../api/ItemComposition.js';

export class MultipleOfItemRequirement {
  itemId = 0;
  quantity = 0;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(itemId, quantity) {
    (this.itemId = itemId);
    (this.quantity = quantity);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MultipleOfItemRequirement.__clinitDone) return;
    MultipleOfItemRequirement.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
    return (itemId == this.itemId);
  }

  fulfilledBy$1(items) {
    let quantityFound = 0;
    for (const item of items)
    {
      if ((item.getId() == this.itemId))
      {
        (quantityFound += item.getQuantity());
        if ((quantityFound >= this.quantity))
        {
          return true;
        }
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
    return ((definition.getName() + " x") + this.quantity);
  }

}

