import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class CollisionDataFlag {
  static __f_BLOCK_MOVEMENT_NORTH_WEST_done = false;
  static get BLOCK_MOVEMENT_NORTH_WEST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST = 1; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST;
  }
  static set BLOCK_MOVEMENT_NORTH_WEST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_WEST_done = true; }
  static __f_BLOCK_MOVEMENT_NORTH_done = false;
  static get BLOCK_MOVEMENT_NORTH() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH = 2; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH;
  }
  static set BLOCK_MOVEMENT_NORTH(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_done = true; }
  static __f_BLOCK_MOVEMENT_NORTH_EAST_done = false;
  static get BLOCK_MOVEMENT_NORTH_EAST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST = 4; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST;
  }
  static set BLOCK_MOVEMENT_NORTH_EAST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_NORTH_EAST_done = true; }
  static __f_BLOCK_MOVEMENT_EAST_done = false;
  static get BLOCK_MOVEMENT_EAST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST = 8; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST;
  }
  static set BLOCK_MOVEMENT_EAST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_EAST_done = true; }
  static __f_BLOCK_MOVEMENT_SOUTH_EAST_done = false;
  static get BLOCK_MOVEMENT_SOUTH_EAST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST = 16; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST;
  }
  static set BLOCK_MOVEMENT_SOUTH_EAST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_EAST_done = true; }
  static __f_BLOCK_MOVEMENT_SOUTH_done = false;
  static get BLOCK_MOVEMENT_SOUTH() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH = 32; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH;
  }
  static set BLOCK_MOVEMENT_SOUTH(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_done = true; }
  static __f_BLOCK_MOVEMENT_SOUTH_WEST_done = false;
  static get BLOCK_MOVEMENT_SOUTH_WEST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST = 64; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST;
  }
  static set BLOCK_MOVEMENT_SOUTH_WEST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_SOUTH_WEST_done = true; }
  static __f_BLOCK_MOVEMENT_WEST_done = false;
  static get BLOCK_MOVEMENT_WEST() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST = 128; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST;
  }
  static set BLOCK_MOVEMENT_WEST(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_WEST_done = true; }
  static __f_BLOCK_MOVEMENT_OBJECT_done = false;
  static get BLOCK_MOVEMENT_OBJECT() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT = 256; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT;
  }
  static set BLOCK_MOVEMENT_OBJECT(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_OBJECT_done = true; }
  static __f_BLOCK_MOVEMENT_FLOOR_DECORATION_done = false;
  static get BLOCK_MOVEMENT_FLOOR_DECORATION() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION = 262144; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION;
  }
  static set BLOCK_MOVEMENT_FLOOR_DECORATION(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_DECORATION_done = true; }
  static __f_BLOCK_MOVEMENT_FLOOR_done = false;
  static get BLOCK_MOVEMENT_FLOOR() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR = 2097152; }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR;
  }
  static set BLOCK_MOVEMENT_FLOOR(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_FLOOR_done = true; }
  static __f_BLOCK_MOVEMENT_FULL_done = false;
  static get BLOCK_MOVEMENT_FULL() {
    if (!CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL_done) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL_done = true; CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL = ((CollisionDataFlag.BLOCK_MOVEMENT_OBJECT | CollisionDataFlag.BLOCK_MOVEMENT_FLOOR_DECORATION) | CollisionDataFlag.BLOCK_MOVEMENT_FLOOR); }
    return CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL;
  }
  static set BLOCK_MOVEMENT_FULL(v) { CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL = v; CollisionDataFlag.__f_BLOCK_MOVEMENT_FULL_done = true; }
  static __f_BLOCK_LINE_OF_SIGHT_NORTH_done = false;
  static get BLOCK_LINE_OF_SIGHT_NORTH() {
    if (!CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH_done) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH_done = true; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH = (CollisionDataFlag.BLOCK_MOVEMENT_NORTH << 9); }
    return CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH;
  }
  static set BLOCK_LINE_OF_SIGHT_NORTH(v) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH = v; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_NORTH_done = true; }
  static __f_BLOCK_LINE_OF_SIGHT_EAST_done = false;
  static get BLOCK_LINE_OF_SIGHT_EAST() {
    if (!CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST_done) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST_done = true; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST = (CollisionDataFlag.BLOCK_MOVEMENT_EAST << 9); }
    return CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST;
  }
  static set BLOCK_LINE_OF_SIGHT_EAST(v) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST = v; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_EAST_done = true; }
  static __f_BLOCK_LINE_OF_SIGHT_SOUTH_done = false;
  static get BLOCK_LINE_OF_SIGHT_SOUTH() {
    if (!CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH_done) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH_done = true; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH = (CollisionDataFlag.BLOCK_MOVEMENT_SOUTH << 9); }
    return CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH;
  }
  static set BLOCK_LINE_OF_SIGHT_SOUTH(v) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH = v; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_SOUTH_done = true; }
  static __f_BLOCK_LINE_OF_SIGHT_WEST_done = false;
  static get BLOCK_LINE_OF_SIGHT_WEST() {
    if (!CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST_done) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST_done = true; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST = (CollisionDataFlag.BLOCK_MOVEMENT_WEST << 9); }
    return CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST;
  }
  static set BLOCK_LINE_OF_SIGHT_WEST(v) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST = v; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_WEST_done = true; }
  static __f_BLOCK_LINE_OF_SIGHT_FULL_done = false;
  static get BLOCK_LINE_OF_SIGHT_FULL() {
    if (!CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL_done) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL_done = true; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL = 131072; }
    return CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL;
  }
  static set BLOCK_LINE_OF_SIGHT_FULL(v) { CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL = v; CollisionDataFlag.__f_BLOCK_LINE_OF_SIGHT_FULL_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (CollisionDataFlag.__clinitDone) return;
    CollisionDataFlag.__clinitDone = true;
  }

}

