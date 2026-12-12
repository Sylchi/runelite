import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { NPC } from '../NPC.js';

export class NpcDespawned {
  npc;

  static __clinitDone = false;
  static __clinit() {
    if (NpcDespawned.__clinitDone) return;
    NpcDespawned.__clinitDone = true;
  }

  getActor() {
    return this.npc;
  }

}

