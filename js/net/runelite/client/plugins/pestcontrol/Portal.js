import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class Portal {
  static PURPLE = Object.assign(new Portal(), { __enumName: "PURPLE" });
  static BLUE = Object.assign(new Portal(), { __enumName: "BLUE" });
  static YELLOW = Object.assign(new Portal(), { __enumName: "YELLOW" });
  static RED = Object.assign(new Portal(), { __enumName: "RED" });
  name() { return this.__enumName; }
  static values() { return [Portal.PURPLE, Portal.BLUE, Portal.YELLOW, Portal.RED]; }

  shield = 0;
  hitpoints = 0;
  icon = 0;

  getShield() {
    return this.shield;
  }

  setShield(v) {
    this.shield = v;
  }

  getHitpoints() {
    return this.hitpoints;
  }

  setHitpoints(v) {
    this.hitpoints = v;
  }

  getIcon() {
    return this.icon;
  }

  setIcon(v) {
    this.icon = v;
  }

  static __fieldAnns = {
    shield: { type: "int", anns: ["Component"] },
    hitpoints: { type: "int", anns: ["Component"] },
    icon: { type: "int", anns: ["Component"] },
  };

  constructor(a0, a1, a2) {
    this.shield = a0;
    this.hitpoints = a1;
    this.icon = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Portal.__clinitDone) return;
    Portal.__clinitDone = true;
  }

}

export const BLUE = Portal.BLUE;
export const PURPLE = Portal.PURPLE;
export const RED = Portal.RED;
export const YELLOW = Portal.YELLOW;

