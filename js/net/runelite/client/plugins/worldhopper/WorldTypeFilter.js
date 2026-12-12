import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class WorldTypeFilter {
  static NORMAL = Object.assign(new WorldTypeFilter(), { __enumName: "NORMAL" });
  static DEADMAN = Object.assign(new WorldTypeFilter(), { __enumName: "DEADMAN" });
  static SEASONAL = Object.assign(new WorldTypeFilter(), { __enumName: "SEASONAL" });
  static QUEST_SPEEDRUNNING = Object.assign(new WorldTypeFilter(), { __enumName: "QUEST_SPEEDRUNNING" });
  static FRESH_START_WORLD = Object.assign(new WorldTypeFilter(), { __enumName: "FRESH_START_WORLD" });
  static PVP = Object.assign(new WorldTypeFilter(), { __enumName: "PVP" });
  static SKILL_TOTAL = Object.assign(new WorldTypeFilter(), { __enumName: "SKILL_TOTAL" });
  static HIGH_RISK = Object.assign(new WorldTypeFilter(), { __enumName: "HIGH_RISK" });
  static BOUNTY_HUNTER = Object.assign(new WorldTypeFilter(), { __enumName: "BOUNTY_HUNTER" });
  static HARDCORE_MAIN = Object.assign(new WorldTypeFilter(), { __enumName: "HARDCORE_MAIN" });
  name() { return this.__enumName; }
  static values() { return [WorldTypeFilter.NORMAL, WorldTypeFilter.DEADMAN, WorldTypeFilter.SEASONAL, WorldTypeFilter.QUEST_SPEEDRUNNING, WorldTypeFilter.FRESH_START_WORLD, WorldTypeFilter.PVP, WorldTypeFilter.SKILL_TOTAL, WorldTypeFilter.HIGH_RISK, WorldTypeFilter.BOUNTY_HUNTER, WorldTypeFilter.HARDCORE_MAIN]; }

  static __clinitDone = false;
  static __clinit() {
    if (WorldTypeFilter.__clinitDone) return;
    WorldTypeFilter.__clinitDone = true;
  }

  matches(types) {
  }

}

