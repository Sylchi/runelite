import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemThreshold {
  name;
  quantity = 0;
  inequality;
  wildcard;

  static __clinitDone = false;
  static __clinit() {
    if (ItemThreshold.__clinitDone) return;
    ItemThreshold.__clinitDone = true;
  }

  static fromName(entry) {
    ItemThreshold.__clinit();
    if (Strings.isNullOrEmpty(entry))
    {
      return null;
    }
    let operator = Inequality.MORE_THAN;
    let qty = 0;
    let wildcard = entry.contains("*");
    for (let i = (entry.length - 1); (i >= 0); (i--))
    {
      let c = entry.charCodeAt(i);
      if ((((c >= 48) && (c <= 57)) || Character.isWhitespace(c)))
      {
        continue;
      }
      switch (c) {
        case 60:
        case 62:
      }
      break;
    }
    return new ItemThreshold(entry.trim(), qty, operator, wildcard);
  }

  quantityHolds(itemCount) {
    if ((this.inequality == Inequality.LESS_THAN))
    {
      return (itemCount < this.quantity);
    }
    else
    {
      return (itemCount > this.quantity);
    }
  }

}


export class Inequality {
  static LESS_THAN = Object.assign(new Inequality(), { __enumName: "LESS_THAN" });
  static MORE_THAN = Object.assign(new Inequality(), { __enumName: "MORE_THAN" });
  name() { return this.__enumName; }
  static values() { return [Inequality.LESS_THAN, Inequality.MORE_THAN]; }

  static __clinitDone = false;
  static __clinit() {
    if (Inequality.__clinitDone) return;
    Inequality.__clinitDone = true;
  }

}

