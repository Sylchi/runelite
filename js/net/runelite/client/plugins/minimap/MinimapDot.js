import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';

export class MinimapDot {
  static __f_MAP_DOT_WIDTH_done = false;
  static get MAP_DOT_WIDTH() {
    if (!MinimapDot.__f_MAP_DOT_WIDTH_done) { MinimapDot.__f_MAP_DOT_WIDTH_done = true; MinimapDot.__f_MAP_DOT_WIDTH = 4; }
    return MinimapDot.__f_MAP_DOT_WIDTH;
  }
  static set MAP_DOT_WIDTH(v) { MinimapDot.__f_MAP_DOT_WIDTH = v; MinimapDot.__f_MAP_DOT_WIDTH_done = true; }
  static __f_MAP_DOT_HEIGHT_done = false;
  static get MAP_DOT_HEIGHT() {
    if (!MinimapDot.__f_MAP_DOT_HEIGHT_done) { MinimapDot.__f_MAP_DOT_HEIGHT_done = true; MinimapDot.__f_MAP_DOT_HEIGHT = 5; }
    return MinimapDot.__f_MAP_DOT_HEIGHT;
  }
  static set MAP_DOT_HEIGHT(v) { MinimapDot.__f_MAP_DOT_HEIGHT = v; MinimapDot.__f_MAP_DOT_HEIGHT_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (MinimapDot.__clinitDone) return;
    MinimapDot.__clinitDone = true;
  }

  static createPixels(color) {
    MinimapDot.__clinit();
    let rgb = color.getRGB();
    let pixels = new Int32Array((MinimapDot.MAP_DOT_HEIGHT * MinimapDot.MAP_DOT_WIDTH));
    (pixels[0] = 0);
    (pixels[1] = rgb);
    (pixels[2] = rgb);
    (pixels[3] = 0);
    (pixels[4] = rgb);
    (pixels[5] = rgb);
    (pixels[6] = rgb);
    (pixels[7] = rgb);
    (pixels[8] = rgb);
    (pixels[9] = rgb);
    (pixels[10] = rgb);
    (pixels[11] = rgb);
    (pixels[12] = 1);
    (pixels[13] = rgb);
    (pixels[14] = rgb);
    (pixels[15] = 1);
    (pixels[16] = 0);
    (pixels[17] = 1);
    (pixels[18] = 1);
    (pixels[19] = 0);
    return pixels;
  }

  static create(client, color) {
    MinimapDot.__clinit();
    let pixels = MinimapDot.createPixels(color);
    return client.createSpritePixels(pixels, MinimapDot.MAP_DOT_WIDTH, MinimapDot.MAP_DOT_HEIGHT);
  }

}

