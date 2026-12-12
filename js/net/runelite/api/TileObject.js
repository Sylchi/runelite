import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Graphics2D } from '../../../../tools/runtime/java/awt/Graphics2D.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class TileObject {
  HASH_PLANE_SHIFT = 14;

  static __clinitDone = false;
  static __clinit() {
    if (TileObject.__clinitDone) return;
    TileObject.__clinitDone = true;
  }

  getHash() {
  }

  getX() {
  }

  getY() {
  }

  getZ() {
  }

  getPlane() {
  }

  getWorldView() {
  }

  getId() {
  }

  getWorldLocation() {
  }

  getLocalLocation() {
  }

  getCanvasLocation(...__args) {
    if (__args.length === 0) {
      return this.getCanvasLocation$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getCanvasLocation$1(...__args);
    }
  }

  getCanvasLocation$0() {
  }

  getCanvasLocation$1(zOffset) {
  }

  getCanvasTilePoly() {
  }

  getCanvasTextLocation(graphics, text, zOffset) {
  }

  getMinimapLocation() {
  }

  getClickbox() {
  }

  getOpOverride(index) {
  }

  isOpShown(index) {
  }

}

