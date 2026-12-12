import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Item } from '../../api/Item.js';
import { Skill } from '../../api/Skill.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PartyMember {
  memberId;
  displayName = "<unknown>";
  loggedIn;
  avatar;
  coord;
  runEnergy = 0;
  specEnergy = 0;
  vengeanceActive;
  statBase = new Int32Array(Skill.values().length);
  statBoost = new Int32Array(Skill.values().length);
  inv;
  worn;
  prayers;
  runepouch;
  quiver;

  static __fieldAnns = {
    memberId: { type: "long", anns: ["Getter"] },
    displayName: { type: "String", anns: ["Getter"], ctor: () => String },
    loggedIn: { type: "boolean", anns: ["Getter"] },
    avatar: { type: "BufferedImage", anns: ["Getter"], ctor: () => BufferedImage },
    coord: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    runEnergy: { type: "int", anns: ["Getter"] },
    specEnergy: { type: "int", anns: ["Getter"] },
    vengeanceActive: { type: "boolean", anns: ["Getter"] },
    inv: { type: "Item", anns: ["Getter"], ctor: () => Item },
    worn: { type: "Item", anns: ["Getter"], ctor: () => Item },
    prayers: { type: "Set", anns: ["Getter"] },
    runepouch: { type: "Item", anns: ["Getter"], ctor: () => Item },
    quiver: { type: "Item", anns: ["Getter"], ctor: () => Item },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PartyMember.__clinitDone) return;
    PartyMember.__clinitDone = true;
  }

  getStatBase(s) {
    return this.statBase[s.ordinal()];
  }

  getStatBoost(s) {
    return this.statBoost[s.ordinal()];
  }

}

