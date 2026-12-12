import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetSizeMode {
  static __f_ABSOLUTE_done = false;
  static get ABSOLUTE() {
    if (!WidgetSizeMode.__f_ABSOLUTE_done) { WidgetSizeMode.__f_ABSOLUTE_done = true; WidgetSizeMode.__f_ABSOLUTE = 0; }
    return WidgetSizeMode.__f_ABSOLUTE;
  }
  static set ABSOLUTE(v) { WidgetSizeMode.__f_ABSOLUTE = v; WidgetSizeMode.__f_ABSOLUTE_done = true; }
  static __f_MINUS_done = false;
  static get MINUS() {
    if (!WidgetSizeMode.__f_MINUS_done) { WidgetSizeMode.__f_MINUS_done = true; WidgetSizeMode.__f_MINUS = 1; }
    return WidgetSizeMode.__f_MINUS;
  }
  static set MINUS(v) { WidgetSizeMode.__f_MINUS = v; WidgetSizeMode.__f_MINUS_done = true; }
  static __f_ABSOLUTE_16384THS_done = false;
  static get ABSOLUTE_16384THS() {
    if (!WidgetSizeMode.__f_ABSOLUTE_16384THS_done) { WidgetSizeMode.__f_ABSOLUTE_16384THS_done = true; WidgetSizeMode.__f_ABSOLUTE_16384THS = 2; }
    return WidgetSizeMode.__f_ABSOLUTE_16384THS;
  }
  static set ABSOLUTE_16384THS(v) { WidgetSizeMode.__f_ABSOLUTE_16384THS = v; WidgetSizeMode.__f_ABSOLUTE_16384THS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetSizeMode.__clinitDone) return;
    WidgetSizeMode.__clinitDone = true;
  }

}

