import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { IDAStar } from './IDAStar.js';
import { ArrayList } from '../../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../../../tools/runtime/java/util/List.js';
import { Point } from '../../../../../api/Point.js';
import { BLANK_TILE_VALUE } from '../PuzzleSolver.js';
import { DIMENSION } from '../PuzzleSolver.js';
import { PuzzleState } from '../PuzzleState.js';
import { PuzzleSwapPattern } from '../PuzzleSwapPattern.js';
import { ROTATE_LEFT_UP } from '../PuzzleSwapPattern.js';
import { ROTATE_LEFT_DOWN } from '../PuzzleSwapPattern.js';
import { ROTATE_RIGHT_UP } from '../PuzzleSwapPattern.js';
import { ROTATE_RIGHT_DOWN } from '../PuzzleSwapPattern.js';
import { ROTATE_UP_LEFT } from '../PuzzleSwapPattern.js';
import { ROTATE_UP_RIGHT } from '../PuzzleSwapPattern.js';
import { ROTATE_DOWN_LEFT } from '../PuzzleSwapPattern.js';
import { ROTATE_DOWN_RIGHT } from '../PuzzleSwapPattern.js';
import { LAST_PIECE_ROW } from '../PuzzleSwapPattern.js';
import { LAST_PIECE_COLUMN } from '../PuzzleSwapPattern.js';
import { SHUFFLE_UP_RIGHT } from '../PuzzleSwapPattern.js';
import { SHUFFLE_UP_LEFT } from '../PuzzleSwapPattern.js';
import { SHUFFLE_UP_BELOW } from '../PuzzleSwapPattern.js';
import { SHUFFLE_UP_ABOVE } from '../PuzzleSwapPattern.js';
import { Heuristic } from '../heuristics/Heuristic.js';
import { IllegalStateException } from '../../../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../../tools/runtime/java/lang/Math.js';

export class IDAStarMM extends IDAStar {
  currentState;
  stateList = new ArrayList();
  validRowNumbers = new ArrayList();
  validColumnNumbers = new ArrayList();

  static __ctorParams = {
    1: [{ type: "Heuristic" }],
  };

  constructor(heuristic) {
    super(heuristic);
    this.validRowNumbers.add(Arrays.asList(0, 1, 2, 3, 4));
    this.validRowNumbers.add(Arrays.asList(6, 7, 8, 9));
    this.validColumnNumbers.add(Arrays.asList(5, 10, 15, 20));
  }

  static __clinitDone = false;
  static __clinit() {
    if (IDAStarMM.__clinitDone) return;
    IDAStarMM.__clinitDone = true;
  }

  computePath(root) {
    (this.currentState = root);
    this.stateList.add(root);
    let path = new ArrayList();
    this.solveRow(0);
    this.solveColumn();
    this.solveRow(1);
    this.stateList.remove((this.stateList.size() - 1));
    path.addAll(super.computePath(this.currentState));
    path.addAll(0, this.stateList);
    return path;
  }

  solveRow(row) {
    for (let i = row; (i < DIMENSION); (i++))
    {
      let valTarget = ((row * DIMENSION) + i);
      let valCurrent = this.currentState.getPiece(i, row);
      if ((valCurrent != valTarget))
      {
        this.moveTowardsVal(valTarget, i, row, true);
      }
    }
  }

  solveColumn() {
    let column = 0;
    for (let i = (column + 1); (i < DIMENSION); (i++))
    {
      let valTarget = (column + (i * DIMENSION));
      let valCurrent = this.currentState.getPiece(column, i);
      if ((valCurrent != valTarget))
      {
        this.moveTowardsVal(valTarget, column, i, false);
      }
    }
  }

