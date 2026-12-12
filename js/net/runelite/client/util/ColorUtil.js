import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Ints } from '../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Pattern } from '../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ColorUtil {
  static __f_MAX_RGB_VALUE_done = false;
  static get MAX_RGB_VALUE() {
    if (!ColorUtil.__f_MAX_RGB_VALUE_done) { ColorUtil.__f_MAX_RGB_VALUE_done = true; ColorUtil.__f_MAX_RGB_VALUE = 255; }
    return ColorUtil.__f_MAX_RGB_VALUE;
  }
  static set MAX_RGB_VALUE(v) { ColorUtil.__f_MAX_RGB_VALUE = v; ColorUtil.__f_MAX_RGB_VALUE_done = true; }
  static __f_MIN_RGB_VALUE_done = false;
  static get MIN_RGB_VALUE() {
    if (!ColorUtil.__f_MIN_RGB_VALUE_done) { ColorUtil.__f_MIN_RGB_VALUE_done = true; ColorUtil.__f_MIN_RGB_VALUE = 0; }
    return ColorUtil.__f_MIN_RGB_VALUE;
  }
  static set MIN_RGB_VALUE(v) { ColorUtil.__f_MIN_RGB_VALUE = v; ColorUtil.__f_MIN_RGB_VALUE_done = true; }
  static __f_OPENING_COLOR_TAG_START_done = false;
  static get OPENING_COLOR_TAG_START() {
    if (!ColorUtil.__f_OPENING_COLOR_TAG_START_done) { ColorUtil.__f_OPENING_COLOR_TAG_START_done = true; ColorUtil.__f_OPENING_COLOR_TAG_START = "<col="; }
    return ColorUtil.__f_OPENING_COLOR_TAG_START;
  }
  static set OPENING_COLOR_TAG_START(v) { ColorUtil.__f_OPENING_COLOR_TAG_START = v; ColorUtil.__f_OPENING_COLOR_TAG_START_done = true; }
  static __f_OPENING_COLOR_TAG_END_done = false;
  static get OPENING_COLOR_TAG_END() {
    if (!ColorUtil.__f_OPENING_COLOR_TAG_END_done) { ColorUtil.__f_OPENING_COLOR_TAG_END_done = true; ColorUtil.__f_OPENING_COLOR_TAG_END = ">"; }
    return ColorUtil.__f_OPENING_COLOR_TAG_END;
  }
  static set OPENING_COLOR_TAG_END(v) { ColorUtil.__f_OPENING_COLOR_TAG_END = v; ColorUtil.__f_OPENING_COLOR_TAG_END_done = true; }
  static __f_CLOSING_COLOR_TAG_done = false;
  static get CLOSING_COLOR_TAG() {
    if (!ColorUtil.__f_CLOSING_COLOR_TAG_done) { ColorUtil.__f_CLOSING_COLOR_TAG_done = true; ColorUtil.__f_CLOSING_COLOR_TAG = "</col>"; }
    return ColorUtil.__f_CLOSING_COLOR_TAG;
  }
  static set CLOSING_COLOR_TAG(v) { ColorUtil.__f_CLOSING_COLOR_TAG = v; ColorUtil.__f_CLOSING_COLOR_TAG_done = true; }
  static __f_ALPHA_HEX_PATTERN_done = false;
  static get ALPHA_HEX_PATTERN() {
    if (!ColorUtil.__f_ALPHA_HEX_PATTERN_done) { ColorUtil.__f_ALPHA_HEX_PATTERN_done = true; ColorUtil.__f_ALPHA_HEX_PATTERN = Pattern.compile("^(#|0x)?[0-9a-fA-F]{7,8}"); }
    return ColorUtil.__f_ALPHA_HEX_PATTERN;
  }
  static set ALPHA_HEX_PATTERN(v) { ColorUtil.__f_ALPHA_HEX_PATTERN = v; ColorUtil.__f_ALPHA_HEX_PATTERN_done = true; }
  static __f_HEX_PATTERN_done = false;
  static get HEX_PATTERN() {
    if (!ColorUtil.__f_HEX_PATTERN_done) { ColorUtil.__f_HEX_PATTERN_done = true; ColorUtil.__f_HEX_PATTERN = Pattern.compile("^(#|0x)?[0-9a-fA-F]{1,8}"); }
    return ColorUtil.__f_HEX_PATTERN;
  }
  static set HEX_PATTERN(v) { ColorUtil.__f_HEX_PATTERN = v; ColorUtil.__f_HEX_PATTERN_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ColorUtil.__clinitDone) return;
    ColorUtil.__clinitDone = true;
  }

  static colorTag(color) {
    ColorUtil.__clinit();
    return ((ColorUtil.OPENING_COLOR_TAG_START + ColorUtil.colorToHexCode(color)) + ColorUtil.OPENING_COLOR_TAG_END);
  }

  static prependColorTag(str, color) {
    ColorUtil.__clinit();
    return (ColorUtil.colorTag(color) + str);
  }

  static wrapWithColorTag(str, color) {
    ColorUtil.__clinit();
    return (ColorUtil.prependColorTag(str, color) + ColorUtil.CLOSING_COLOR_TAG);
  }

  static toHexColor(color) {
    ColorUtil.__clinit();
    return ("#" + ColorUtil.colorToHexCode(color));
  }

  static colorLerp(a, b, t) {
    ColorUtil.__clinit();
    let r1 = a.getRed();
    let r2 = b.getRed();
    let g1 = a.getGreen();
    let g2 = b.getGreen();
    let b1 = a.getBlue();
    let b2 = b.getBlue();
    let a1 = a.getAlpha();
    let a2 = b.getAlpha();
    return new Color(((Math.round((r1 + (t * (r2 - r1))))) | 0), ((Math.round((g1 + (t * (g2 - g1))))) | 0), ((Math.round((b1 + (t * (b2 - b1))))) | 0), ((Math.round((a1 + (t * (a2 - a1))))) | 0));
  }

  static colorToHexCode(color) {
    ColorUtil.__clinit();
    return String.format("%06x", (color.getRGB() & 16777215));
  }

  static colorToAlphaHexCode(color) {
    ColorUtil.__clinit();
    return String.format("%08x", color.getRGB());
  }

  static colorWithAlpha(color, alpha) {
    ColorUtil.__clinit();
    if ((color.getAlpha() == alpha))
    {
      return color;
    }
    (alpha = ColorUtil.constrainValue(alpha));
    return new Color(((color.getRGB() & 16777215) | (alpha << 24)), true);
  }

  static isAlphaHex(hex) {
    ColorUtil.__clinit();
    return ColorUtil.ALPHA_HEX_PATTERN.matcher(hex).matches();
  }

  static isHex(hex) {
    ColorUtil.__clinit();
    return ColorUtil.HEX_PATTERN.matcher(hex).matches();
  }

  static constrainValue(value_) {
    ColorUtil.__clinit();
    return Ints.constrainToRange(value_, ColorUtil.MIN_RGB_VALUE, ColorUtil.MAX_RGB_VALUE);
  }

  static fromString(string) {
    ColorUtil.__clinit();
    try {
      let i = Integer.decode(string);
      return new Color(i, true);
    }
    catch (e)
    {
      return null;
    }
  }

  static fromHex(hex) {
    ColorUtil.__clinit();
    if (((!hex.startsWith("#")) && (!hex.startsWith("0x"))))
    {
      (hex = ("#" + hex));
    }
    if ((((hex.length <= 7) && hex.startsWith("#")) || ((hex.length <= 8) && hex.startsWith("0x"))))
    {
      try {
        return Color.decode(hex);
      }
      catch (e)
      {
        return null;
      }
    }
    try {
      return new Color(Long.decode(hex).intValue(), true);
    }
    catch (e)
    {
      return null;
    }
  }

  static fromObject(object) {
    ColorUtil.__clinit();
    let i = __hash(object);
    let h = (Math.trunc((i % 360) / 360));
    return Color.getHSBColor(h, 1, 1);
  }

}

