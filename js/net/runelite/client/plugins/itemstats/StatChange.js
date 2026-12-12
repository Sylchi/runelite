import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Stat } from './stats/Stat.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Positivity } from './Positivity.js';

export class StatChange {
  stat;
  relative = 0;
  theoretical = 0;
  absolute = 0;
  positivity;

  getStat() {
    return this.stat;
  }

  setStat(v) {
    this.stat = v;
  }

  getRelative() {
    return this.relative;
  }

  setRelative(v) {
    this.relative = v;
  }

  getTheoretical() {
    return this.theoretical;
  }

  setTheoretical(v) {
    this.theoretical = v;
  }

  getAbsolute() {
    return this.absolute;
  }

  setAbsolute(v) {
    this.absolute = v;
  }

  getPositivity() {
    return this.positivity;
  }

  setPositivity(v) {
    this.positivity = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatChange.__clinitDone) return;
    StatChange.__clinitDone = true;
  }

  getFormattedRelative() {
    return StatChange.formatBoost(this.relative);
  }

  getFormattedTheoretical() {
    return StatChange.formatBoost(this.theoretical);
  }

  static formatBoost(boost) {
    StatChange.__clinit();
    return String.format("%+d", boost);
  }

}

