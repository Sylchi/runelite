import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { LightBox } from './LightBox.js';
import { LightboxSolution } from './LightboxSolution.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { Combination } from './Combination.js';
import { LightboxState } from './LightboxState.js';

export class LightboxSolver {
  initial;
  switches = new Array(LightBox.COMBINATIONS_POWER);

  static __clinitDone = false;
  static __clinit() {
    if (LightboxSolver.__clinitDone) return;
    LightboxSolver.__clinitDone = true;
  }

  static isBitSet(num, bit) {
    LightboxSolver.__clinit();
    return (((num >>> bit) & 1) != 0);
  }

  static isSolved(s) {
    LightboxSolver.__clinit();
    for (let i = 0; (i < LightBox.WIDTH); (i++))
    {
      for (let j = 0; (j < LightBox.HEIGHT); (j++))
      {
        if ((!s.getState(i, j)))
        {
          return false;
        }
      }
    }
    return true;
  }

  solve() {
    let solution = null;
    outer:
    for (let i = 0; (i < Math.pow(2, LightBox.COMBINATIONS_POWER)); (i++))
    {
      let s = this.initial;
      for (let bit = 0; (bit < LightBox.COMBINATIONS_POWER); (bit++))
      {
        if (LightboxSolver.isBitSet(i, bit))
        {
          if ((this.switches[bit] == null))
          {
            continue;
            outer;
          }
          (s = s.diff(this.switches[bit]));
        }
      }
      if (LightboxSolver.isSolved(s))
      {
        let sol = new LightboxSolution(i);
        if (((solution == null) || (sol.numMoves() < solution.numMoves())))
        {
          (solution = sol);
        }
      }
    }
    return solution;
  }

  setInitial(initial) {
    (this.initial = initial);
  }

  setSwitchChange(combination, newState) {
    (this.switches[combination.ordinal()] = newState);
  }

}

