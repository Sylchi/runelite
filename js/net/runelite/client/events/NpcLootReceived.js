import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { NPC } from '../../api/NPC.js';

export class NpcLootReceived {
  npc;
  items;

  static __clinitDone = false;
  static __clinit() {
    if (NpcLootReceived.__clinitDone) return;
    NpcLootReceived.__clinitDone = true;
  }

}

