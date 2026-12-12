import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { PuzzleState } from '../PuzzleState.js';
import { Heuristic } from '../heuristics/Heuristic.js';

export class Pathfinder {
  heuristic;

  static __ctorParams = {
    1: [{ type: "Heuristic" }],
  };

  constructor(heuristic) {
    (this.heuristic = heuristic);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Pathfinder.__clinitDone) return;
    Pathfinder.__clinitDone = true;
  }

  getHeuristic() {
    return this.heuristic;
  }

  computePath(start) {
  }

}

