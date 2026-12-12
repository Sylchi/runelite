import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ClientScript1Instruction {
  opcode;
  operands = 0;

  getOpcode() {
    return this.opcode;
  }

  setOpcode(v) {
    this.opcode = v;
  }

  getOperands() {
    return this.operands;
  }

  setOperands(v) {
    this.operands = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientScript1Instruction.__clinitDone) return;
    ClientScript1Instruction.__clinitDone = true;
  }

}


export class Opcode {
  static RETURN = Object.assign(new Opcode(), { __enumName: "RETURN" });
  static BOOSTED_SKILL_LEVELS = Object.assign(new Opcode(), { __enumName: "BOOSTED_SKILL_LEVELS" });
  static REAL_SKILL_LEVELS = Object.assign(new Opcode(), { __enumName: "REAL_SKILL_LEVELS" });
  static SKILL_EXPERIENCE = Object.assign(new Opcode(), { __enumName: "SKILL_EXPERIENCE" });
  static WIDGET_CONTAINS_ITEM_GET_QUANTITY = Object.assign(new Opcode(), { __enumName: "WIDGET_CONTAINS_ITEM_GET_QUANTITY" });
  static VARP = Object.assign(new Opcode(), { __enumName: "VARP" });
  static EXPERIENCE_AT_LEVEL_FOR_SKILL = Object.assign(new Opcode(), { __enumName: "EXPERIENCE_AT_LEVEL_FOR_SKILL" });
  static VARP_TIMES_469 = Object.assign(new Opcode(), { __enumName: "VARP_TIMES_469" });
  static COMBAT_LEVEL = Object.assign(new Opcode(), { __enumName: "COMBAT_LEVEL" });
  static TOTAL_LEVEL = Object.assign(new Opcode(), { __enumName: "TOTAL_LEVEL" });
  static WIDGET_CONTAINS_ITEM_STAR = Object.assign(new Opcode(), { __enumName: "WIDGET_CONTAINS_ITEM_STAR" });
  static RUN_ENERGY = Object.assign(new Opcode(), { __enumName: "RUN_ENERGY" });
  static WEIGHT = Object.assign(new Opcode(), { __enumName: "WEIGHT" });
  static VARP_TESTBIT = Object.assign(new Opcode(), { __enumName: "VARP_TESTBIT" });
  static VARBIT = Object.assign(new Opcode(), { __enumName: "VARBIT" });
  static MINUS = Object.assign(new Opcode(), { __enumName: "MINUS" });
  static DIV = Object.assign(new Opcode(), { __enumName: "DIV" });
  static MUL = Object.assign(new Opcode(), { __enumName: "MUL" });
  static WORLD_X = Object.assign(new Opcode(), { __enumName: "WORLD_X" });
  static WORLD_Y = Object.assign(new Opcode(), { __enumName: "WORLD_Y" });
  static CONSTANT = Object.assign(new Opcode(), { __enumName: "CONSTANT" });
  name() { return this.__enumName; }
  static values() { return [Opcode.RETURN, Opcode.BOOSTED_SKILL_LEVELS, Opcode.REAL_SKILL_LEVELS, Opcode.SKILL_EXPERIENCE, Opcode.WIDGET_CONTAINS_ITEM_GET_QUANTITY, Opcode.VARP, Opcode.EXPERIENCE_AT_LEVEL_FOR_SKILL, Opcode.VARP_TIMES_469, Opcode.COMBAT_LEVEL, Opcode.TOTAL_LEVEL, Opcode.WIDGET_CONTAINS_ITEM_STAR, Opcode.RUN_ENERGY, Opcode.WEIGHT, Opcode.VARP_TESTBIT, Opcode.VARBIT, Opcode.MINUS, Opcode.DIV, Opcode.MUL, Opcode.WORLD_X, Opcode.WORLD_Y, Opcode.CONSTANT]; }

  argumentCount = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Opcode.__clinitDone) return;
    Opcode.__clinitDone = true;
  }

}

