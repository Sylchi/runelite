import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Color } from '../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';

export class SpritePixels {
  DEFAULT_SHADOW_COLOR = 3153952;

  static __clinitDone = false;
  static __clinit() {
    if (SpritePixels.__clinitDone) return;
    SpritePixels.__clinitDone = true;
  }

  drawAt(x, y) {
  }

  getWidth() {
  }

  getHeight() {
  }

  getMaxWidth() {
  }

  getMaxHeight() {
  }

  getOffsetX() {
  }

  getOffsetY() {
  }

  setMaxWidth(maxWidth) {
  }

  setMaxHeight(maxHeight) {
  }

  setOffsetX(offsetX) {
  }

  setOffsetY(offsetY) {
  }

  getPixels() {
  }

  toBufferedImage(...__args) {
    if (__args.length === 0) {
      return this.toBufferedImage$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof BufferedImage) return this.toBufferedImage$1(...__args);
    }
  }

  toBufferedImage$0() {
  }

  toBufferedImage$1(img) {
  }

  toBufferedOutline(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Color) return this.toBufferedOutline$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number') return this.toBufferedOutline$2(...__args);
    }
  }

  toBufferedOutline$1(color) {
  }

  toBufferedOutline$2(img, color) {
  }

}

