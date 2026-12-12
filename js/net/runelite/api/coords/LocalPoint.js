import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldPoint } from './WorldPoint.js';
import { Client } from '../Client.js';
import { Perspective } from '../Perspective.js';
import { Scene } from '../Scene.js';
import { WorldView } from '../WorldView.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class LocalPoint {
  x = 0;
  x = 0;
  worldView = 0;

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "WorldView" }],
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(x, y, wv) {
    this.__ctor0(x, y, wv.getId());
  }

  __ctor1(x, y) {
    this.__ctor0(x, y, WorldView.TOPLEVEL);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LocalPoint.__clinitDone) return;
    LocalPoint.__clinitDone = true;
  }

  static fromWorld(...__args) {
    if (__args.length === 2) {
      if (__args[1] instanceof WorldPoint) return LocalPoint.fromWorld$2(...__args);
      if (__args[1] instanceof WorldPoint) return LocalPoint.fromWorld$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return LocalPoint.fromWorld$3(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return LocalPoint.fromWorld$3(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return LocalPoint.fromWorld$3(...__args);
    }
  }

  static fromWorld$2(client, point) {
    LocalPoint.__clinit();
    let wv = client.findWorldViewFromWorldPoint(point);
    return LocalPoint.fromWorld(wv, point);
  }

  static fromWorld$2(wv, world) {
    LocalPoint.__clinit();
    if ((wv.getPlane() != world.getPlane()))
    {
      return null;
    }
    return LocalPoint.fromWorld(wv, world.getX(), world.getY());
  }

  static fromWorld$3(client, x, y) {
    LocalPoint.__clinit();
    return LocalPoint.fromWorld(client.getTopLevelWorldView(), x, y);
  }

  static fromWorld$3(wv, x, y) {
    LocalPoint.__clinit();
    if ((!WorldPoint.isInScene(wv, x, y)))
    {
      return null;
    }
    let baseX = wv.getBaseX();
    let baseY = wv.getBaseY();
    return LocalPoint.fromScene((x - baseX), (y - baseY), wv);
  }

  static fromWorld$3(scene, x, y) {
    LocalPoint.__clinit();
    if ((!WorldPoint.isInScene(scene, x, y)))
    {
      return null;
    }
    let baseX = scene.getBaseX();
    let baseY = scene.getBaseY();
    return LocalPoint.fromScene((x - baseX), (y - baseY), scene);
  }

  distanceTo(other) {
    if ((this.worldView != other.worldView))
    {
      return Integer.MAX_VALUE;
    }
    return ((Math.hypot((getX() - other.getX()), (getY() - other.getY()))) | 0);
  }

  isInScene() {
    return ((((this.x >= 0) && (this.x < (Perspective.SCENE_SIZE << Perspective.LOCAL_COORD_BITS))) && (y >= 0)) && (y < (Perspective.SCENE_SIZE << Perspective.LOCAL_COORD_BITS)));
  }

  static fromScene(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return LocalPoint.fromScene$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return LocalPoint.fromScene$3(...__args);
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return LocalPoint.fromScene$3(...__args);
    }
  }

  static fromScene$2(x, y) {
    LocalPoint.__clinit();
    return new LocalPoint(((x << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))), ((y << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))));
  }

  static fromScene$3(x, y, scene) {
    LocalPoint.__clinit();
    return new LocalPoint(((x << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))), ((y << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))), scene.getWorldViewId());
  }

  static fromScene$3(x, y, wv) {
    LocalPoint.__clinit();
    return new LocalPoint(((x << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))), ((y << Perspective.LOCAL_COORD_BITS) + (1 << (Perspective.LOCAL_COORD_BITS - 1))), wv.getId());
  }

  getSceneX() {
    return (this.x >> Perspective.LOCAL_COORD_BITS);
  }

  getSceneY() {
    return (y >> Perspective.LOCAL_COORD_BITS);
  }

  dx(dx) {
    return this.plus(dx, 0);
  }

  dy(dy) {
    return this.plus(0, dy);
  }

  plus(dx, dy) {
    return new LocalPoint((this.x + dx), (y + dy), this.worldView);
  }

}

