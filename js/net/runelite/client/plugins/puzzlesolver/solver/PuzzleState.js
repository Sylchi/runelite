import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Heuristic } from './heuristics/Heuristic.js';
import { DIMENSION } from './PuzzleSolver.js';
import { BLANK_TILE_VALUE } from './PuzzleSolver.js';
import { IllegalStateException } from '../../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PuzzleState {
  parent;
  pieces = 0;
  emptyPiece = (-1);
  h = (-1);

  static __ctorParams = {
    1: [{ type: "int" }],
    1: [{ type: "PuzzleState" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(pieces) {
    if ((pieces == null))
    {
      throw new IllegalStateException("Pieces cannot be null");
    }
    if (((DIMENSION * DIMENSION) != pieces.length))
    {
      throw new IllegalStateException("Piece array does not have the right dimensions");
    }
    (this.pieces = pieces);
    this.findEmptyPiece();
  }

  __ctor1(state) {
    (this.pieces = Arrays.copyOf(state.pieces, state.pieces.length));
    (this.emptyPiece = state.emptyPiece);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleState.__clinitDone) return;
    PuzzleState.__clinitDone = true;
  }

  findEmptyPiece() {
    for (let i = 0; (i < this.pieces.length); (i++))
    {
      if ((this.pieces[i] == BLANK_TILE_VALUE))
      {
        (this.emptyPiece = i);
        return;
      }
    }
    throw new IllegalStateException("Incorrect empty piece passed in!");
  }

  computeMoves() {
    let moves = new ArrayList();
    let emptyPieceX = (this.emptyPiece % DIMENSION);
    let emptyPieceY = (Math.trunc(this.emptyPiece / DIMENSION));
    if ((emptyPieceX > 0))
    {
      if (((this.parent == null) || (this.parent.emptyPiece != (this.emptyPiece - 1))))
      {
        let state = new PuzzleState(this);
        (state.parent = this);
        (state.pieces[(this.emptyPiece - 1)] = BLANK_TILE_VALUE);
        (state.pieces[this.emptyPiece] = this.pieces[(this.emptyPiece - 1)]);
        (state.emptyPiece--);
        moves.add(state);
      }
    }
    if ((emptyPieceX < (DIMENSION - 1)))
    {
      if (((this.parent == null) || (this.parent.emptyPiece != (this.emptyPiece + 1))))
      {
        let state = new PuzzleState(this);
        (state.parent = this);
        (state.pieces[(this.emptyPiece + 1)] = BLANK_TILE_VALUE);
        (state.pieces[this.emptyPiece] = this.pieces[(this.emptyPiece + 1)]);
        (state.emptyPiece++);
        moves.add(state);
      }
    }
    if ((emptyPieceY > 0))
    {
      if (((this.parent == null) || (this.parent.emptyPiece != (this.emptyPiece - DIMENSION))))
      {
        let state = new PuzzleState(this);
        (state.parent = this);
        (state.pieces[(this.emptyPiece - DIMENSION)] = BLANK_TILE_VALUE);
        (state.pieces[this.emptyPiece] = this.pieces[(this.emptyPiece - DIMENSION)]);
        (state.emptyPiece -= DIMENSION);
        moves.add(state);
      }
    }
    if ((emptyPieceY < (DIMENSION - 1)))
    {
      if (((this.parent == null) || (this.parent.emptyPiece != (this.emptyPiece + DIMENSION))))
      {
        let state = new PuzzleState(this);
        (state.parent = this);
        (state.pieces[(this.emptyPiece + DIMENSION)] = BLANK_TILE_VALUE);
        (state.pieces[this.emptyPiece] = this.pieces[(this.emptyPiece + DIMENSION)]);
        (state.emptyPiece += DIMENSION);
        moves.add(state);
      }
    }
    return moves;
  }

  getParent() {
    return this.parent;
  }

  hasPieces(pieces) {
    return __eq(Arrays, pieces, this.pieces);
  }

  getPiece(x, y) {
    return this.pieces[((y * DIMENSION) + x)];
  }

  getEmptyPiece() {
    return this.emptyPiece;
  }

  getHeuristicValue(heuristic) {
    if ((this.h == (-1)))
    {
      (this.h = heuristic.computeValue(this));
    }
    return this.h;
  }

  swap(x1, y1, x2, y2) {
    let val1 = this.getPiece(x1, y1);
    let val2 = this.getPiece(x2, y2);
    if ((!this.isValidSwap(x1, y1, x2, y2)))
    {
      throw new IllegalStateException(String.format("Invalid swap: (%1$d, %2$d), (%3$d, %4$d)", x1, y1, x2, y2));
    }
    let newState = new PuzzleState(this);
    (newState.pieces[((y1 * DIMENSION) + x1)] = val2);
    (newState.pieces[((y2 * DIMENSION) + x2)] = val1);
    newState.findEmptyPiece();
    return newState;
  }

  isValidSwap(x1, y1, x2, y2) {
    let absX = Math.abs((x1 - x2));
    let absY = Math.abs((y1 - y2));
    if (((this.getPiece(x1, y1) != BLANK_TILE_VALUE) && (this.getPiece(x2, y2) != BLANK_TILE_VALUE)))
    {
      return false;
    }
    if (((x1 == x2) && (absY == 1)))
    {
      return true;
    }
    return ((y1 == y2) && (absX == 1));
  }

}

