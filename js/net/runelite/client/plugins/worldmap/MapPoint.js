import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldMapPoint } from '../../ui/overlay/worldmap/WorldMapPoint.js';

export class MapPoint extends WorldMapPoint {
  type;

  static __fieldAnns = {
    type: { type: "Type", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MapPoint.__clinitDone) return;
    MapPoint.__clinitDone = true;
  }

}


export class Type {
  static TELEPORT = Object.assign(new Type(), { __enumName: "TELEPORT" });
  static RUNECRAFT_ALTAR = Object.assign(new Type(), { __enumName: "RUNECRAFT_ALTAR" });
  static MINING_SITE = Object.assign(new Type(), { __enumName: "MINING_SITE" });
  static DUNGEON = Object.assign(new Type(), { __enumName: "DUNGEON" });
  static HUNTER = Object.assign(new Type(), { __enumName: "HUNTER" });
  static FISHING = Object.assign(new Type(), { __enumName: "FISHING" });
  static KOUREND_TASK = Object.assign(new Type(), { __enumName: "KOUREND_TASK" });
  static FARMING_PATCH = Object.assign(new Type(), { __enumName: "FARMING_PATCH" });
  static TRANSPORTATION = Object.assign(new Type(), { __enumName: "TRANSPORTATION" });
  static MINIGAME = Object.assign(new Type(), { __enumName: "MINIGAME" });
  static FAIRY_RING = Object.assign(new Type(), { __enumName: "FAIRY_RING" });
  static AGILITY_COURSE = Object.assign(new Type(), { __enumName: "AGILITY_COURSE" });
  static AGILITY_SHORTCUT = Object.assign(new Type(), { __enumName: "AGILITY_SHORTCUT" });
  static QUEST = Object.assign(new Type(), { __enumName: "QUEST" });
  static RARE_TREE = Object.assign(new Type(), { __enumName: "RARE_TREE" });
  static MOORING_POINT = Object.assign(new Type(), { __enumName: "MOORING_POINT" });
  static SALVAGING = Object.assign(new Type(), { __enumName: "SALVAGING" });
  name() { return this.__enumName; }
  static values() { return [Type.TELEPORT, Type.RUNECRAFT_ALTAR, Type.MINING_SITE, Type.DUNGEON, Type.HUNTER, Type.FISHING, Type.KOUREND_TASK, Type.FARMING_PATCH, Type.TRANSPORTATION, Type.MINIGAME, Type.FAIRY_RING, Type.AGILITY_COURSE, Type.AGILITY_SHORTCUT, Type.QUEST, Type.RARE_TREE, Type.MOORING_POINT, Type.SALVAGING]; }

  static __clinitDone = false;
  static __clinit() {
    if (Type.__clinitDone) return;
    Type.__clinitDone = true;
  }

}

