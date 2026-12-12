import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';

export class ScreenshotTaken {
  path;
  screenshot;

  static __clinitDone = false;
  static __clinit() {
    if (ScreenshotTaken.__clinitDone) return;
    ScreenshotTaken.__clinitDone = true;
  }

}

