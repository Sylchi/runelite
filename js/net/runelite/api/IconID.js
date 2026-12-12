import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class IconID {
  static PLAYER_MODERATOR = Object.assign(new IconID(), { __enumName: "PLAYER_MODERATOR" });
  static JAGEX_MODERATOR = Object.assign(new IconID(), { __enumName: "JAGEX_MODERATOR" });
  static IRONMAN = Object.assign(new IconID(), { __enumName: "IRONMAN" });
  static ULTIMATE_IRONMAN = Object.assign(new IconID(), { __enumName: "ULTIMATE_IRONMAN" });
  static DMM_SKULL_5_KEYS = Object.assign(new IconID(), { __enumName: "DMM_SKULL_5_KEYS" });
  static DMM_SKULL_4_KEYS = Object.assign(new IconID(), { __enumName: "DMM_SKULL_4_KEYS" });
  static DMM_SKULL_3_KEYS = Object.assign(new IconID(), { __enumName: "DMM_SKULL_3_KEYS" });
  static DMM_SKULL_2_KEYS = Object.assign(new IconID(), { __enumName: "DMM_SKULL_2_KEYS" });
  static DMM_SKULL_1_KEYS = Object.assign(new IconID(), { __enumName: "DMM_SKULL_1_KEYS" });
  static SKULL = Object.assign(new IconID(), { __enumName: "SKULL" });
  static HARDCORE_IRONMAN = Object.assign(new IconID(), { __enumName: "HARDCORE_IRONMAN" });
  static NO_ENTRY = Object.assign(new IconID(), { __enumName: "NO_ENTRY" });
  static CHAIN_LINK = Object.assign(new IconID(), { __enumName: "CHAIN_LINK" });
  static BOUNTY_HUNTER_EMBLEM = Object.assign(new IconID(), { __enumName: "BOUNTY_HUNTER_EMBLEM" });
  static LEAGUE = Object.assign(new IconID(), { __enumName: "LEAGUE" });
  static GROUP_IRONMAN = Object.assign(new IconID(), { __enumName: "GROUP_IRONMAN" });
  static HARDCORE_GROUP_IRONMAN = Object.assign(new IconID(), { __enumName: "HARDCORE_GROUP_IRONMAN" });
  static UNRANKED_GROUP_IRONMAN = Object.assign(new IconID(), { __enumName: "UNRANKED_GROUP_IRONMAN" });
  static HARDCORE_MAIN = Object.assign(new IconID(), { __enumName: "HARDCORE_MAIN" });
  name() { return this.__enumName; }
  static values() { return [IconID.PLAYER_MODERATOR, IconID.JAGEX_MODERATOR, IconID.IRONMAN, IconID.ULTIMATE_IRONMAN, IconID.DMM_SKULL_5_KEYS, IconID.DMM_SKULL_4_KEYS, IconID.DMM_SKULL_3_KEYS, IconID.DMM_SKULL_2_KEYS, IconID.DMM_SKULL_1_KEYS, IconID.SKULL, IconID.HARDCORE_IRONMAN, IconID.NO_ENTRY, IconID.CHAIN_LINK, IconID.BOUNTY_HUNTER_EMBLEM, IconID.LEAGUE, IconID.GROUP_IRONMAN, IconID.HARDCORE_GROUP_IRONMAN, IconID.UNRANKED_GROUP_IRONMAN, IconID.HARDCORE_MAIN]; }

  index = 0;

  getIndex() {
    return this.index;
  }

  setIndex(v) {
    this.index = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (IconID.__clinitDone) return;
    IconID.__clinitDone = true;
  }

  toString() {
    return (("<img=" + this.index) + ">");
  }

}

