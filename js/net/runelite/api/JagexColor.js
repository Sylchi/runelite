import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Color } from '../../../../tools/runtime/java/awt/Color.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class JagexColor {
  static __f_HUE_MAX_done = false;
  static get HUE_MAX() {
    if (!JagexColor.__f_HUE_MAX_done) { JagexColor.__f_HUE_MAX_done = true; JagexColor.__f_HUE_MAX = 63; }
    return JagexColor.__f_HUE_MAX;
  }
  static set HUE_MAX(v) { JagexColor.__f_HUE_MAX = v; JagexColor.__f_HUE_MAX_done = true; }
  static __f_SATURATION_MAX_done = false;
  static get SATURATION_MAX() {
    if (!JagexColor.__f_SATURATION_MAX_done) { JagexColor.__f_SATURATION_MAX_done = true; JagexColor.__f_SATURATION_MAX = 7; }
    return JagexColor.__f_SATURATION_MAX;
  }
  static set SATURATION_MAX(v) { JagexColor.__f_SATURATION_MAX = v; JagexColor.__f_SATURATION_MAX_done = true; }
  static __f_LUMINANCE_MAX_done = false;
  static get LUMINANCE_MAX() {
    if (!JagexColor.__f_LUMINANCE_MAX_done) { JagexColor.__f_LUMINANCE_MAX_done = true; JagexColor.__f_LUMINANCE_MAX = 127; }
    return JagexColor.__f_LUMINANCE_MAX;
  }
  static set LUMINANCE_MAX(v) { JagexColor.__f_LUMINANCE_MAX = v; JagexColor.__f_LUMINANCE_MAX_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (JagexColor.__clinitDone) return;
    JagexColor.__clinitDone = true;
  }

  static packHSL(hue, saturation, luminance) {
    JagexColor.__clinit();
    return ((((((((((hue & JagexColor.HUE_MAX)) << 16) >> 16) << 10) | (((((saturation & JagexColor.SATURATION_MAX)) << 16) >> 16) << 7)) | ((((luminance & JagexColor.LUMINANCE_MAX)) << 16) >> 16))) << 16) >> 16);
  }

  static unpackHue(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 10) & JagexColor.HUE_MAX);
  }

  static unpackSaturation(hsl) {
    JagexColor.__clinit();
    return ((hsl >> 7) & JagexColor.SATURATION_MAX);
  }

  static unpackLuminance(hsl) {
    JagexColor.__clinit();
    return (hsl & JagexColor.LUMINANCE_MAX);
  }

  static formatHSL(hsl) {
    JagexColor.__clinit();
    return String.format("%02Xh%Xs%02Xl", JagexColor.unpackHue(hsl), JagexColor.unpackSaturation(hsl), JagexColor.unpackLuminance(hsl));
  }

  static rgbToHSL(rgb, brightness) {
    JagexColor.__clinit();
    if ((rgb == 1))
    {
      return 0;
    }
    (brightness = (1 / brightness));
    let r = (((rgb >> 16) & 255) / 256);
    let g = (((rgb >> 8) & 255) / 256);
    let b = ((rgb & 255) / 256);
    (r = Math.pow(r, brightness));
    (g = Math.pow(g, brightness));
    (b = Math.pow(b, brightness));
    let hsv = Color.RGBtoHSB((((r * 256)) | 0), (((g * 256)) | 0), (((b * 256)) | 0), null);
    let hue = hsv[0];
    let luminance = (hsv[2] - ((hsv[2] * hsv[1]) / 2));
    let saturation = (Math.trunc((hsv[2] - luminance) / Math.min(luminance, (1 - luminance))));
    return JagexColor.packHSL((((Math.ceil((hue * 64)) % 63)) | 0), ((Math.ceil((saturation * 7))) | 0), ((Math.ceil((luminance * 127))) | 0));
  }

}

