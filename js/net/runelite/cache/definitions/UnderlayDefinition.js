import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class UnderlayDefinition {
  id = 0;
  color = 0;
  hue = 0;
  saturation = 0;
  lightness = 0;
  hueMultiplier = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  getHue() {
    return this.hue;
  }

  setHue(v) {
    this.hue = v;
  }

  getSaturation() {
    return this.saturation;
  }

  setSaturation(v) {
    this.saturation = v;
  }

  getLightness() {
    return this.lightness;
  }

  setLightness(v) {
    this.lightness = v;
  }

  getHueMultiplier() {
    return this.hueMultiplier;
  }

  setHueMultiplier(v) {
    this.hueMultiplier = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (UnderlayDefinition.__clinitDone) return;
    UnderlayDefinition.__clinitDone = true;
  }

  calculateHsl() {
    let var1 = this.color;
    let var2 = (((var1 >> 16) & 255) / 256);
    let var4 = (((var1 >> 8) & 255) / 256);
    let var6 = ((var1 & 255) / 256);
    let var8 = var2;
    if ((var4 < var2))
    {
      (var8 = var4);
    }
    if ((var6 < var8))
    {
      (var8 = var6);
    }
    let var10 = var2;
    if ((var4 > var2))
    {
      (var10 = var4);
    }
    if ((var6 > var10))
    {
      (var10 = var6);
    }
    let var12 = 0;
    let var14 = 0;
    let var16 = ((var10 + var8) / 2);
    if ((var8 != var10))
    {
      if ((var16 < 0.5))
      {
        (var14 = (Math.trunc((var10 - var8) / (var8 + var10))));
      }
      if ((var16 >= 0.5))
      {
        (var14 = ((var10 - var8) / ((2 - var10) - var8)));
      }
      if ((var2 == var10))
      {
        (var12 = (Math.trunc((var4 - var6) / (var10 - var8))));
      }
      else
      if ((var10 == var4))
      {
        (var12 = (2 + (Math.trunc((var6 - var2) / (var10 - var8)))));
      }
      else
      if ((var10 == var6))
      {
        (var12 = (4 + (Math.trunc((var2 - var4) / (var10 - var8)))));
      }
    }
    (var12 /= 6);
    (this.saturation = (((var14 * 256)) | 0));
    (this.lightness = (((var16 * 256)) | 0));
    if ((this.saturation < 0))
    {
      (this.saturation = 0);
    }
    else
    if ((this.saturation > 255))
    {
      (this.saturation = 255);
    }
    if ((this.lightness < 0))
    {
      (this.lightness = 0);
    }
    else
    if ((this.lightness > 255))
    {
      (this.lightness = 255);
    }
    if ((var16 > 0.5))
    {
      (this.hueMultiplier = ((((var14 * (1 - var16)) * 512)) | 0));
    }
    else
    {
      (this.hueMultiplier = ((((var14 * var16) * 512)) | 0));
    }
    if ((this.hueMultiplier < 1))
    {
      (this.hueMultiplier = 1);
    }
    (this.hue = (((this.hueMultiplier * var12)) | 0));
  }

}

