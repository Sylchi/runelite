import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { SpriteProvider } from './providers/SpriteProvider.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { SpriteDefinition } from './SpriteDefinition.js';

export class TextureDefinition {
  missingColor = 0;
  field1778;
  id = 0;
  fileIds = 0;
  field1780 = 0;
  field1781 = 0;
  field1786 = 0;
  animationSpeed = 0;
  animationDirection = 0;
  pixels = 0;

  getMissingColor() {
    return this.missingColor;
  }

  setMissingColor(v) {
    this.missingColor = v;
  }

  isField1778() {
    return this.field1778;
  }

  setField1778(v) {
    this.field1778 = v;
  }

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getFileIds() {
    return this.fileIds;
  }

  setFileIds(v) {
    this.fileIds = v;
  }

  getField1780() {
    return this.field1780;
  }

  setField1780(v) {
    this.field1780 = v;
  }

  getField1781() {
    return this.field1781;
  }

  setField1781(v) {
    this.field1781 = v;
  }

  getField1786() {
    return this.field1786;
  }

  setField1786(v) {
    this.field1786 = v;
  }

  getAnimationSpeed() {
    return this.animationSpeed;
  }

  setAnimationSpeed(v) {
    this.animationSpeed = v;
  }

  getAnimationDirection() {
    return this.animationDirection;
  }

  setAnimationDirection(v) {
    this.animationDirection = v;
  }

  getPixels() {
    return this.pixels;
  }

  setPixels(v) {
    this.pixels = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TextureDefinition.__clinitDone) return;
    TextureDefinition.__clinitDone = true;
  }

  method2680(var1, var3, spriteProvider) {
    let var5 = (var3 * var3);
    (this.pixels = new Int32Array(var5));
    for (let var6 = 0; (var6 < this.fileIds.length); (var6++))
    {
      let var7 = spriteProvider.provide(this.fileIds[var6], 0);
      var7.normalize();
      let var8 = var7.pixelIdx;
      let var9 = var7.palette;
      let var11;
      let var12;
      let var13;
      let var14;
      if ((this.field1786 != null))
      {
        let var10 = this.field1786[var6];
        if (((var10 & (-16777216)) == 50331648))
        {
          (var11 = (var10 & 16711935));
          (var12 = ((var10 >> 8) & 255));
          for ((var13 = 0); (var13 < var9.length); (var13++))
          {
            (var14 = var9[var13]);
            if (((var14 >> 8) == (var14 & 65535)))
            {
              (var14 &= 255);
              (var9[var13] = ((((var11 * var14) >> 8) & 16711935) | ((var12 * var14) & 65280)));
            }
          }
        }
      }
      for ((var11 = 0); (var11 < var9.length); (var11++))
      {
        (var9[var11] = TextureDefinition.adjustRGB(var9[var11], var1));
      }
      if ((var6 == 0))
      {
        (var11 = 0);
      }
      else
      {
        (var11 = this.field1780[(var6 - 1)]);
      }
      if ((var11 == 0))
      {
        if ((var3 == var7.getMaxWidth()))
        {
          for ((var12 = 0); (var12 < var5); (var12++))
          {
            (this.pixels[var12] = var9[(var8[var12] & 255)]);
          }
        }
        else
        if (((var7.getMaxWidth() == 64) && (var3 == 128)))
        {
          (var12 = 0);
          for ((var13 = 0); (var13 < var3); (var13++))
          {
            for ((var14 = 0); (var14 < var3); (var14++))
            {
              (this.pixels[(var12++)] = var9[(var8[(((var13 >> 1) << 6) + (var14 >> 1))] & 255)]);
            }
          }
        }
        else
        {
          if (((var7.getMaxWidth() != 128) || (var3 != 64)))
          {
            throw new RuntimeException();
          }
          (var12 = 0);
          for ((var13 = 0); (var13 < var3); (var13++))
          {
            for ((var14 = 0); (var14 < var3); (var14++))
            {
              (this.pixels[(var12++)] = var9[(var8[((var14 << 1) + ((var13 << 1) << 7))] & 255)]);
            }
          }
        }
      }
    }
    return true;
  }

  static adjustRGB(var0, var1) {
    TextureDefinition.__clinit();
    let var3 = ((var0 >> 16) / 256);
    let var5 = (((var0 >> 8) & 255) / 256);
    let var7 = ((var0 & 255) / 256);
    (var3 = Math.pow(var3, var1));
    (var5 = Math.pow(var5, var1));
    (var7 = Math.pow(var7, var1));
    let var9 = (((var3 * 256)) | 0);
    let var10 = (((var5 * 256)) | 0);
    let var11 = (((var7 * 256)) | 0);
    return ((var11 + (var10 << 8)) + (var9 << 16));
  }

}

