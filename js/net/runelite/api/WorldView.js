import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { LocalPoint } from './coords/LocalPoint.js';
import { WorldPoint } from './coords/WorldPoint.js';
import { Actor } from './Actor.js';

export class WorldView {
  TOPLEVEL = 0;

  static __clinitDone = false;
  static __clinit() {
    if (WorldView.__clinitDone) return;
    WorldView.__clinitDone = true;
  }

  getId() {
  }

  isTopLevel() {
  }

  getAmbientSoundEffects() {
  }

  getScene() {
  }

  players() {
  }

  npcs() {
  }

  worldEntities() {
  }

  worldViews() {
  }

  getCollisionMaps() {
  }

  getPlane() {
  }

  getTileHeights() {
  }

  getTileSettings() {
  }

  getSizeX() {
  }

  getSizeY() {
  }

  getBaseX() {
  }

  getBaseY() {
  }

  createProjectile(id, plane, startX, startY, startZ, startCycle, endCycle, slope, startHeight, endHeight, target, targetX, targetY) {
  }

  getGraphicsObjects() {
  }

  getSelectedSceneTile() {
  }

  isInstance() {
  }

  getInstanceTemplateChunks() {
  }

  getMapRegions() {
  }

  contains(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof WorldPoint) return this.contains$1(...__args);
      if (__args[0] instanceof LocalPoint) return this.contains$1(...__args);
    }
  }

  contains$1(point) {
  }

  contains$1(point) {
  }

  getMainWorldProjection() {
  }

  getCanvasProjection() {
  }

  getYellowClickAction() {
  }

  getTileHeight(x, y, maplevel) {
  }

}

