import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class HerbiboarStart {
  static MIDDLE = Object.assign(new HerbiboarStart(), { __enumName: "MIDDLE" });
  static LEPRECHAUN = Object.assign(new HerbiboarStart(), { __enumName: "LEPRECHAUN" });
  static CAMP_ENTRANCE = Object.assign(new HerbiboarStart(), { __enumName: "CAMP_ENTRANCE" });
  static GHOST_MUSHROOM = Object.assign(new HerbiboarStart(), { __enumName: "GHOST_MUSHROOM" });
  static DRIFTWOOD = Object.assign(new HerbiboarStart(), { __enumName: "DRIFTWOOD" });
  name() { return this.__enumName; }
  static values() { return [HerbiboarStart.MIDDLE, HerbiboarStart.LEPRECHAUN, HerbiboarStart.CAMP_ENTRANCE, HerbiboarStart.GHOST_MUSHROOM, HerbiboarStart.DRIFTWOOD]; }

  location;

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarStart.__clinitDone) return;
    HerbiboarStart.__clinitDone = true;
  }

  static from(location) {
    HerbiboarStart.__clinit();
    for (const start of values())
    {
      if (__eq(start.getLocation(), location))
      {
        return start;
      }
    }
    return null;
  }

}

