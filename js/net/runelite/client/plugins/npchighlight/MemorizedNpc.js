import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MemorizedNpc {
  npcIndex = 0;
  npcName;
  npcSize = 0;
  diedOnTick = 0;
  respawnTime = 0;
  possibleRespawnLocations;

  static __fieldAnns = {
    npcIndex: { type: "int", anns: ["Getter"] },
    npcName: { type: "String", anns: ["Getter"], ctor: () => String },
    npcSize: { type: "int", anns: ["Getter"] },
    diedOnTick: { type: "int", anns: ["Getter","Setter"] },
    respawnTime: { type: "int", anns: ["Getter","Setter"] },
    possibleRespawnLocations: { type: "List", anns: ["Getter","Setter"], ctor: () => List },
  };

  static __ctorParams = {
    1: [{ type: "NPC" }],
  };

  constructor(npc) {
    (this.npcName = npc.getName());
    (this.npcIndex = npc.getIndex());
    (this.possibleRespawnLocations = new ArrayList(2));
    (this.respawnTime = (-1));
    (this.diedOnTick = (-1));
    let composition = npc.getTransformedComposition();
    if ((composition != null))
    {
      (this.npcSize = composition.getSize());
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (MemorizedNpc.__clinitDone) return;
    MemorizedNpc.__clinitDone = true;
  }

}

