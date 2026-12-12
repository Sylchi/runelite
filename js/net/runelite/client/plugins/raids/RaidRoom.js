import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { RoomType } from './RoomType.js';

export class RaidRoom {
  static START = Object.assign(new RaidRoom(), { __enumName: "START" });
  static END = Object.assign(new RaidRoom(), { __enumName: "END" });
  static SCAVENGERS = Object.assign(new RaidRoom(), { __enumName: "SCAVENGERS" });
  static FARMING = Object.assign(new RaidRoom(), { __enumName: "FARMING" });
  static EMPTY = Object.assign(new RaidRoom(), { __enumName: "EMPTY" });
  static TEKTON = Object.assign(new RaidRoom(), { __enumName: "TEKTON" });
  static MUTTADILES = Object.assign(new RaidRoom(), { __enumName: "MUTTADILES" });
  static GUARDIANS = Object.assign(new RaidRoom(), { __enumName: "GUARDIANS" });
  static VESPULA = Object.assign(new RaidRoom(), { __enumName: "VESPULA" });
  static SHAMANS = Object.assign(new RaidRoom(), { __enumName: "SHAMANS" });
  static VASA = Object.assign(new RaidRoom(), { __enumName: "VASA" });
  static VANGUARDS = Object.assign(new RaidRoom(), { __enumName: "VANGUARDS" });
  static MYSTICS = Object.assign(new RaidRoom(), { __enumName: "MYSTICS" });
  static UNKNOWN_COMBAT = Object.assign(new RaidRoom(), { __enumName: "UNKNOWN_COMBAT" });
  static CRABS = Object.assign(new RaidRoom(), { __enumName: "CRABS" });
  static ICE_DEMON = Object.assign(new RaidRoom(), { __enumName: "ICE_DEMON" });
  static TIGHTROPE = Object.assign(new RaidRoom(), { __enumName: "TIGHTROPE" });
  static THIEVING = Object.assign(new RaidRoom(), { __enumName: "THIEVING" });
  static UNKNOWN_PUZZLE = Object.assign(new RaidRoom(), { __enumName: "UNKNOWN_PUZZLE" });
  name() { return this.__enumName; }
  static values() { return [RaidRoom.START, RaidRoom.END, RaidRoom.SCAVENGERS, RaidRoom.FARMING, RaidRoom.EMPTY, RaidRoom.TEKTON, RaidRoom.MUTTADILES, RaidRoom.GUARDIANS, RaidRoom.VESPULA, RaidRoom.SHAMANS, RaidRoom.VASA, RaidRoom.VANGUARDS, RaidRoom.MYSTICS, RaidRoom.UNKNOWN_COMBAT, RaidRoom.CRABS, RaidRoom.ICE_DEMON, RaidRoom.TIGHTROPE, RaidRoom.THIEVING, RaidRoom.UNKNOWN_PUZZLE]; }

  static ROOM_MAX_SIZE = 32;
  name;
  type;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RaidRoom.__clinitDone) return;
    RaidRoom.__clinitDone = true;
  }

}

export const GUARDIANS = RaidRoom.GUARDIANS;
export const MUTTADILES = RaidRoom.MUTTADILES;
export const MYSTICS = RaidRoom.MYSTICS;
export const SHAMANS = RaidRoom.SHAMANS;
export const TEKTON = RaidRoom.TEKTON;
export const UNKNOWN_COMBAT = RaidRoom.UNKNOWN_COMBAT;
export const VANGUARDS = RaidRoom.VANGUARDS;
export const VASA = RaidRoom.VASA;
export const VESPULA = RaidRoom.VESPULA;

