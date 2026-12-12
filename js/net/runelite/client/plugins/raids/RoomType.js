import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RaidRoom } from './RaidRoom.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RoomType {
  static START = Object.assign(new RoomType(), { __enumName: "START" });
  static END = Object.assign(new RoomType(), { __enumName: "END" });
  static SCAVENGERS = Object.assign(new RoomType(), { __enumName: "SCAVENGERS" });
  static FARMING = Object.assign(new RoomType(), { __enumName: "FARMING" });
  static EMPTY = Object.assign(new RoomType(), { __enumName: "EMPTY" });
  static COMBAT = Object.assign(new RoomType(), { __enumName: "COMBAT" });
  static PUZZLE = Object.assign(new RoomType(), { __enumName: "PUZZLE" });
  name() { return this.__enumName; }
  static values() { return [RoomType.START, RoomType.END, RoomType.SCAVENGERS, RoomType.FARMING, RoomType.EMPTY, RoomType.COMBAT, RoomType.PUZZLE]; }

  name;
  code;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getCode() {
    return this.code;
  }

  setCode(v) {
    this.code = v;
  }

  constructor(a0, a1) {
    this.name = a0;
    this.code = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RoomType.__clinitDone) return;
    RoomType.__clinitDone = true;
  }

  getUnsolvedRoom() {
    switch (this) {
      case (typeof START === 'undefined' ? null : START):
      case (typeof END === 'undefined' ? null : END):
      case (typeof SCAVENGERS === 'undefined' ? null : SCAVENGERS):
      case (typeof FARMING === 'undefined' ? null : FARMING):
      case (typeof COMBAT === 'undefined' ? null : COMBAT):
      case (typeof PUZZLE === 'undefined' ? null : PUZZLE):
      case (typeof EMPTY === 'undefined' ? null : EMPTY):
      default:
    }
  }

  static fromCode(code) {
    RoomType.__clinit();
    for (const type of values())
    {
      if ((type.getCode() == code))
      {
        return type;
      }
    }
    return RoomType.EMPTY;
  }

}

