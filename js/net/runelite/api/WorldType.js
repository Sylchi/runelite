import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Collection } from '../../../../tools/runtime/java/util/Collection.js';
import { EnumSet } from '../../../../tools/runtime/java/util/EnumSet.js';

export class WorldType {
  static MEMBERS = Object.assign(new WorldType(), { __enumName: "MEMBERS" });
  static PVP = Object.assign(new WorldType(), { __enumName: "PVP" });
  static BOUNTY = Object.assign(new WorldType(), { __enumName: "BOUNTY" });
  static PVP_ARENA = Object.assign(new WorldType(), { __enumName: "PVP_ARENA" });
  static SKILL_TOTAL = Object.assign(new WorldType(), { __enumName: "SKILL_TOTAL" });
  static QUEST_SPEEDRUNNING = Object.assign(new WorldType(), { __enumName: "QUEST_SPEEDRUNNING" });
  static HIGH_RISK = Object.assign(new WorldType(), { __enumName: "HIGH_RISK" });
  static HARDCORE_MAIN = Object.assign(new WorldType(), { __enumName: "HARDCORE_MAIN" });
  static LAST_MAN_STANDING = Object.assign(new WorldType(), { __enumName: "LAST_MAN_STANDING" });
  static BETA_WORLD = Object.assign(new WorldType(), { __enumName: "BETA_WORLD" });
  static LEGACY_ONLY = Object.assign(new WorldType(), { __enumName: "LEGACY_ONLY" });
  static EOC_ONLY = Object.assign(new WorldType(), { __enumName: "EOC_ONLY" });
  static NOSAVE_MODE = Object.assign(new WorldType(), { __enumName: "NOSAVE_MODE" });
  static TOURNAMENT_WORLD = Object.assign(new WorldType(), { __enumName: "TOURNAMENT_WORLD" });
  static FRESH_START_WORLD = Object.assign(new WorldType(), { __enumName: "FRESH_START_WORLD" });
  static DEADMAN = Object.assign(new WorldType(), { __enumName: "DEADMAN" });
  static SEASONAL = Object.assign(new WorldType(), { __enumName: "SEASONAL" });
  name() { return this.__enumName; }
  static values() { return [WorldType.MEMBERS, WorldType.PVP, WorldType.BOUNTY, WorldType.PVP_ARENA, WorldType.SKILL_TOTAL, WorldType.QUEST_SPEEDRUNNING, WorldType.HIGH_RISK, WorldType.HARDCORE_MAIN, WorldType.LAST_MAN_STANDING, WorldType.BETA_WORLD, WorldType.LEGACY_ONLY, WorldType.EOC_ONLY, WorldType.NOSAVE_MODE, WorldType.TOURNAMENT_WORLD, WorldType.FRESH_START_WORLD, WorldType.DEADMAN, WorldType.SEASONAL]; }

  mask = 0;
  static PVP_WORLD_TYPES = EnumSet.of_(WorldType.DEADMAN, WorldType.PVP);

  constructor(a0) {
    this.mask = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldType.__clinitDone) return;
    WorldType.__clinitDone = true;
  }

  static fromMask(mask) {
    WorldType.__clinit();
    let types = EnumSet.noneOf((WorldType).class);
    for (const type of WorldType.values())
    {
      if (((mask & type.mask) != 0))
      {
        types.add(type);
      }
    }
    return types;
  }

  static toMask(types) {
    WorldType.__clinit();
    let mask = 0;
    for (const type of types)
    {
      (mask |= type.mask);
    }
    return mask;
  }

  static isPvpWorld(worldTypes) {
    WorldType.__clinit();
    return worldTypes.stream().anyMatch(__mref(WorldType.PVP_WORLD_TYPES, "contains"));
  }

}

