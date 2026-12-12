import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Requirement } from './Requirement.js';
import { Client } from '../../../api/Client.js';

export class CombatLevelRequirement {
  level = 0;

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (CombatLevelRequirement.__clinitDone) return;
    CombatLevelRequirement.__clinitDone = true;
  }

  toString() {
    return ((this.level + " ") + "Combat");
  }

  satisfiesRequirement(client) {
    return ((client.getLocalPlayer() != null) && (client.getLocalPlayer().getCombatLevel() >= this.level));
  }

}

