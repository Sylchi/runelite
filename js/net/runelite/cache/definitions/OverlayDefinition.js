import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class OverlayDefinition {
  id = 0;
  rgbColor = 0;
  texture = (-1);
  secondaryRgbColor = (-1);
  hideUnderlay = true;
  hue = 0;
  saturation = 0;
  lightness = 0;
  otherHue = 0;
  otherSaturation = 0;
  otherLightness = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getRgbColor() {
    return this.rgbColor;
  }

  setRgbColor(v) {
    this.rgbColor = v;
  }

  getTexture() {
    return this.texture;
  }

  setTexture(v) {
    this.texture = v;
  }

  getSecondaryRgbColor() {
    return this.secondaryRgbColor;
  }

  setSecondaryRgbColor(v) {
    this.secondaryRgbColor = v;
  }

  isHideUnderlay() {
    return this.hideUnderlay;
  }

  setHideUnderlay(v) {
    this.hideUnderlay = v;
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

  getOtherHue() {
    return this.otherHue;
  }

  setOtherHue(v) {
    this.otherHue = v;
  }

  getOtherSaturation() {
    return this.otherSaturation;
  }

  setOtherSaturation(v) {
    this.otherSaturation = v;
  }

  getOtherLightness() {
    return this.otherLightness;
  }

  setOtherLightness(v) {
    this.otherLightness = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayDefinition.__clinitDone) return;
    OverlayDefinition.__clinitDone = true;
  }

  calculateHsl(...__args) {
    if (__args.length === 0) {
      return this.calculateHsl$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.calculateHsl$1(...__args);
    }
  }

  calculateHsl$0() {
    if ((this.secondaryRgbColor != (-1)))
    {
      this.calculateHsl(this.secondaryRgbColor);
      (this.otherHue = this.hue);
      (this.otherSaturation = this.saturation);
      (this.otherLightness = this.lightness);
    }
    this.calculateHsl(this.rgbColor);
  }

  calculateHsl$1(var1) {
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
    let var16 = ((var8 + var10) / 2);
    if ((var10 != var8))
    {
      if ((var16 < 0.5))
      {
        (var14 = (Math.trunc((var10 - var8) / (var10 + var8))));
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
      if ((var4 == var10))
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
    (this.hue = (((256 * var12)) | 0));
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
  }

}

