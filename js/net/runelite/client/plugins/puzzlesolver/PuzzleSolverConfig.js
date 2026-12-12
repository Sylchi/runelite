import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class PuzzleSolverConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleSolverConfig.__clinitDone) return;
    PuzzleSolverConfig.__clinitDone = true;
  }

  displaySolution() {
    return true;
  }

  displayRemainingMoves() {
    return true;
  }

  drawDots() {
    return true;
  }

  movesToShow() {
    return 4;
  }

  dotColor() {
    return Color.YELLOW;
  }

  dotEndColor() {
    return Color.RED;
  }

}

