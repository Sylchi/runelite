import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';

export class MovementFlag {
  static BLOCK_MOVEMENT_NORTH_WEST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_NORTH_WEST" });
  static BLOCK_MOVEMENT_NORTH = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_NORTH" });
  static BLOCK_MOVEMENT_NORTH_EAST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_NORTH_EAST" });
  static BLOCK_MOVEMENT_EAST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_EAST" });
  static BLOCK_MOVEMENT_SOUTH_EAST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_SOUTH_EAST" });
  static BLOCK_MOVEMENT_SOUTH = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_SOUTH" });
  static BLOCK_MOVEMENT_SOUTH_WEST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_SOUTH_WEST" });
  static BLOCK_MOVEMENT_WEST = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_WEST" });
  static BLOCK_MOVEMENT_OBJECT = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_OBJECT" });
  static BLOCK_MOVEMENT_FLOOR_DECORATION = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_FLOOR_DECORATION" });
  static BLOCK_MOVEMENT_FLOOR = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_FLOOR" });
  static BLOCK_MOVEMENT_FULL = Object.assign(new MovementFlag(), { __enumName: "BLOCK_MOVEMENT_FULL" });
  name() { return this.__enumName; }
  static values() { return [MovementFlag.BLOCK_MOVEMENT_NORTH_WEST, MovementFlag.BLOCK_MOVEMENT_NORTH, MovementFlag.BLOCK_MOVEMENT_NORTH_EAST, MovementFlag.BLOCK_MOVEMENT_EAST, MovementFlag.BLOCK_MOVEMENT_SOUTH_EAST, MovementFlag.BLOCK_MOVEMENT_SOUTH, MovementFlag.BLOCK_MOVEMENT_SOUTH_WEST, MovementFlag.BLOCK_MOVEMENT_WEST, MovementFlag.BLOCK_MOVEMENT_OBJECT, MovementFlag.BLOCK_MOVEMENT_FLOOR_DECORATION, MovementFlag.BLOCK_MOVEMENT_FLOOR, MovementFlag.BLOCK_MOVEMENT_FULL]; }

  flag = 0;

  static __fieldAnns = {
    flag: { type: "int", anns: ["Getter"] },
  };

  constructor(a0) {
    this.flag = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MovementFlag.__clinitDone) return;
    MovementFlag.__clinitDone = true;
  }

  static getSetFlags(collisionData) {
    MovementFlag.__clinit();
    return Arrays.stream(values()).filter((movementFlag) => ((movementFlag.flag & collisionData) != 0)).collect(Collectors.toSet());
  }

}

