import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class AllRequirementsCollection {
  name;
  requirements;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "ItemRequirement" }],
    1: [{ type: "ItemRequirement" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(name, requirements) {
    (this.name = name);
    (this.requirements = requirements);
  }

  __ctor1(requirements) {
    this.__ctor0("N/A", requirements);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AllRequirementsCollection.__clinitDone) return;
    AllRequirementsCollection.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
    for (const requirement of this.requirements)
    {
      if (requirement.fulfilledBy(itemId))
      {
        return true;
      }
    }
    return false;
  }

  fulfilledBy$1(items) {
    for (const requirement of this.requirements)
    {
      if ((!requirement.fulfilledBy(items)))
      {
        return false;
      }
    }
    return true;
  }

  getCollectiveName(client) {
    return this.name;
  }

}

