import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class CookingSession {
  lastCookingAction;
  cookAmount = 0;
  burnAmount = 0;

  static __fieldAnns = {
    lastCookingAction: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Instant },
    cookAmount: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    burnAmount: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CookingSession.__clinitDone) return;
    CookingSession.__clinitDone = true;
  }

  updateLastCookingAction() {
    (this.lastCookingAction = Instant.now());
  }

  increaseCookAmount() {
    (this.cookAmount++);
  }

  increaseBurnAmount() {
    (this.burnAmount++);
  }

  getBurntPercentage() {
    return ((getBurnAmount() / (getCookAmount() + getBurnAmount())) * 100);
  }

}