  moveTowardsVal(valTarget, x, y, rowMode) {
    let reached = false;
    while ((this.currentState.getPiece(x, y) != valTarget))
    {
      let locVal = this.findPiece(valTarget);
      let locBlank = this.findPiece(BLANK_TILE_VALUE);
      if (reached)
      {
        if (rowMode)
        {
          this.alignTargetX(valTarget, x, y);
          this.swapUpRow(valTarget, x, y);
        }
        else
        {
          this.alignTargetY(valTarget, x, y);
          this.swapLeftColumn(valTarget, x, y);
        }
      }
      else
      {
        let distX = (locVal.getX() - locBlank.getX());
        let distY = (locVal.getY() - locBlank.getY());
        let distAbsX = Math.abs(distX);
        let distAbsY = Math.abs(distY);
        if ((distX == 0))
        {
          if ((distAbsY == 1))
          {
            (reached = true);
          }
          else
          {
            if ((distY >= 2))
            {
              let locSwap = new Point(locBlank.getX(), (locBlank.getY() + 1));
              this.swap(locBlank, locSwap);
            }
            else
            if ((distY <= (-2)))
            {
              let locSwap = new Point(locBlank.getX(), (locBlank.getY() - 1));
              this.swap(locBlank, locSwap);
            }
          }
        }
        else
        if ((distY == 0))
        {
          if ((distAbsX == 1))
          {
            (reached = true);
          }
          else
          {
            if ((distX >= 2))
            {
              let locSwap = new Point((locBlank.getX() + 1), locBlank.getY());
              this.swap(locBlank, locSwap);
            }
            else
            if ((distX <= (-2)))
            {
              let locSwap = new Point((locBlank.getX() - 1), locBlank.getY());
              this.swap(locBlank, locSwap);
            }
          }
        }
        else
        {
          if (rowMode)
          {
            if ((((((locBlank.getY() - 1) == y) && this.validRowNumbers.get_(y).contains(this.currentState.getPiece(locBlank.getX(), (locBlank.getY() - 1)))) && (this.currentState.getPiece(locBlank.getX(), (locBlank.getY() - 1)) < valTarget)) && (distY <= (-1))))
            {
              let locSwap = new Point((locBlank.getX() + 1), locBlank.getY());
              this.swap(locBlank, locSwap);
              continue;
            }
            if ((distY >= 1))
            {
              let locSwap = new Point(locBlank.getX(), (locBlank.getY() + 1));
              this.swap(locBlank, locSwap);
            }
            else
            if ((distY <= (-1)))
            {
              let locSwap = new Point(locBlank.getX(), (locBlank.getY() - 1));
              this.swap(locBlank, locSwap);
            }
          }
          else
          {
            if ((((((locBlank.getX() - 1) == x) && this.validColumnNumbers.get_(x).contains(this.currentState.getPiece((locBlank.getX() - 1), locBlank.getY()))) && (this.currentState.getPiece((locBlank.getX() - 1), locBlank.getY()) < valTarget)) && (distX <= (-1))))
            {
              let locSwap = new Point(locBlank.getX(), (locBlank.getY() + 1));
              this.swap(locBlank, locSwap);
              continue;
            }
            if ((distX >= 1))
            {
              let locSwap = new Point((locBlank.getX() + 1), locBlank.getY());
              this.swap(locBlank, locSwap);
            }
            else
            if ((distX <= (-1)))
            {
              let locSwap = new Point((locBlank.getX() - 1), locBlank.getY());
              this.swap(locBlank, locSwap);
            }
          }
        }
      }
    }
  }

