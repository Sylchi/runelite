import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class BoostsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BoostsConfig.__clinitDone) return;
    BoostsConfig.__clinitDone = true;
  }

  displayBoosts() {
    return DisplayBoosts.COMBAT;
  }

  useRelativeBoost() {
    return false;
  }

  displayInfoboxes() {
    return true;
  }

  displayPanel() {
    return false;
  }

  compactDisplay() {
    return false;
  }

  displayNextBuffChange() {
    return DisplayChangeMode.BOOSTED;
  }

  displayNextDebuffChange() {
    return DisplayChangeMode.NEVER;
  }

  boostThreshold() {
    return 0;
  }

  notifyOnBoost() {
    return Notification.OFF;
  }

}


export class DisplayChangeMode {
  static ALWAYS = Object.assign(new DisplayChangeMode(), { __enumName: "ALWAYS" });
  static BOOSTED = Object.assign(new DisplayChangeMode(), { __enumName: "BOOSTED" });
  static NEVER = Object.assign(new DisplayChangeMode(), { __enumName: "NEVER" });
  name() { return this.__enumName; }
  static values() { return [DisplayChangeMode.ALWAYS, DisplayChangeMode.BOOSTED, DisplayChangeMode.NEVER]; }

  static __clinitDone = false;
  static __clinit() {
    if (DisplayChangeMode.__clinitDone) return;
    DisplayChangeMode.__clinitDone = true;
  }

}


export class DisplayBoosts {
  static NONE = Object.assign(new DisplayBoosts(), { __enumName: "NONE" });
  static COMBAT = Object.assign(new DisplayBoosts(), { __enumName: "COMBAT" });
  static NON_COMBAT = Object.assign(new DisplayBoosts(), { __enumName: "NON_COMBAT" });
  static BOTH = Object.assign(new DisplayBoosts(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [DisplayBoosts.NONE, DisplayBoosts.COMBAT, DisplayBoosts.NON_COMBAT, DisplayBoosts.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (DisplayBoosts.__clinitDone) return;
    DisplayBoosts.__clinitDone = true;
  }

}

