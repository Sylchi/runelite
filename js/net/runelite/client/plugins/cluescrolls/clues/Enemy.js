import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Enemy {
  static DOUBLE_AGENT_65 = Object.assign(new Enemy(), { __enumName: "DOUBLE_AGENT_65" });
  static DOUBLE_AGENT_108 = Object.assign(new Enemy(), { __enumName: "DOUBLE_AGENT_108" });
  static DOUBLE_AGENT_141 = Object.assign(new Enemy(), { __enumName: "DOUBLE_AGENT_141" });
  static ZAMORAK_WIZARD = Object.assign(new Enemy(), { __enumName: "ZAMORAK_WIZARD" });
  static SARADOMIN_WIZARD = Object.assign(new Enemy(), { __enumName: "SARADOMIN_WIZARD" });
  static ARMADYLEAN_OR_BANDOSIAN_GUARD = Object.assign(new Enemy(), { __enumName: "ARMADYLEAN_OR_BANDOSIAN_GUARD" });
  static ARMADYLEAN_GUARD = Object.assign(new Enemy(), { __enumName: "ARMADYLEAN_GUARD" });
  static BANDOSIAN_GUARD = Object.assign(new Enemy(), { __enumName: "BANDOSIAN_GUARD" });
  static BRASSICAN_MAGE = Object.assign(new Enemy(), { __enumName: "BRASSICAN_MAGE" });
  static ANCIENT_WIZARDS = Object.assign(new Enemy(), { __enumName: "ANCIENT_WIZARDS" });
  static BRASSICAN_OR_WIZARDS = Object.assign(new Enemy(), { __enumName: "BRASSICAN_OR_WIZARDS" });
  name() { return this.__enumName; }
  static values() { return [Enemy.DOUBLE_AGENT_65, Enemy.DOUBLE_AGENT_108, Enemy.DOUBLE_AGENT_141, Enemy.ZAMORAK_WIZARD, Enemy.SARADOMIN_WIZARD, Enemy.ARMADYLEAN_OR_BANDOSIAN_GUARD, Enemy.ARMADYLEAN_GUARD, Enemy.BANDOSIAN_GUARD, Enemy.BRASSICAN_MAGE, Enemy.ANCIENT_WIZARDS, Enemy.BRASSICAN_OR_WIZARDS]; }

  text;

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  constructor(a0) {
    this.text = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Enemy.__clinitDone) return;
    Enemy.__clinitDone = true;
  }

}

export const ANCIENT_WIZARDS = Enemy.ANCIENT_WIZARDS;
export const ARMADYLEAN_GUARD = Enemy.ARMADYLEAN_GUARD;
export const ARMADYLEAN_OR_BANDOSIAN_GUARD = Enemy.ARMADYLEAN_OR_BANDOSIAN_GUARD;
export const BANDOSIAN_GUARD = Enemy.BANDOSIAN_GUARD;
export const BRASSICAN_MAGE = Enemy.BRASSICAN_MAGE;
export const BRASSICAN_OR_WIZARDS = Enemy.BRASSICAN_OR_WIZARDS;
export const SARADOMIN_WIZARD = Enemy.SARADOMIN_WIZARD;
export const ZAMORAK_WIZARD = Enemy.ZAMORAK_WIZARD;
export const DOUBLE_AGENT_108 = Enemy.DOUBLE_AGENT_108;
export const DOUBLE_AGENT_141 = Enemy.DOUBLE_AGENT_141;
export const DOUBLE_AGENT_65 = Enemy.DOUBLE_AGENT_65;

