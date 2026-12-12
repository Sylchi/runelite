import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { NPC } from '../NPC.js';
import { NPCComposition } from '../NPCComposition.js';

export class NpcChanged {
  npc;
  old;

  static __clinitDone = false;
  static __clinit() {
    if (NpcChanged.__clinitDone) return;
    NpcChanged.__clinitDone = true;
  }

}

