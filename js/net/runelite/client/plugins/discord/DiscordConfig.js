import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DiscordConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordConfig.__clinitDone) return;
    DiscordConfig.__clinitDone = true;
  }

  elapsedTimeType() {
    return ElapsedTimeType.TOTAL;
  }

  actionTimeout() {
    return 5;
  }

  showMainMenu() {
    return true;
  }

  showSkillingActivity() {
    return true;
  }

  showBossActivity() {
    return true;
  }

  showCityActivity() {
    return true;
  }

  showDungeonActivity() {
    return true;
  }

  showMinigameActivity() {
    return true;
  }

  showRaidingActivity() {
    return true;
  }

  showRegionsActivity() {
    return true;
  }

}


export class ElapsedTimeType {
  static TOTAL = Object.assign(new ElapsedTimeType(), { __enumName: "TOTAL" });
  static ACTIVITY = Object.assign(new ElapsedTimeType(), { __enumName: "ACTIVITY" });
  static HIDDEN = Object.assign(new ElapsedTimeType(), { __enumName: "HIDDEN" });
  name() { return this.__enumName; }
  static values() { return [ElapsedTimeType.TOTAL, ElapsedTimeType.ACTIVITY, ElapsedTimeType.HIDDEN]; }

  value_;

  static __clinitDone = false;
  static __clinit() {
    if (ElapsedTimeType.__clinitDone) return;
    ElapsedTimeType.__clinitDone = true;
  }

  toString() {
    return this.value_;
  }

}

