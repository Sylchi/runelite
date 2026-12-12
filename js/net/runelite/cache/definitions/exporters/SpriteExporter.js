import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { SpriteDefinition } from '../SpriteDefinition.js';

export class SpriteExporter {
  sprite;

  static __ctorParams = {
    1: [{ type: "SpriteDefinition", ctor: () => SpriteDefinition }],
  };

  constructor(sprite) {
    (this.sprite = sprite);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteExporter.__clinitDone) return;
    SpriteExporter.__clinitDone = true;
  }

  export_() {
    let bi = new BufferedImage(this.sprite.getWidth(), this.sprite.getHeight(), BufferedImage.TYPE_INT_ARGB);
    bi.setRGB(0, 0, this.sprite.getWidth(), this.sprite.getHeight(), this.sprite.getPixels(), 0, this.sprite.getWidth());
    return bi;
  }

  exportTo(file) {
    let image = this.export_();
    ImageIO.write(image, "png", file);
  }

}

