import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Skill } from '../../api/Skill.js';

export class SkillColor {
  static ATTACK = Object.assign(new SkillColor(), { __enumName: "ATTACK" });
  static DEFENCE = Object.assign(new SkillColor(), { __enumName: "DEFENCE" });
  static STRENGTH = Object.assign(new SkillColor(), { __enumName: "STRENGTH" });
  static HITPOINTS = Object.assign(new SkillColor(), { __enumName: "HITPOINTS" });
  static RANGED = Object.assign(new SkillColor(), { __enumName: "RANGED" });
  static PRAYER = Object.assign(new SkillColor(), { __enumName: "PRAYER" });
  static MAGIC = Object.assign(new SkillColor(), { __enumName: "MAGIC" });
  static COOKING = Object.assign(new SkillColor(), { __enumName: "COOKING" });
  static WOODCUTTING = Object.assign(new SkillColor(), { __enumName: "WOODCUTTING" });
  static FLETCHING = Object.assign(new SkillColor(), { __enumName: "FLETCHING" });
  static FISHING = Object.assign(new SkillColor(), { __enumName: "FISHING" });
  static FIREMAKING = Object.assign(new SkillColor(), { __enumName: "FIREMAKING" });
  static CRAFTING = Object.assign(new SkillColor(), { __enumName: "CRAFTING" });
  static SMITHING = Object.assign(new SkillColor(), { __enumName: "SMITHING" });
  static MINING = Object.assign(new SkillColor(), { __enumName: "MINING" });
  static HERBLORE = Object.assign(new SkillColor(), { __enumName: "HERBLORE" });
  static AGILITY = Object.assign(new SkillColor(), { __enumName: "AGILITY" });
  static THIEVING = Object.assign(new SkillColor(), { __enumName: "THIEVING" });
  static SLAYER = Object.assign(new SkillColor(), { __enumName: "SLAYER" });
  static FARMING = Object.assign(new SkillColor(), { __enumName: "FARMING" });
  static RUNECRAFT = Object.assign(new SkillColor(), { __enumName: "RUNECRAFT" });
  static HUNTER = Object.assign(new SkillColor(), { __enumName: "HUNTER" });
  static CONSTRUCTION = Object.assign(new SkillColor(), { __enumName: "CONSTRUCTION" });
  static SAILING = Object.assign(new SkillColor(), { __enumName: "SAILING" });
  name() { return this.__enumName; }
  static values() { return [SkillColor.ATTACK, SkillColor.DEFENCE, SkillColor.STRENGTH, SkillColor.HITPOINTS, SkillColor.RANGED, SkillColor.PRAYER, SkillColor.MAGIC, SkillColor.COOKING, SkillColor.WOODCUTTING, SkillColor.FLETCHING, SkillColor.FISHING, SkillColor.FIREMAKING, SkillColor.CRAFTING, SkillColor.SMITHING, SkillColor.MINING, SkillColor.HERBLORE, SkillColor.AGILITY, SkillColor.THIEVING, SkillColor.SLAYER, SkillColor.FARMING, SkillColor.RUNECRAFT, SkillColor.HUNTER, SkillColor.CONSTRUCTION, SkillColor.SAILING]; }

  color;

  static __fieldAnns = {
    color: { type: "Color", anns: ["Getter"], ctor: () => Color },
  };

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(red, green, blue) {
    (this.color = new Color(red, green, blue));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillColor.__clinitDone) return;
    SkillColor.__clinitDone = true;
  }

  static find(skill) {
    SkillColor.__clinit();
    return values()[skill.ordinal()];
  }

}

