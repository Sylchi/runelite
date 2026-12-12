import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { SpriteID } from './gameval/SpriteID.js';

export class FontID {
  static __f_PLAIN_11_done = false;
  static get PLAIN_11() {
    if (!FontID.__f_PLAIN_11_done) { FontID.__f_PLAIN_11_done = true; FontID.__f_PLAIN_11 = SpriteID.P11_FULL; }
    return FontID.__f_PLAIN_11;
  }
  static set PLAIN_11(v) { FontID.__f_PLAIN_11 = v; FontID.__f_PLAIN_11_done = true; }
  static __f_PLAIN_12_done = false;
  static get PLAIN_12() {
    if (!FontID.__f_PLAIN_12_done) { FontID.__f_PLAIN_12_done = true; FontID.__f_PLAIN_12 = SpriteID.P12_FULL; }
    return FontID.__f_PLAIN_12;
  }
  static set PLAIN_12(v) { FontID.__f_PLAIN_12 = v; FontID.__f_PLAIN_12_done = true; }
  static __f_BOLD_12_done = false;
  static get BOLD_12() {
    if (!FontID.__f_BOLD_12_done) { FontID.__f_BOLD_12_done = true; FontID.__f_BOLD_12 = SpriteID.B12_FULL; }
    return FontID.__f_BOLD_12;
  }
  static set BOLD_12(v) { FontID.__f_BOLD_12 = v; FontID.__f_BOLD_12_done = true; }
  static __f_QUILL_8_done = false;
  static get QUILL_8() {
    if (!FontID.__f_QUILL_8_done) { FontID.__f_QUILL_8_done = true; FontID.__f_QUILL_8 = SpriteID.Q8_FULL; }
    return FontID.__f_QUILL_8;
  }
  static set QUILL_8(v) { FontID.__f_QUILL_8 = v; FontID.__f_QUILL_8_done = true; }
  static __f_QUILL_MEDIUM_done = false;
  static get QUILL_MEDIUM() {
    if (!FontID.__f_QUILL_MEDIUM_done) { FontID.__f_QUILL_MEDIUM_done = true; FontID.__f_QUILL_MEDIUM = SpriteID.QUILL_OBLIQUE_LARGE; }
    return FontID.__f_QUILL_MEDIUM;
  }
  static set QUILL_MEDIUM(v) { FontID.__f_QUILL_MEDIUM = v; FontID.__f_QUILL_MEDIUM_done = true; }
  static __f_QUILL_CAPS_LARGE_done = false;
  static get QUILL_CAPS_LARGE() {
    if (!FontID.__f_QUILL_CAPS_LARGE_done) { FontID.__f_QUILL_CAPS_LARGE_done = true; FontID.__f_QUILL_CAPS_LARGE = SpriteID.QUILL_CAPS_LARGE; }
    return FontID.__f_QUILL_CAPS_LARGE;
  }
  static set QUILL_CAPS_LARGE(v) { FontID.__f_QUILL_CAPS_LARGE = v; FontID.__f_QUILL_CAPS_LARGE_done = true; }
  static __f_FAIRY_SMALL_done = false;
  static get FAIRY_SMALL() {
    if (!FontID.__f_FAIRY_SMALL_done) { FontID.__f_FAIRY_SMALL_done = true; FontID.__f_FAIRY_SMALL = SpriteID.LUNAR_ALPHABET; }
    return FontID.__f_FAIRY_SMALL;
  }
  static set FAIRY_SMALL(v) { FontID.__f_FAIRY_SMALL = v; FontID.__f_FAIRY_SMALL_done = true; }
  static __f_FAIRY_LARGE_done = false;
  static get FAIRY_LARGE() {
    if (!FontID.__f_FAIRY_LARGE_done) { FontID.__f_FAIRY_LARGE_done = true; FontID.__f_FAIRY_LARGE = SpriteID.LUNAR_ALPHABET_LRG; }
    return FontID.__f_FAIRY_LARGE;
  }
  static set FAIRY_LARGE(v) { FontID.__f_FAIRY_LARGE = v; FontID.__f_FAIRY_LARGE_done = true; }
  static __f_BARBARIAN_done = false;
  static get BARBARIAN() {
    if (!FontID.__f_BARBARIAN_done) { FontID.__f_BARBARIAN_done = true; FontID.__f_BARBARIAN = SpriteID.BARBASSAULT_FONT; }
    return FontID.__f_BARBARIAN;
  }
  static set BARBARIAN(v) { FontID.__f_BARBARIAN = v; FontID.__f_BARBARIAN_done = true; }
  static __f_SUROK_done = false;
  static get SUROK() {
    if (!FontID.__f_SUROK_done) { FontID.__f_SUROK_done = true; FontID.__f_SUROK = SpriteID.SUROK_FONT; }
    return FontID.__f_SUROK;
  }
  static set SUROK(v) { FontID.__f_SUROK = v; FontID.__f_SUROK_done = true; }
  static __f_VERDANA_11_done = false;
  static get VERDANA_11() {
    if (!FontID.__f_VERDANA_11_done) { FontID.__f_VERDANA_11_done = true; FontID.__f_VERDANA_11 = SpriteID.VERDANA_11PT_REGULAR; }
    return FontID.__f_VERDANA_11;
  }
  static set VERDANA_11(v) { FontID.__f_VERDANA_11 = v; FontID.__f_VERDANA_11_done = true; }
  static __f_VERDANA_11_BOLD_done = false;
  static get VERDANA_11_BOLD() {
    if (!FontID.__f_VERDANA_11_BOLD_done) { FontID.__f_VERDANA_11_BOLD_done = true; FontID.__f_VERDANA_11_BOLD = SpriteID.VERDANA_11PT_BOLD; }
    return FontID.__f_VERDANA_11_BOLD;
  }
  static set VERDANA_11_BOLD(v) { FontID.__f_VERDANA_11_BOLD = v; FontID.__f_VERDANA_11_BOLD_done = true; }
  static __f_TAHOMA_11_done = false;
  static get TAHOMA_11() {
    if (!FontID.__f_TAHOMA_11_done) { FontID.__f_TAHOMA_11_done = true; FontID.__f_TAHOMA_11 = SpriteID.VERDANA_11PT_REGULAR_MULTILINE; }
    return FontID.__f_TAHOMA_11;
  }
  static set TAHOMA_11(v) { FontID.__f_TAHOMA_11 = v; FontID.__f_TAHOMA_11_done = true; }
  static __f_VERDANA_13_done = false;
  static get VERDANA_13() {
    if (!FontID.__f_VERDANA_13_done) { FontID.__f_VERDANA_13_done = true; FontID.__f_VERDANA_13 = SpriteID.VERDANA_13PT_REGULAR; }
    return FontID.__f_VERDANA_13;
  }
  static set VERDANA_13(v) { FontID.__f_VERDANA_13 = v; FontID.__f_VERDANA_13_done = true; }
  static __f_VERDANA_13_BOLD_done = false;
  static get VERDANA_13_BOLD() {
    if (!FontID.__f_VERDANA_13_BOLD_done) { FontID.__f_VERDANA_13_BOLD_done = true; FontID.__f_VERDANA_13_BOLD = SpriteID.VERDANA_13PT_BOLD; }
    return FontID.__f_VERDANA_13_BOLD;
  }
  static set VERDANA_13_BOLD(v) { FontID.__f_VERDANA_13_BOLD = v; FontID.__f_VERDANA_13_BOLD_done = true; }
  static __f_VERDANA_15_done = false;
  static get VERDANA_15() {
    if (!FontID.__f_VERDANA_15_done) { FontID.__f_VERDANA_15_done = true; FontID.__f_VERDANA_15 = SpriteID.VERDANA_15PT_REGULAR; }
    return FontID.__f_VERDANA_15;
  }
  static set VERDANA_15(v) { FontID.__f_VERDANA_15 = v; FontID.__f_VERDANA_15_done = true; }
  static __f_P14_FULL_done = false;
  static get P14_FULL() {
    if (!FontID.__f_P14_FULL_done) { FontID.__f_P14_FULL_done = true; FontID.__f_P14_FULL = SpriteID.P14_FULL; }
    return FontID.__f_P14_FULL;
  }
  static set P14_FULL(v) { FontID.__f_P14_FULL = v; FontID.__f_P14_FULL_done = true; }
  static __f_P24_FULL_done = false;
  static get P24_FULL() {
    if (!FontID.__f_P24_FULL_done) { FontID.__f_P24_FULL_done = true; FontID.__f_P24_FULL = SpriteID.P24_FULL; }
    return FontID.__f_P24_FULL;
  }
  static set P24_FULL(v) { FontID.__f_P24_FULL = v; FontID.__f_P24_FULL_done = true; }
  static __f_B14_FULL_done = false;
  static get B14_FULL() {
    if (!FontID.__f_B14_FULL_done) { FontID.__f_B14_FULL_done = true; FontID.__f_B14_FULL = SpriteID.B14_FULL; }
    return FontID.__f_B14_FULL;
  }
  static set B14_FULL(v) { FontID.__f_B14_FULL = v; FontID.__f_B14_FULL_done = true; }
  static __f_B24_FULL_done = false;
  static get B24_FULL() {
    if (!FontID.__f_B24_FULL_done) { FontID.__f_B24_FULL_done = true; FontID.__f_B24_FULL = SpriteID.B24_FULL; }
    return FontID.__f_B24_FULL;
  }
  static set B24_FULL(v) { FontID.__f_B24_FULL = v; FontID.__f_B24_FULL_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (FontID.__clinitDone) return;
    FontID.__clinitDone = true;
  }

}

