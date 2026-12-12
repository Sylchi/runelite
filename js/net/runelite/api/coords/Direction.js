import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class Direction {
  static NORTH = Object.assign(new Direction(), { __enumName: "NORTH" });
  static SOUTH = Object.assign(new Direction(), { __enumName: "SOUTH" });
  static EAST = Object.assign(new Direction(), { __enumName: "EAST" });
  static WEST = Object.assign(new Direction(), { __enumName: "WEST" });
  name() { return this.__enumName; }
  static values() { return [Direction.NORTH, Direction.SOUTH, Direction.EAST, Direction.WEST]; }

  static __clinitDone = false;
  static __clinit() {
    if (Direction.__clinitDone) return;
    Direction.__clinitDone = true;
  }

}

export const EAST = Direction.EAST;
export const NORTH = Direction.NORTH;
export const SOUTH = Direction.SOUTH;
export const WEST = Direction.WEST;