  alignTargetX(valTarget, x, y) {
    let locVal = this.findPiece(valTarget);
    if ((locVal.getX() == x))
    {
      return;
    }
    let direction = Integer.signum((x - locVal.getX()));
    while ((locVal.getX() != x))
    {
      (locVal = this.findPiece(valTarget));
      let locBlank = this.findPiece(BLANK_TILE_VALUE);
      if (((x - locVal.getX()) == 0))
      {
        break;
      }
      if ((locVal.getX() == locBlank.getX()))
      {
        let diff = (locBlank.getY() - locVal.getY());
        if ((diff == 1))
        {
          let loc1 = new Point((locBlank.getX() + direction), locBlank.getY());
          let loc2 = new Point(loc1.getX(), (loc1.getY() - 1));
          this.swap(locBlank, loc1);
          this.swap(loc1, loc2);
          this.swap(loc2, locVal);
        }
        else
        if ((diff == (-1)))
        {
          this.swap(locBlank, locVal);
        }
      }
      else
      if ((locVal.getY() == locBlank.getY()))
      {
        let diff = (locBlank.getX() - locVal.getX());
        if ((diff == 1))
        {
          if ((direction == 1))
          {
            this.swap(locVal, locBlank);
          }
          else
          if ((direction == (-1)))
          {
            if ((locVal.getY() == (DIMENSION - 1)))
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_LEFT_UP);
            }
            else
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_LEFT_DOWN);
            }
          }
        }
        else
        if ((diff == (-1)))
        {
          if ((direction == (-1)))
          {
            this.swap(locVal, locBlank);
          }
          else
          if ((direction == 1))
          {
            if ((locVal.getY() == (DIMENSION - 1)))
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_RIGHT_UP);
            }
            else
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_RIGHT_DOWN);
            }
          }
        }
      }
    }
  }

  swapUpRow(valTarget, x, y) {
    let locVal = this.findPiece(valTarget);
    let locBlank = this.findPiece(BLANK_TILE_VALUE);
    if (((locVal.getX() == x) && (locVal.getY() == y)))
    {
      return;
    }
    if ((((locBlank.getX() == x) && (locBlank.getY() == y)) && ((locVal.getY() - 1) == y)))
    {
      this.swap(locBlank, locVal);
      return;
    }
    while (true)
    {
      (locVal = this.findPiece(valTarget));
      (locBlank = this.findPiece(BLANK_TILE_VALUE));
      if (((locVal.getX() == x) && (locVal.getY() == y)))
      {
        return;
      }
      if ((locVal.getX() == locBlank.getX()))
      {
        let diff = (locBlank.getY() - locVal.getY());
        if ((diff == 1))
        {
          if ((x == (DIMENSION - 1)))
          {
            this.performSwapPattern(locBlank, locVal, LAST_PIECE_ROW);
            return;
          }
          this.performSwapPattern(locBlank, locVal, ROTATE_UP_RIGHT);
        }
        else
        if ((diff == (-1)))
        {
          this.swap(locBlank, locVal);
        }
      }
      else
      if ((locVal.getY() == locBlank.getY()))
      {
        let diff = (locBlank.getX() - locVal.getX());
        if ((diff == 1))
        {
          this.performSwapPattern(locBlank, locVal, SHUFFLE_UP_RIGHT);
        }
        else
        if ((diff == (-1)))
        {
          if (((locVal.getY() - 1) == y))
          {
            let loc1 = new Point(locBlank.getX(), (locBlank.getY() + 1));
            let loc2 = new Point((loc1.getX() + 1), loc1.getY());
            this.swap(locBlank, loc1);
            this.swap(loc1, loc2);
            continue;
          }
          this.performSwapPattern(locBlank, locVal, SHUFFLE_UP_LEFT);
        }
      }
    }
  }

  alignTargetY(valTarget, x, y) {
    let locVal = this.findPiece(valTarget);
    if ((locVal.getY() == y))
    {
      return;
    }
    let direction = Integer.signum((y - locVal.getY()));
    while ((locVal.getY() != y))
    {
      (locVal = this.findPiece(valTarget));
      let locBlank = this.findPiece(BLANK_TILE_VALUE);
      if (((y - locVal.getY()) == 0))
      {
        break;
      }
      if ((locVal.getY() == locBlank.getY()))
      {
        let diff = (locBlank.getX() - locVal.getX());
        if ((diff == 1))
        {
          let loc1 = new Point(locBlank.getX(), (locBlank.getY() + direction));
          let loc2 = new Point((loc1.getX() - 1), loc1.getY());
          this.swap(locBlank, loc1);
          this.swap(loc1, loc2);
          this.swap(loc2, locVal);
        }
        else
        if ((diff == (-1)))
        {
          this.swap(locBlank, locVal);
        }
      }
      else
      if ((locVal.getX() == locBlank.getX()))
      {
        let diff = (locBlank.getY() - locVal.getY());
        if ((diff == 1))
        {
          if ((direction == 1))
          {
            this.swap(locVal, locBlank);
          }
          else
          if ((direction == (-1)))
          {
            if ((locVal.getX() == (DIMENSION - 1)))
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_UP_LEFT);
            }
            else
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_UP_RIGHT);
            }
          }
        }
        else
        if ((diff == (-1)))
        {
          if ((direction == (-1)))
          {
            this.swap(locVal, locBlank);
          }
          else
          if ((direction == 1))
          {
            if ((locVal.getX() == (DIMENSION - 1)))
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_DOWN_LEFT);
            }
            else
            {
              this.performSwapPattern(locBlank, locVal, ROTATE_DOWN_RIGHT);
            }
          }
        }
      }
    }
  }

  swapLeftColumn(valTarget, x, y) {
    let locVal = this.findPiece(valTarget);
    let locBlank = this.findPiece(BLANK_TILE_VALUE);
    if (((locVal.getX() == x) && (locVal.getY() == y)))
    {
      return;
    }
    if ((((locBlank.getX() == x) && (locBlank.getY() == y)) && ((locVal.getX() - 1) == x)))
    {
      this.swap(locBlank, locVal);
      return;
    }
    while (true)
    {
      (locVal = this.findPiece(valTarget));
      (locBlank = this.findPiece(BLANK_TILE_VALUE));
      if (((locVal.getX() == x) && (locVal.getY() == y)))
      {
        return;
      }
      if ((locVal.getX() == locBlank.getX()))
      {
        let diff = (locBlank.getY() - locVal.getY());
        if ((diff == 1))
        {
          this.performSwapPattern(locBlank, locVal, SHUFFLE_UP_BELOW);
        }
        else
        if ((diff == (-1)))
        {
          if (((locVal.getX() - 1) == x))
          {
            let loc1 = new Point((locBlank.getX() + 1), locBlank.getY());
            let loc2 = new Point(loc1.getX(), (loc1.getY() + 1));
            this.swap(locBlank, loc1);
            this.swap(loc1, loc2);
            continue;
          }
          this.performSwapPattern(locBlank, locVal, SHUFFLE_UP_ABOVE);
        }
      }
      else
      if ((locVal.getY() == locBlank.getY()))
      {
        let diff = (locBlank.getX() - locVal.getX());
        if ((diff == 1))
        {
          if ((y == (DIMENSION - 1)))
          {
            this.performSwapPattern(locBlank, locVal, LAST_PIECE_COLUMN);
            return;
          }
          this.performSwapPattern(locBlank, locVal, ROTATE_LEFT_DOWN);
        }
        else
        if ((diff == (-1)))
        {
          this.swap(locBlank, locVal);
        }
      }
    }
  }

  swap(p1, p2) {
    let newState = this.currentState.swap(p1.getX(), p1.getY(), p2.getX(), p2.getY());
    (this.currentState = newState);
    this.stateList.add(newState);
  }

  findPiece(val) {
    for (let x = 0; (x < DIMENSION); (x++))
    {
      for (let y = 0; (y < DIMENSION); (y++))
      {
        if ((this.currentState.getPiece(x, y) == val))
        {
          return new Point(x, y);
        }
      }
    }
    throw new IllegalStateException("Piece wasn't found!");
  }

  performSwapPattern(locBlank, locVal, pattern) {
    let offsets;
    switch (pattern) {
      case ROTATE_LEFT_UP:
      case ROTATE_RIGHT_UP:
      case ROTATE_RIGHT_DOWN:
      case ROTATE_LEFT_DOWN:
      case ROTATE_UP_LEFT:
      case ROTATE_UP_RIGHT:
      case ROTATE_DOWN_LEFT:
      case ROTATE_DOWN_RIGHT:
      default:
    }
    if (((offsets == null) || ((offsets.length % 2) == 1)))
    {
      throw new IllegalStateException("Unexpected points given in pattern!");
    }
    let modX = pattern.getModX();
    let modY = pattern.getModY();
    let points = new ArrayList();
    for (let i = 0; (i < offsets.length); (i += 2))
    {
      let x = (locVal.getX() + (modX * offsets[i]));
      let y = (locVal.getY() + (modY * offsets[(i + 1)]));
      points.add(new Point(x, y));
    }
    points.add(locVal);
    if (((pattern != LAST_PIECE_ROW) && (pattern != LAST_PIECE_COLUMN)))
    {
      let start = locBlank;
      for (const p of points)
      {
        this.swap(start, p);
        (start = p);
      }
    }
    else
    {
      let loc1 = points.get_(0);
      let loc2 = points.get_(1);
      let loc3 = points.get_(2);
      let loc4 = points.get_(3);
      this.swap(locBlank, locVal);
      this.swap(locVal, loc3);
      this.swap(loc3, loc1);
      this.swap(loc1, loc2);
      this.swap(loc2, locVal);
      this.swap(locVal, loc3);
      this.swap(loc3, loc1);
      this.swap(loc1, loc2);
      this.swap(loc2, locVal);
      this.swap(locVal, locBlank);
      this.swap(locBlank, loc4);
      this.swap(loc4, loc3);
      this.swap(loc3, loc1);
      this.swap(loc1, loc2);
      this.swap(loc2, locVal);
    }
  }

}

