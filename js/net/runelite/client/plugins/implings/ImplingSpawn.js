import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ImplingType } from './ImplingType.js';

export class ImplingSpawn {
  static SPAWN_BABY1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY1" });
  static SPAWN_BABY2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY2" });
  static SPAWN_BABY3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY3" });
  static SPAWN_BABY4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY4" });
  static SPAWN_BABY5 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY5" });
  static SPAWN_BABY6 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY6" });
  static SPAWN_BABY7 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY7" });
  static SPAWN_BABY8 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY8" });
  static SPAWN_BABY9 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY9" });
  static SPAWN_BABY10 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY10" });
  static SPAWN_BABY11 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_BABY11" });
  static SPAWN_YOUNG1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG1" });
  static SPAWN_YOUNG2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG2" });
  static SPAWN_YOUNG3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG3" });
  static SPAWN_YOUNG4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG4" });
  static SPAWN_YOUNG5 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG5" });
  static SPAWN_YOUNG6 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG6" });
  static SPAWN_YOUNG7 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG7" });
  static SPAWN_YOUNG8 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG8" });
  static SPAWN_YOUNG9 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG9" });
  static SPAWN_YOUNG10 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_YOUNG10" });
  static SPAWN_GOURMET1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET1" });
  static SPAWN_GOURMET2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET2" });
  static SPAWN_GOURMET3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET3" });
  static SPAWN_GOURMET4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET4" });
  static SPAWN_GOURMET5 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET5" });
  static SPAWN_GOURMET6 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET6" });
  static SPAWN_GOURMET7 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET7" });
  static SPAWN_GOURMET8 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET8" });
  static SPAWN_GOURMET9 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_GOURMET9" });
  static SPAWN_EARTH1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_EARTH1" });
  static SPAWN_EARTH2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_EARTH2" });
  static SPAWN_EARTH3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_EARTH3" });
  static SPAWN_EARTH4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_EARTH4" });
  static SPAWN_EARTH5 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_EARTH5" });
  static SPAWN_ESSENCE1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ESSENCE1" });
  static SPAWN_ESSENCE2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ESSENCE2" });
  static SPAWN_ESSENCE3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ESSENCE3" });
  static SPAWN_ESSENCE4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ESSENCE4" });
  static SPAWN_ESSENCE5 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ESSENCE5" });
  static SPAWN_ECLECTIC1 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ECLECTIC1" });
  static SPAWN_ECLECTIC2 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ECLECTIC2" });
  static SPAWN_ECLECTIC3 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ECLECTIC3" });
  static SPAWN_ECLECTIC4 = Object.assign(new ImplingSpawn(), { __enumName: "SPAWN_ECLECTIC4" });
  name() { return this.__enumName; }
  static values() { return [ImplingSpawn.SPAWN_BABY1, ImplingSpawn.SPAWN_BABY2, ImplingSpawn.SPAWN_BABY3, ImplingSpawn.SPAWN_BABY4, ImplingSpawn.SPAWN_BABY5, ImplingSpawn.SPAWN_BABY6, ImplingSpawn.SPAWN_BABY7, ImplingSpawn.SPAWN_BABY8, ImplingSpawn.SPAWN_BABY9, ImplingSpawn.SPAWN_BABY10, ImplingSpawn.SPAWN_BABY11, ImplingSpawn.SPAWN_YOUNG1, ImplingSpawn.SPAWN_YOUNG2, ImplingSpawn.SPAWN_YOUNG3, ImplingSpawn.SPAWN_YOUNG4, ImplingSpawn.SPAWN_YOUNG5, ImplingSpawn.SPAWN_YOUNG6, ImplingSpawn.SPAWN_YOUNG7, ImplingSpawn.SPAWN_YOUNG8, ImplingSpawn.SPAWN_YOUNG9, ImplingSpawn.SPAWN_YOUNG10, ImplingSpawn.SPAWN_GOURMET1, ImplingSpawn.SPAWN_GOURMET2, ImplingSpawn.SPAWN_GOURMET3, ImplingSpawn.SPAWN_GOURMET4, ImplingSpawn.SPAWN_GOURMET5, ImplingSpawn.SPAWN_GOURMET6, ImplingSpawn.SPAWN_GOURMET7, ImplingSpawn.SPAWN_GOURMET8, ImplingSpawn.SPAWN_GOURMET9, ImplingSpawn.SPAWN_EARTH1, ImplingSpawn.SPAWN_EARTH2, ImplingSpawn.SPAWN_EARTH3, ImplingSpawn.SPAWN_EARTH4, ImplingSpawn.SPAWN_EARTH5, ImplingSpawn.SPAWN_ESSENCE1, ImplingSpawn.SPAWN_ESSENCE2, ImplingSpawn.SPAWN_ESSENCE3, ImplingSpawn.SPAWN_ESSENCE4, ImplingSpawn.SPAWN_ESSENCE5, ImplingSpawn.SPAWN_ECLECTIC1, ImplingSpawn.SPAWN_ECLECTIC2, ImplingSpawn.SPAWN_ECLECTIC3, ImplingSpawn.SPAWN_ECLECTIC4]; }

  spawnLocation;
  type;

  getSpawnLocation() {
    return this.spawnLocation;
  }

  setSpawnLocation(v) {
    this.spawnLocation = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  constructor(a0, a1) {
    this.spawnLocation = a0;
    this.type = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingSpawn.__clinitDone) return;
    ImplingSpawn.__clinitDone = true;
  }

}

