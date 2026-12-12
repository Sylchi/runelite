import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Combination } from './Combination.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class LightboxSolution {
  solution = 0;

  constructor(a0) {
    this.solution = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LightboxSolution.__clinitDone) return;
    LightboxSolution.__clinitDone = true;
  }

  flip(c) {
    (this.solution ^= (1 << c.ordinal()));
  }

  numMoves() {
    let count = 0;
    let cur = this.solution;
    for (let i = 0; (i < Combination.values().length); (i++))
    {
      (count += (cur & 1));
      (cur >>= 1);
    }
    return count;
  }

  toString() {
    let stringBuilder = new StringBuilder();
    for (const combination of Combination.values())
    {
      if ((((this.solution >>> combination.ordinal()) & 1) != 0))
      {
        stringBuilder.append(combination.name());
      }
    }
    return stringBuilder.toString();
  }

}

