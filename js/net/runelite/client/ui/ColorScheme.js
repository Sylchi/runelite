import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';

export class ColorScheme {
  static __f_BRAND_ORANGE_done = false;
  static get BRAND_ORANGE() {
    if (!ColorScheme.__f_BRAND_ORANGE_done) { ColorScheme.__f_BRAND_ORANGE_done = true; ColorScheme.__f_BRAND_ORANGE = new Color(220, 138, 0); }
    return ColorScheme.__f_BRAND_ORANGE;
  }
  static set BRAND_ORANGE(v) { ColorScheme.__f_BRAND_ORANGE = v; ColorScheme.__f_BRAND_ORANGE_done = true; }
  static __f_BRAND_ORANGE_TRANSPARENT_done = false;
  static get BRAND_ORANGE_TRANSPARENT() {
    if (!ColorScheme.__f_BRAND_ORANGE_TRANSPARENT_done) { ColorScheme.__f_BRAND_ORANGE_TRANSPARENT_done = true; ColorScheme.__f_BRAND_ORANGE_TRANSPARENT = new Color(220, 138, 0, 120); }
    return ColorScheme.__f_BRAND_ORANGE_TRANSPARENT;
  }
  static set BRAND_ORANGE_TRANSPARENT(v) { ColorScheme.__f_BRAND_ORANGE_TRANSPARENT = v; ColorScheme.__f_BRAND_ORANGE_TRANSPARENT_done = true; }
  static __f_DARKER_GRAY_COLOR_done = false;
  static get DARKER_GRAY_COLOR() {
    if (!ColorScheme.__f_DARKER_GRAY_COLOR_done) { ColorScheme.__f_DARKER_GRAY_COLOR_done = true; ColorScheme.__f_DARKER_GRAY_COLOR = new Color(30, 30, 30); }
    return ColorScheme.__f_DARKER_GRAY_COLOR;
  }
  static set DARKER_GRAY_COLOR(v) { ColorScheme.__f_DARKER_GRAY_COLOR = v; ColorScheme.__f_DARKER_GRAY_COLOR_done = true; }
  static __f_DARK_GRAY_COLOR_done = false;
  static get DARK_GRAY_COLOR() {
    if (!ColorScheme.__f_DARK_GRAY_COLOR_done) { ColorScheme.__f_DARK_GRAY_COLOR_done = true; ColorScheme.__f_DARK_GRAY_COLOR = new Color(40, 40, 40); }
    return ColorScheme.__f_DARK_GRAY_COLOR;
  }
  static set DARK_GRAY_COLOR(v) { ColorScheme.__f_DARK_GRAY_COLOR = v; ColorScheme.__f_DARK_GRAY_COLOR_done = true; }
  static __f_MEDIUM_GRAY_COLOR_done = false;
  static get MEDIUM_GRAY_COLOR() {
    if (!ColorScheme.__f_MEDIUM_GRAY_COLOR_done) { ColorScheme.__f_MEDIUM_GRAY_COLOR_done = true; ColorScheme.__f_MEDIUM_GRAY_COLOR = new Color(77, 77, 77); }
    return ColorScheme.__f_MEDIUM_GRAY_COLOR;
  }
  static set MEDIUM_GRAY_COLOR(v) { ColorScheme.__f_MEDIUM_GRAY_COLOR = v; ColorScheme.__f_MEDIUM_GRAY_COLOR_done = true; }
  static __f_LIGHT_GRAY_COLOR_done = false;
  static get LIGHT_GRAY_COLOR() {
    if (!ColorScheme.__f_LIGHT_GRAY_COLOR_done) { ColorScheme.__f_LIGHT_GRAY_COLOR_done = true; ColorScheme.__f_LIGHT_GRAY_COLOR = new Color(165, 165, 165); }
    return ColorScheme.__f_LIGHT_GRAY_COLOR;
  }
  static set LIGHT_GRAY_COLOR(v) { ColorScheme.__f_LIGHT_GRAY_COLOR = v; ColorScheme.__f_LIGHT_GRAY_COLOR_done = true; }
  static __f_TEXT_COLOR_done = false;
  static get TEXT_COLOR() {
    if (!ColorScheme.__f_TEXT_COLOR_done) { ColorScheme.__f_TEXT_COLOR_done = true; ColorScheme.__f_TEXT_COLOR = new Color(198, 198, 198); }
    return ColorScheme.__f_TEXT_COLOR;
  }
  static set TEXT_COLOR(v) { ColorScheme.__f_TEXT_COLOR = v; ColorScheme.__f_TEXT_COLOR_done = true; }
  static __f_CONTROL_COLOR_done = false;
  static get CONTROL_COLOR() {
    if (!ColorScheme.__f_CONTROL_COLOR_done) { ColorScheme.__f_CONTROL_COLOR_done = true; ColorScheme.__f_CONTROL_COLOR = new Color(30, 30, 30); }
    return ColorScheme.__f_CONTROL_COLOR;
  }
  static set CONTROL_COLOR(v) { ColorScheme.__f_CONTROL_COLOR = v; ColorScheme.__f_CONTROL_COLOR_done = true; }
  static __f_BORDER_COLOR_done = false;
  static get BORDER_COLOR() {
    if (!ColorScheme.__f_BORDER_COLOR_done) { ColorScheme.__f_BORDER_COLOR_done = true; ColorScheme.__f_BORDER_COLOR = new Color(23, 23, 23); }
    return ColorScheme.__f_BORDER_COLOR;
  }
  static set BORDER_COLOR(v) { ColorScheme.__f_BORDER_COLOR = v; ColorScheme.__f_BORDER_COLOR_done = true; }
  static __f_DARKER_GRAY_HOVER_COLOR_done = false;
  static get DARKER_GRAY_HOVER_COLOR() {
    if (!ColorScheme.__f_DARKER_GRAY_HOVER_COLOR_done) { ColorScheme.__f_DARKER_GRAY_HOVER_COLOR_done = true; ColorScheme.__f_DARKER_GRAY_HOVER_COLOR = new Color(60, 60, 60); }
    return ColorScheme.__f_DARKER_GRAY_HOVER_COLOR;
  }
  static set DARKER_GRAY_HOVER_COLOR(v) { ColorScheme.__f_DARKER_GRAY_HOVER_COLOR = v; ColorScheme.__f_DARKER_GRAY_HOVER_COLOR_done = true; }
  static __f_DARK_GRAY_HOVER_COLOR_done = false;
  static get DARK_GRAY_HOVER_COLOR() {
    if (!ColorScheme.__f_DARK_GRAY_HOVER_COLOR_done) { ColorScheme.__f_DARK_GRAY_HOVER_COLOR_done = true; ColorScheme.__f_DARK_GRAY_HOVER_COLOR = new Color(35, 35, 35); }
    return ColorScheme.__f_DARK_GRAY_HOVER_COLOR;
  }
  static set DARK_GRAY_HOVER_COLOR(v) { ColorScheme.__f_DARK_GRAY_HOVER_COLOR = v; ColorScheme.__f_DARK_GRAY_HOVER_COLOR_done = true; }
  static __f_PROGRESS_COMPLETE_COLOR_done = false;
  static get PROGRESS_COMPLETE_COLOR() {
    if (!ColorScheme.__f_PROGRESS_COMPLETE_COLOR_done) { ColorScheme.__f_PROGRESS_COMPLETE_COLOR_done = true; ColorScheme.__f_PROGRESS_COMPLETE_COLOR = new Color(55, 240, 70); }
    return ColorScheme.__f_PROGRESS_COMPLETE_COLOR;
  }
  static set PROGRESS_COMPLETE_COLOR(v) { ColorScheme.__f_PROGRESS_COMPLETE_COLOR = v; ColorScheme.__f_PROGRESS_COMPLETE_COLOR_done = true; }
  static __f_PROGRESS_ERROR_COLOR_done = false;
  static get PROGRESS_ERROR_COLOR() {
    if (!ColorScheme.__f_PROGRESS_ERROR_COLOR_done) { ColorScheme.__f_PROGRESS_ERROR_COLOR_done = true; ColorScheme.__f_PROGRESS_ERROR_COLOR = new Color(230, 30, 30); }
    return ColorScheme.__f_PROGRESS_ERROR_COLOR;
  }
  static set PROGRESS_ERROR_COLOR(v) { ColorScheme.__f_PROGRESS_ERROR_COLOR = v; ColorScheme.__f_PROGRESS_ERROR_COLOR_done = true; }
  static __f_PROGRESS_INPROGRESS_COLOR_done = false;
  static get PROGRESS_INPROGRESS_COLOR() {
    if (!ColorScheme.__f_PROGRESS_INPROGRESS_COLOR_done) { ColorScheme.__f_PROGRESS_INPROGRESS_COLOR_done = true; ColorScheme.__f_PROGRESS_INPROGRESS_COLOR = new Color(230, 150, 30); }
    return ColorScheme.__f_PROGRESS_INPROGRESS_COLOR;
  }
  static set PROGRESS_INPROGRESS_COLOR(v) { ColorScheme.__f_PROGRESS_INPROGRESS_COLOR = v; ColorScheme.__f_PROGRESS_INPROGRESS_COLOR_done = true; }
  static __f_GRAND_EXCHANGE_PRICE_done = false;
  static get GRAND_EXCHANGE_PRICE() {
    if (!ColorScheme.__f_GRAND_EXCHANGE_PRICE_done) { ColorScheme.__f_GRAND_EXCHANGE_PRICE_done = true; ColorScheme.__f_GRAND_EXCHANGE_PRICE = new Color(110, 225, 110); }
    return ColorScheme.__f_GRAND_EXCHANGE_PRICE;
  }
  static set GRAND_EXCHANGE_PRICE(v) { ColorScheme.__f_GRAND_EXCHANGE_PRICE = v; ColorScheme.__f_GRAND_EXCHANGE_PRICE_done = true; }
  static __f_GRAND_EXCHANGE_ALCH_done = false;
  static get GRAND_EXCHANGE_ALCH() {
    if (!ColorScheme.__f_GRAND_EXCHANGE_ALCH_done) { ColorScheme.__f_GRAND_EXCHANGE_ALCH_done = true; ColorScheme.__f_GRAND_EXCHANGE_ALCH = new Color(240, 207, 123); }
    return ColorScheme.__f_GRAND_EXCHANGE_ALCH;
  }
  static set GRAND_EXCHANGE_ALCH(v) { ColorScheme.__f_GRAND_EXCHANGE_ALCH = v; ColorScheme.__f_GRAND_EXCHANGE_ALCH_done = true; }
  static __f_GRAND_EXCHANGE_LIMIT_done = false;
  static get GRAND_EXCHANGE_LIMIT() {
    if (!ColorScheme.__f_GRAND_EXCHANGE_LIMIT_done) { ColorScheme.__f_GRAND_EXCHANGE_LIMIT_done = true; ColorScheme.__f_GRAND_EXCHANGE_LIMIT = new Color(50, 160, 250); }
    return ColorScheme.__f_GRAND_EXCHANGE_LIMIT;
  }
  static set GRAND_EXCHANGE_LIMIT(v) { ColorScheme.__f_GRAND_EXCHANGE_LIMIT = v; ColorScheme.__f_GRAND_EXCHANGE_LIMIT_done = true; }
  static __f_SCROLL_TRACK_COLOR_done = false;
  static get SCROLL_TRACK_COLOR() {
    if (!ColorScheme.__f_SCROLL_TRACK_COLOR_done) { ColorScheme.__f_SCROLL_TRACK_COLOR_done = true; ColorScheme.__f_SCROLL_TRACK_COLOR = new Color(25, 25, 25); }
    return ColorScheme.__f_SCROLL_TRACK_COLOR;
  }
  static set SCROLL_TRACK_COLOR(v) { ColorScheme.__f_SCROLL_TRACK_COLOR = v; ColorScheme.__f_SCROLL_TRACK_COLOR_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ColorScheme.__clinitDone) return;
    ColorScheme.__clinitDone = true;
  }

}

