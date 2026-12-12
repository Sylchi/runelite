import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class LightBox {
  static __f_WIDTH_done = false;
  static get WIDTH() {
    if (!LightBox.__f_WIDTH_done) { LightBox.__f_WIDTH_done = true; LightBox.__f_WIDTH = 5; }
    return LightBox.__f_WIDTH;
  }
  static set WIDTH(v) { LightBox.__f_WIDTH = v; LightBox.__f_WIDTH_done = true; }
  static __f_HEIGHT_done = false;
  static get HEIGHT() {
    if (!LightBox.__f_HEIGHT_done) { LightBox.__f_HEIGHT_done = true; LightBox.__f_HEIGHT = 5; }
    return LightBox.__f_HEIGHT;
  }
  static set HEIGHT(v) { LightBox.__f_HEIGHT = v; LightBox.__f_HEIGHT_done = true; }
  static __f_COMBINATIONS_POWER_done = false;
  static get COMBINATIONS_POWER() {
    if (!LightBox.__f_COMBINATIONS_POWER_done) { LightBox.__f_COMBINATIONS_POWER_done = true; LightBox.__f_COMBINATIONS_POWER = 8; }
    return LightBox.__f_COMBINATIONS_POWER;
  }
  static set COMBINATIONS_POWER(v) { LightBox.__f_COMBINATIONS_POWER = v; LightBox.__f_COMBINATIONS_POWER_done = true; }
  static __f_LIGHT_BULB_ON_done = false;
  static get LIGHT_BULB_ON() {
    if (!LightBox.__f_LIGHT_BULB_ON_done) { LightBox.__f_LIGHT_BULB_ON_done = true; LightBox.__f_LIGHT_BULB_ON = 20357; }
    return LightBox.__f_LIGHT_BULB_ON;
  }
  static set LIGHT_BULB_ON(v) { LightBox.__f_LIGHT_BULB_ON = v; LightBox.__f_LIGHT_BULB_ON_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (LightBox.__clinitDone) return;
    LightBox.__clinitDone = true;
  }

}

