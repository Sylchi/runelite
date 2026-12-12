import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Portal } from './Portal.js';

export class PortalContext {
  portal;
  isShielded = true;
  isDead;

  getPortal() {
    return this.portal;
  }

  setPortal(v) {
    this.portal = v;
  }

  isIsShielded() {
    return this.isShielded;
  }

  setIsShielded(v) {
    this.isShielded = v;
  }

  isIsDead() {
    return this.isDead;
  }

  setIsDead(v) {
    this.isDead = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PortalContext.__clinitDone) return;
    PortalContext.__clinitDone = true;
  }

}

