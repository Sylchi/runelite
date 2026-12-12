import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skill } from '../../../api/Skill.js';

export class CalculatorType {
  static MINING = Object.assign(new CalculatorType(), { __enumName: "MINING" });
  static AGILITY = Object.assign(new CalculatorType(), { __enumName: "AGILITY" });
  static SMITHING = Object.assign(new CalculatorType(), { __enumName: "SMITHING" });
  static HERBLORE = Object.assign(new CalculatorType(), { __enumName: "HERBLORE" });
  static FISHING = Object.assign(new CalculatorType(), { __enumName: "FISHING" });
  static THIEVING = Object.assign(new CalculatorType(), { __enumName: "THIEVING" });
  static COOKING = Object.assign(new CalculatorType(), { __enumName: "COOKING" });
  static PRAYER = Object.assign(new CalculatorType(), { __enumName: "PRAYER" });
  static CRAFTING = Object.assign(new CalculatorType(), { __enumName: "CRAFTING" });
  static FIREMAKING = Object.assign(new CalculatorType(), { __enumName: "FIREMAKING" });
  static MAGIC = Object.assign(new CalculatorType(), { __enumName: "MAGIC" });
  static FLETCHING = Object.assign(new CalculatorType(), { __enumName: "FLETCHING" });
  static WOODCUTTING = Object.assign(new CalculatorType(), { __enumName: "WOODCUTTING" });
  static RUNECRAFT = Object.assign(new CalculatorType(), { __enumName: "RUNECRAFT" });
  static FARMING = Object.assign(new CalculatorType(), { __enumName: "FARMING" });
  static CONSTRUCTION = Object.assign(new CalculatorType(), { __enumName: "CONSTRUCTION" });
  static HUNTER = Object.assign(new CalculatorType(), { __enumName: "HUNTER" });
  static SAILING = Object.assign(new CalculatorType(), { __enumName: "SAILING" });
  name() { return this.__enumName; }
  static values() { return [CalculatorType.MINING, CalculatorType.AGILITY, CalculatorType.SMITHING, CalculatorType.HERBLORE, CalculatorType.FISHING, CalculatorType.THIEVING, CalculatorType.COOKING, CalculatorType.PRAYER, CalculatorType.CRAFTING, CalculatorType.FIREMAKING, CalculatorType.MAGIC, CalculatorType.FLETCHING, CalculatorType.WOODCUTTING, CalculatorType.RUNECRAFT, CalculatorType.FARMING, CalculatorType.CONSTRUCTION, CalculatorType.HUNTER, CalculatorType.SAILING]; }

  skill;
  skillBonuses;
  skillActions;

  getSkill() {
    return this.skill;
  }

  setSkill(v) {
    this.skill = v;
  }

  getSkillBonuses() {
    return this.skillBonuses;
  }

  setSkillBonuses(v) {
    this.skillBonuses = v;
  }

  getSkillActions() {
    return this.skillActions;
  }

  setSkillActions(v) {
    this.skillActions = v;
  }

  static __fieldAnns = {
    skillBonuses: { type: "SkillBonus", anns: ["Nullable"] },
  };

  constructor(a0, a1, a2) {
    this.skill = a0;
    this.skillBonuses = a1;
    this.skillActions = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (CalculatorType.__clinitDone) return;
    CalculatorType.__clinitDone = true;
  }

}

