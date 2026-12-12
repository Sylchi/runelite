import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class XpPauseStateSingle {
  pauseReasons = EnumSet.noneOf((XpPauseReason).class);
  lastChangeMillis;
  xp;

  static __fieldAnns = {
    lastChangeMillis: { type: "long", anns: ["Getter"] },
    xp: { type: "long", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (XpPauseStateSingle.__clinitDone) return;
    XpPauseStateSingle.__clinitDone = true;
  }

  isPaused() {
    return (!__isEmpty(this.pauseReasons));
  }

  login() {
    return this.pauseReasons.remove(XpPauseReason.PAUSED_LOGOUT);
  }

  logout() {
    return this.pauseReasons.add(XpPauseReason.PAUSED_LOGOUT);
  }

  timeout() {
    return this.pauseReasons.add(XpPauseReason.PAUSED_TIMEOUT);
  }

  manualPause() {
    return this.pauseReasons.add(XpPauseReason.PAUSE_MANUAL);
  }

  xpChanged(xp) {
    (this.xp = xp);
    (this.lastChangeMillis = System.currentTimeMillis());
    return this.clearAll();
  }

  unpause() {
    (this.lastChangeMillis = System.currentTimeMillis());
    return this.clearAll();
  }

  clearAll() {
    if (__isEmpty(this.pauseReasons))
    {
      return false;
    }
    this.pauseReasons.clear();
    return true;
  }

}


export class XpPauseReason {
  static PAUSE_MANUAL = Object.assign(new XpPauseReason(), { __enumName: "PAUSE_MANUAL" });
  static PAUSED_LOGOUT = Object.assign(new XpPauseReason(), { __enumName: "PAUSED_LOGOUT" });
  static PAUSED_TIMEOUT = Object.assign(new XpPauseReason(), { __enumName: "PAUSED_TIMEOUT" });
  name() { return this.__enumName; }
  static values() { return [XpPauseReason.PAUSE_MANUAL, XpPauseReason.PAUSED_LOGOUT, XpPauseReason.PAUSED_TIMEOUT]; }

  static __clinitDone = false;
  static __clinit() {
    if (XpPauseReason.__clinitDone) return;
    XpPauseReason.__clinitDone = true;
  }

}

