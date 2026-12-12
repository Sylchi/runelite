import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StatChange } from './StatChange.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class RangeStatChange extends StatChange {
  minRelative = 0;
  minTheoretical = 0;
  minAbsolute = 0;

  getMinRelative() {
    return this.minRelative;
  }

  setMinRelative(v) {
    this.minRelative = v;
  }

  getMinTheoretical() {
    return this.minTheoretical;
  }

  setMinTheoretical(v) {
    this.minTheoretical = v;
  }

  getMinAbsolute() {
    return this.minAbsolute;
  }

  setMinAbsolute(v) {
    this.minAbsolute = v;
  }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RangeStatChange.__clinitDone) return;
    RangeStatChange.__clinitDone = true;
  }

  getFormattedRelative() {
    return RangeStatChange.concat(this.minRelative, getRelative());
  }

  getFormattedTheoretical() {
    return RangeStatChange.concat(this.minTheoretical, getTheoretical());
  }

  static concat(changeA, changeB) {
    RangeStatChange.__clinit();
    if ((changeA == changeB))
    {
      return formatBoost(changeA);
    }
    else
    if (((changeA * (-1)) == changeB))
    {
      return ("±" + Math.abs(changeA));
    }
    let sb = new StringBuilder();
    sb.append(String.format("%+d", changeA));
    sb.append(126);
    if ((((changeA < 0) && (changeB < 0)) || ((changeA >= 0) && (changeB >= 0))))
    {
      sb.append(Math.abs(changeB));
    }
    else
    {
      sb.append(String.format("%+d", changeB));
    }
    return sb.toString();
  }

}

