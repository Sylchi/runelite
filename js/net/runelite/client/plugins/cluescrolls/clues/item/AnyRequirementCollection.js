import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { Item } from '../../../../../api/Item.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class AnyRequirementCollection {
  name;
  requirements;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "ItemRequirement" }],
  };

  constructor(name, requirements) {
    (this.name = name);
    (this.requirements = requirements);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AnyRequirementCollection.__clinitDone) return;
    AnyRequirementCollection.__clinitDone = true;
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
      if (requirement.fulfilledBy(items))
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

