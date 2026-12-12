import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Renderable } from './Renderable.js';
import { GameObject } from './GameObject.js';
import { Tile } from './Tile.js';

export class Scene extends Renderable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Scene.__clinitDone) return;
    Scene.__clinitDone = true;
  }

  getTiles() {
  }

  getExtendedTiles() {
  }

  getExtendedTileSettings() {
  }

  getDrawDistance() {
  }

  setDrawDistance(drawDistance) {
  }

  getWorldViewId() {
  }

  getMinLevel() {
  }

  setMinLevel(minLevel) {
  }

  removeTile(tile) {
  }

  removeGameObject(gameObject) {
  }

  buildRoofs() {
  }

  getRoofs() {
  }

  setRoofRemovalMode(flags) {
  }

  getRoofRemovalMode() {
  }

  getUnderlayIds() {
  }

  getOverlayIds() {
  }

  getTileShapes() {
  }

  getTileHeights() {
  }

  getBaseX() {
  }

  getBaseY() {
  }

  isInstance() {
  }

  getInstanceTemplateChunks() {
  }

  getMapRegions() {
  }

  getOverrideAmount() {
  }

  getOverrideHue() {
  }

  getOverrideSaturation() {
  }

  getOverrideLuminance() {
  }

  getSkybox() {
  }

}

