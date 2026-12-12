import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class PuzzleSwapPattern {
  static ROTATE_LEFT_UP = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_LEFT_UP" });
  static ROTATE_LEFT_DOWN = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_LEFT_DOWN" });
  static ROTATE_RIGHT_UP = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_RIGHT_UP" });
  static ROTATE_RIGHT_DOWN = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_RIGHT_DOWN" });
  static ROTATE_UP_LEFT = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_UP_LEFT" });
  static ROTATE_UP_RIGHT = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_UP_RIGHT" });
  static ROTATE_DOWN_LEFT = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_DOWN_LEFT" });
  static ROTATE_DOWN_RIGHT = Object.assign(new PuzzleSwapPattern(), { __enumName: "ROTATE_DOWN_RIGHT" });
  static LAST_PIECE_ROW = Object.assign(new PuzzleSwapPattern(), { __enumName: "LAST_PIECE_ROW" });
  static LAST_PIECE_COLUMN = Object.assign(new PuzzleSwapPattern(), { __enumName: "LAST_PIECE_COLUMN" });
  static SHUFFLE_UP_RIGHT = Object.assign(new PuzzleSwapPattern(), { __enumName: "SHUFFLE_UP_RIGHT" });
  static SHUFFLE_UP_LEFT = Object.assign(new PuzzleSwapPattern(), { __enumName: "SHUFFLE_UP_LEFT" });
  static SHUFFLE_UP_BELOW = Object.assign(new PuzzleSwapPattern(), { __enumName: "SHUFFLE_UP_BELOW" });
  static SHUFFLE_UP_ABOVE = Object.assign(new PuzzleSwapPattern(), { __enumName: "SHUFFLE_UP_ABOVE" });
  name() { return this.__enumName; }
  static values() { return [PuzzleSwapPattern.ROTATE_LEFT_UP, PuzzleSwapPattern.ROTATE_LEFT_DOWN, PuzzleSwapPattern.ROTATE_RIGHT_UP, PuzzleSwapPattern.ROTATE_RIGHT_DOWN, PuzzleSwapPattern.ROTATE_UP_LEFT, PuzzleSwapPattern.ROTATE_UP_RIGHT, PuzzleSwapPattern.ROTATE_DOWN_LEFT, PuzzleSwapPattern.ROTATE_DOWN_RIGHT, PuzzleSwapPattern.LAST_PIECE_ROW, PuzzleSwapPattern.LAST_PIECE_COLUMN, PuzzleSwapPattern.SHUFFLE_UP_RIGHT, PuzzleSwapPattern.SHUFFLE_UP_LEFT, PuzzleSwapPattern.SHUFFLE_UP_BELOW, PuzzleSwapPattern.SHUFFLE_UP_ABOVE]; }

  points = 0;
  modX = 0;
  modY = 0;

  getPoints() {
    return this.points;
  }

  setPoints(v) {
    this.points = v;
  }

  getModX() {
    return this.modX;
  }

  setModX(v) {
    this.modX = v;
  }

  getModY() {
    return this.modY;
  }

  setModY(v) {
    this.modY = v;
  }

  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
  };

  __chain3(a0, a1, a2) {
    this.points = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.modX = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.modY = a2;
    if (typeof a2 === 'function') a2.test = a2;
  }

  constructor(modX, modY) {
    this.__chain3(null, modX, modY);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleSwapPattern.__clinitDone) return;
    PuzzleSwapPattern.__clinitDone = true;
  }

}

export const ROTATE_LEFT_UP = PuzzleSwapPattern.ROTATE_LEFT_UP;
export const ROTATE_LEFT_DOWN = PuzzleSwapPattern.ROTATE_LEFT_DOWN;
export const ROTATE_RIGHT_UP = PuzzleSwapPattern.ROTATE_RIGHT_UP;
export const ROTATE_RIGHT_DOWN = PuzzleSwapPattern.ROTATE_RIGHT_DOWN;
export const ROTATE_UP_LEFT = PuzzleSwapPattern.ROTATE_UP_LEFT;
export const ROTATE_UP_RIGHT = PuzzleSwapPattern.ROTATE_UP_RIGHT;
export const ROTATE_DOWN_LEFT = PuzzleSwapPattern.ROTATE_DOWN_LEFT;
export const ROTATE_DOWN_RIGHT = PuzzleSwapPattern.ROTATE_DOWN_RIGHT;
export const LAST_PIECE_ROW = PuzzleSwapPattern.LAST_PIECE_ROW;
export const LAST_PIECE_COLUMN = PuzzleSwapPattern.LAST_PIECE_COLUMN;
export const SHUFFLE_UP_RIGHT = PuzzleSwapPattern.SHUFFLE_UP_RIGHT;
export const SHUFFLE_UP_LEFT = PuzzleSwapPattern.SHUFFLE_UP_LEFT;
export const SHUFFLE_UP_BELOW = PuzzleSwapPattern.SHUFFLE_UP_BELOW;
export const SHUFFLE_UP_ABOVE = PuzzleSwapPattern.SHUFFLE_UP_ABOVE;

