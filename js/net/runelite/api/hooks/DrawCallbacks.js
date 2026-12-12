import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GameObject } from '../GameObject.js';
import { Model } from '../Model.js';
import { Projection } from '../Projection.js';
import { Renderable } from '../Renderable.js';
import { Scene } from '../Scene.js';
import { SceneTileModel } from '../SceneTileModel.js';
import { SceneTilePaint } from '../SceneTilePaint.js';
import { Texture } from '../Texture.js';
import { TileObject } from '../TileObject.js';
import { WorldView } from '../WorldView.js';

export class DrawCallbacks {
  GPU = 1;
  HILLSKEW = 2;
  NORMALS = 4;
  NO_VERTEX_SNAPPING = 8;
  ZBUF = 16;
  ZBUF_ZONE_FRUSTUM_CHECK = 32;
  UNLIT_FACE_COLORS = 64;
  RENDER_THREADS_MASK = 15;
  RENDER_THREADS_SHIFT = 7;
  PASS_OPAQUE = 0;
  PASS_ALPHA = 1;
  PRE_PASS_ALPHA = 2;

  static __clinitDone = false;
  static __clinit() {
    if (DrawCallbacks.__clinitDone) return;
    DrawCallbacks.__clinitDone = true;
  }

  static RENDER_THREADS(num) {
    DrawCallbacks.__clinit();
    return ((num & this.RENDER_THREADS_MASK) << this.RENDER_THREADS_SHIFT);
  }

  draw(...__args) {
    if (__args.length === 8) {
      if (typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number') return this.draw$8(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.draw$1(...__args);
    }
  }

  draw$8(projection, scene, renderable, orientation, x, y, z, hash) {
  }

  draw$1(overlayColor) {
  }

  drawScenePaint(scene, paint, plane, tileX, tileZ) {
  }

  drawSceneTileModel(scene, model, tileX, tileZ) {
  }

  drawScene(cameraX, cameraY, cameraZ, cameraPitch, cameraYaw, plane) {
  }

  postDrawScene() {
  }

  animate(texture, diff) {
  }

  loadScene(...__args) {
    if (__args.length === 1) {
      return this.loadScene$1(...__args);
    }
    if (__args.length === 2) {
      return this.loadScene$2(...__args);
    }
  }

  loadScene$1(scene) {
  }

  loadScene$2(worldView, scene) {
  }

  swapScene(scene) {
  }

  tileInFrustum(scene, pitchSin, pitchCos, yawSin, yawCos, cameraX, cameraY, cameraZ, plane, msx, msy) {
    return true;
  }

  zoneInFrustum(zoneX, zoneZ, maxY, minY) {
    return false;
  }

  despawnWorldView(worldView) {
  }

  preSceneDraw(...__args) {
    if (__args.length === 11) {
      if (typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number') return this.preSceneDraw$11(...__args);
    }
    if (__args.length === 10) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number') return this.preSceneDraw$10(...__args);
    }
  }

  preSceneDraw$11(scene, entityProjection, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw, minLevel, level, maxLevel, hideRoofIds) {
    this.preSceneDraw(scene, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw, minLevel, level, maxLevel, hideRoofIds);
  }

  preSceneDraw$10(scene, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw, minLevel, level, maxLevel, hideRoofIds) {
  }

  postSceneDraw(scene) {
  }

  drawPass(entityProjection, scene, pass) {
  }

  drawZoneOpaque(entityProjection, scene, zx, zz) {
  }

  drawZoneAlpha(entityProjection, scene, level, zx, zz) {
  }

  drawDynamic(...__args) {
    if (__args.length === 9) {
      if (typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number') return this.drawDynamic$9(...__args);
    }
    if (__args.length === 10) {
      if (typeof __args[0] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number') return this.drawDynamic$10(...__args);
    }
  }

  drawDynamic$9(worldProjection, scene, tileObject, r, m, orient, x, y, z) {
  }

  drawDynamic$10(renderThreadId, worldProjection, scene, tileObject, r, m, orient, x, y, z) {
    this.drawDynamic(worldProjection, scene, tileObject, r, m, orient, x, y, z);
  }

  drawTemp(worldProjection, scene, gameObject, m, orient, x, y, z) {
  }

  invalidateZone(scene, zx, zz) {
  }

}

