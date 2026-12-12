import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class DespawnTimerMode {
  static OFF = Object.assign(new DespawnTimerMode(), { __enumName: "OFF" });
  static PIE = Object.assign(new DespawnTimerMode(), { __enumName: "PIE" });
  static TICKS = Object.assign(new DespawnTimerMode(), { __enumName: "TICKS" });
  static SECONDS = Object.assign(new DespawnTimerMode(), { __enumName: "SECONDS" });
  name() { return this.__enumName; }
  static values() { return [DespawnTimerMode.OFF, DespawnTimerMode.PIE, DespawnTimerMode.TICKS, DespawnTimerMode.SECONDS]; }

  static __clinitDone = false;
  static __clinit() {
    if (DespawnTimerMode.__clinitDone) return;
    DespawnTimerMode.__clinitDone = true;
  }

}

