import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class Skill {
  static ATTACK = Object.assign(new Skill(), { __enumName: "ATTACK" });
  static DEFENCE = Object.assign(new Skill(), { __enumName: "DEFENCE" });
  static STRENGTH = Object.assign(new Skill(), { __enumName: "STRENGTH" });
  static HITPOINTS = Object.assign(new Skill(), { __enumName: "HITPOINTS" });
  static RANGED = Object.assign(new Skill(), { __enumName: "RANGED" });
  static PRAYER = Object.assign(new Skill(), { __enumName: "PRAYER" });
  static MAGIC = Object.assign(new Skill(), { __enumName: "MAGIC" });
  static COOKING = Object.assign(new Skill(), { __enumName: "COOKING" });
  static WOODCUTTING = Object.assign(new Skill(), { __enumName: "WOODCUTTING" });
  static FLETCHING = Object.assign(new Skill(), { __enumName: "FLETCHING" });
  static FISHING = Object.assign(new Skill(), { __enumName: "FISHING" });
  static FIREMAKING = Object.assign(new Skill(), { __enumName: "FIREMAKING" });
  static CRAFTING = Object.assign(new Skill(), { __enumName: "CRAFTING" });
  static SMITHING = Object.assign(new Skill(), { __enumName: "SMITHING" });
  static MINING = Object.assign(new Skill(), { __enumName: "MINING" });
  static HERBLORE = Object.assign(new Skill(), { __enumName: "HERBLORE" });
  static AGILITY = Object.assign(new Skill(), { __enumName: "AGILITY" });
  static THIEVING = Object.assign(new Skill(), { __enumName: "THIEVING" });
  static SLAYER = Object.assign(new Skill(), { __enumName: "SLAYER" });
  static FARMING = Object.assign(new Skill(), { __enumName: "FARMING" });
  static RUNECRAFT = Object.assign(new Skill(), { __enumName: "RUNECRAFT" });
  static HUNTER = Object.assign(new Skill(), { __enumName: "HUNTER" });
  static CONSTRUCTION = Object.assign(new Skill(), { __enumName: "CONSTRUCTION" });
  static SAILING = Object.assign(new Skill(), { __enumName: "SAILING" });
  name() { return this.__enumName; }
  static values() { return [Skill.ATTACK, Skill.DEFENCE, Skill.STRENGTH, Skill.HITPOINTS, Skill.RANGED, Skill.PRAYER, Skill.MAGIC, Skill.COOKING, Skill.WOODCUTTING, Skill.FLETCHING, Skill.FISHING, Skill.FIREMAKING, Skill.CRAFTING, Skill.SMITHING, Skill.MINING, Skill.HERBLORE, Skill.AGILITY, Skill.THIEVING, Skill.SLAYER, Skill.FARMING, Skill.RUNECRAFT, Skill.HUNTER, Skill.CONSTRUCTION, Skill.SAILING]; }

  static OVERALL = null;
  name;
  members;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  isMembers() {
    return this.members;
  }

  setMembers(v) {
    this.members = v;
  }

  constructor(a0, a1) {
    this.name = a0;
    this.members = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Skill.__clinitDone) return;
    Skill.__clinitDone = true;
  }

}

export const AGILITY = Skill.AGILITY;
export const HITPOINTS = Skill.HITPOINTS;

