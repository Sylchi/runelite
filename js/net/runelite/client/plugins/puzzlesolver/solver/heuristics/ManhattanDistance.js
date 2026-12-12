import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { Heuristic } from './Heuristic.js';
import { PuzzleState } from '../PuzzleState.js';
import { DIMENSION } from '../PuzzleSolver.js';
import { BLANK_TILE_VALUE } from '../PuzzleSolver.js';
import { Math } from '../../../../../../../../tools/runtime/java/lang/Math.js';

export class ManhattanDistance {
  static __clinitDone = false;
  static __clinit() {
    if (ManhattanDistance.__clinitDone) return;
    ManhattanDistance.__clinitDone = true;
  }

  computeValue(state) {
    let value_ = 0;
    let parent = state.getParent();
    if ((parent == null))
    {
      for (let x = 0; (x < DIMENSION); (x++))
      {
        for (let y = 0; (y < DIMENSION); (y++))
        {
          let piece = state.getPiece(x, y);
          if ((piece == BLANK_TILE_VALUE))
          {
            continue;
          }
          let goalX = (piece % DIMENSION);
          let goalY = (Math.trunc(piece / DIMENSION));
          (value_ += (Math.abs((x - goalX)) + Math.abs((y - goalY))));
        }
      }
    }
    else
    {
      (value_ = parent.getHeuristicValue(this));
      let x = (parent.getEmptyPiece() % DIMENSION);
      let y = (Math.trunc(parent.getEmptyPiece() / DIMENSION));
      let x2 = (state.getEmptyPiece() % DIMENSION);
      let y2 = (Math.trunc(state.getEmptyPiece() / DIMENSION));
      let piece = state.getPiece(x, y);
      if ((x2 > x))
      {
        let targetX = (piece % DIMENSION);
        if ((targetX > x))
        (value_++);
        else
        (value_--);
      }
      else
      if ((x2 < x))
      {
        let targetX = (piece % DIMENSION);
        if ((targetX < x))
        (value_++);
        else
        (value_--);
      }
      else
      if ((y2 > y))
      {
        let targetY = (Math.trunc(piece / DIMENSION));
        if ((targetY > y))
        (value_++);
        else
        (value_--);
      }
      else
      {
        let targetY = (Math.trunc(piece / DIMENSION));
        if ((targetY < y))
        (value_++);
        else
        (value_--);
      }
    }
    return value_;
  }

}

