import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Requirement } from './Requirement.js';
import { Joiner } from '../../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';

export class OrRequirement {
  requirements;

  static __fieldAnns = {
    requirements: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    1: [{ type: "Requirement" }],
  };

  constructor(reqs) {
    (this.requirements = ImmutableList.copyOf(reqs));
  }

  static __clinitDone = false;
  static __clinit() {
    if (OrRequirement.__clinitDone) return;
    OrRequirement.__clinitDone = true;
  }

  toString() {
    return Joiner.on(" or ").join(this.requirements);
  }

  satisfiesRequirement(client) {
    for (const r of getRequirements())
    {
      if (r.satisfiesRequirement(client))
      {
        return true;
      }
    }
    return false;
  }

}

