import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class JagexColor {
  static __f_BRIGHTNESS_MAX_done = false;
  static get BRIGHTNESS_MAX() {
    if (!JagexColor.__f_BRIGHTNESS_MAX_done) { JagexColor.__f_BRIGHTNESS_MAX_done = true; JagexColor.__f_BRIGHTNESS_MAX = 0.6; }
    return JagexColor.__f_BRIGHTNESS_MAX;
  }
  static set BRIGHTNESS_MAX(v) { JagexColor.__f_BRIGHTNESS_MAX = v; JagexColor.__f_BRIGHTNESS_MAX_done = true; }
  static __f_BRIGHTNESS_HIGH_done = false;
  static get BRIGHTNESS_HIGH() {
    if (!JagexColor.__f_BRIGHTNESS_HIGH_done) { JagexColor.__f_BRIGHTNESS_HIGH_done = true; JagexColor.__f_BRIGHTNESS_HIGH = 0.7; }
    return JagexColor.__f_BRIGHTNESS_HIGH;
  }
  static set BRIGHTNESS_HIGH(v) { JagexColor.__f_BRIGHTNESS_HIGH = v; JagexColor.__f_BRIGHTNESS_HIGH_done = true; }
  static __f_BRIGHTNESS_LOW_done = false;
  static get BRIGHTNESS_LOW() {
    if (!JagexColor.__f_BRIGHTNESS_LOW_done) { JagexColor.__f_BRIGHTNESS_LOW_done = true; JagexColor.__f_BRIGHTNESS_LOW = 0.8; }
    return JagexColor.__f_BRIGHTNESS_LOW;
  }
  static set BRIGHTNESS_LOW(v) { JagexColor.__f_BRIGHTNESS_LOW = v; JagexColor.__f_BRIGHTNESS_LOW_done = true; }
  static __f_BRIGHTNESS_MIN_done = false;
  static get BRIGHTNESS_MIN() {
    if (!JagexColor.__f_BRIGHTNESS_MIN_done) { JagexColor.__f_BRIGHTNESS_MIN_done = true; JagexColor.__f_BRIGHTNESS_MIN = 0.9; }
    return JagexColor.__f_BRIGHTNESS_MIN;
  }
  static set BRIGHTNESS_MIN(v) { JagexColor.__f_BRIGHTNESS_MIN = v; JagexColor.__f_BRIGHTNESS_MIN_done = true; }
  static __f_HUE_OFFSET_done = false;
  static get HUE_OFFSET() {
    if (!JagexColor.__f_HUE_OFFSET_done) { JagexColor.__f_HUE_OFFSET_done = true; JagexColor.__f_HUE_OFFSET = (0.5 / 64); }
    return JagexColor.__f_HUE_OFFSET;
  }
  static set HUE_OFFSET(v) { JagexColor.__f_HUE_OFFSET = v; JagexColor.__f_HUE_OFFSET_done = true; }
  static __f_SATURATION_OFFSET_done = false;
  static get SATURATION_OFFSET() {
    if (!JagexColor.__f_SATURATION_OFFSET_done) { JagexColor.__f_SATURATION_OFFSET_done = true; JagexColor.__f_SATURATION_OFFSET = (0.5 / 8); }
    return JagexColor.__f_SATURATION_OFFSET;
  }
  static set SATURATION_OFFSET(v) { JagexColor.__f_SATURATION_OFFSET = v; JagexColor.__f_SATURATION_OFFSET_done = true; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (JagexColor.__clinitDone) return;
    JagexColor.__clinitDone = true;
  }

  static packHSL(hue, saturation, luminance) {
    JagexColor.__clinit();
    return ((((((((((hue & 63)) << 16) >> 16) << 10) | (((((saturation & 7)) << 16) >> 16) << 7)) | ((((luminance & 127)) << 16) >> 16))) << 16) >> 16);
  }

  static packHSLFull(hue, saturation, luminance) {
    JagexColor.__clinit();
    return ((((hue & 255) << 16) | ((saturation & 255) << 8)) | (luminance & 255));
  }

  static unpackHue(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 10) & 63);
  }

  static unpackSaturation(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 7) & 7);
  }

  static unpackLuminance(hsl) {
    JagexColor.__clinit();
    return (hsl & 127);
  }

  static unpackHueFull(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 16) & 255);
  }

  static unpackSaturationFull(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 8) & 255);
  }

  static unpackLuminanceFull(hsl) {
    JagexColor.__clinit();
    return (hsl & 255);
  }

  static formatHSL(hsl) {
    JagexColor.__clinit();
    return String.format("%02Xh%Xs%02Xl", JagexColor.unpackHue(hsl), JagexColor.unpackSaturation(hsl), JagexColor.unpackLuminance(hsl));
  }

  static HSLtoRGB(hsl, brightness) {
    JagexColor.__clinit();
    let hue = ((JagexColor.unpackHue(hsl) / 64) + JagexColor.HUE_OFFSET);
    let saturation = ((JagexColor.unpackSaturation(hsl) / 8) + JagexColor.SATURATION_OFFSET);
    let luminance = (JagexColor.unpackLuminance(hsl) / 128);
    let chroma = ((1 - Math.abs(((2 * luminance) - 1))) * saturation);
    let x = (chroma * (1 - Math.abs((((hue * 6) % 2) - 1))));
    let lightness = (luminance - (Math.trunc(chroma / 2)));
    let r = lightness;
    let g = lightness;
    let b = lightness;
    switch ((((hue * 6)) | 0)) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
      default:
    }
    let rgb = ((((((r * 256)) | 0) << 16) | ((((g * 256)) | 0) << 8)) | (((b * 256)) | 0));
    (rgb = JagexColor.adjustForBrightness(rgb, brightness));
    if ((rgb == 0))
    {
      (rgb = 1);
    }
    return rgb;
  }

  static HSLtoRGBFull(hsl) {
    JagexColor.__clinit();
    let hue = (JagexColor.unpackHueFull(hsl) / 256);
    let saturation = (JagexColor.unpackSaturationFull(hsl) / 256);
    let luminance = (JagexColor.unpackLuminanceFull(hsl) / 256);
    let chroma = ((1 - Math.abs(((2 * luminance) - 1))) * saturation);
    let x = (chroma * (1 - Math.abs((((hue * 6) % 2) - 1))));
    let lightness = (luminance - (Math.trunc(chroma / 2)));
    let r = lightness;
    let g = lightness;
    let b = lightness;
    switch ((((hue * 6)) | 0)) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
      default:
    }
    let rgb = (((((((r * 256)) | 0) & 255) << 16) | (((((g * 256)) | 0) & 255) << 8)) | ((((b * 256)) | 0) & 255));
    if ((rgb == 0))
    {
      (rgb = 1);
    }
    return rgb;
  }

  static adjustForBrightness(rgb, brightness) {
    JagexColor.__clinit();
    let r = ((rgb >> 16) / 256);
    let g = (((rgb >> 8) & 255) / 256);
    let b = ((rgb & 255) / 256);
    (r = Math.pow(r, brightness));
    (g = Math.pow(g, brightness));
    (b = Math.pow(b, brightness));
    return ((((((r * 256)) | 0) << 16) | ((((g * 256)) | 0) << 8)) | (((b * 256)) | 0));
  }

  static createPalette(brightness) {
    JagexColor.__clinit();
    let colorPalette = new Int32Array(65536);
    for (let i = 0; (i < colorPalette.length); (i++))
    {
      (colorPalette[i] = JagexColor.HSLtoRGB((((i) << 16) >> 16), brightness));
    }
    return colorPalette;
  }

  static getRGBFull(hsl) {
    JagexColor.__clinit();
    return JagexColor.HSLtoRGBFull(hsl);
  }

}

