import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarRenderer } from './BarRenderer.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class StatusBarsConfig extends Config {
  GROUP = "statusbars";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatusBarsConfig.__clinitDone) return;
    StatusBarsConfig.__clinitDone = true;
  }

  enableCounter() {
    return false;
  }

  enableSkillIcon() {
    return true;
  }

  enableRestorationBars() {
    return true;
  }

  leftBarMode() {
    return BarMode.HITPOINTS;
  }

  rightBarMode() {
    return BarMode.PRAYER;
  }

  hideAfterCombatDelay() {
    return 0;
  }

  barWidth() {
    return BarRenderer.DEFAULT_WIDTH;
  }

}


export class BarMode {
  static DISABLED = Object.assign(new BarMode(), { __enumName: "DISABLED" });
  static HITPOINTS = Object.assign(new BarMode(), { __enumName: "HITPOINTS" });
  static PRAYER = Object.assign(new BarMode(), { __enumName: "PRAYER" });
  static RUN_ENERGY = Object.assign(new BarMode(), { __enumName: "RUN_ENERGY" });
  static SPECIAL_ATTACK = Object.assign(new BarMode(), { __enumName: "SPECIAL_ATTACK" });
  static WARMTH = Object.assign(new BarMode(), { __enumName: "WARMTH" });
  name() { return this.__enumName; }
  static values() { return [BarMode.DISABLED, BarMode.HITPOINTS, BarMode.PRAYER, BarMode.RUN_ENERGY, BarMode.SPECIAL_ATTACK, BarMode.WARMTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (BarMode.__clinitDone) return;
    BarMode.__clinitDone = true;
  }

}

