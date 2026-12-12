import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';

export class ComponentConstants {
  static __f_STANDARD_BORDER_done = false;
  static get STANDARD_BORDER() {
    if (!ComponentConstants.__f_STANDARD_BORDER_done) { ComponentConstants.__f_STANDARD_BORDER_done = true; ComponentConstants.__f_STANDARD_BORDER = 4; }
    return ComponentConstants.__f_STANDARD_BORDER;
  }
  static set STANDARD_BORDER(v) { ComponentConstants.__f_STANDARD_BORDER = v; ComponentConstants.__f_STANDARD_BORDER_done = true; }
  static __f_STANDARD_WIDTH_done = false;
  static get STANDARD_WIDTH() {
    if (!ComponentConstants.__f_STANDARD_WIDTH_done) { ComponentConstants.__f_STANDARD_WIDTH_done = true; ComponentConstants.__f_STANDARD_WIDTH = 129; }
    return ComponentConstants.__f_STANDARD_WIDTH;
  }
  static set STANDARD_WIDTH(v) { ComponentConstants.__f_STANDARD_WIDTH = v; ComponentConstants.__f_STANDARD_WIDTH_done = true; }
  static __f_STANDARD_BACKGROUND_COLOR_done = false;
  static get STANDARD_BACKGROUND_COLOR() {
    if (!ComponentConstants.__f_STANDARD_BACKGROUND_COLOR_done) { ComponentConstants.__f_STANDARD_BACKGROUND_COLOR_done = true; ComponentConstants.__f_STANDARD_BACKGROUND_COLOR = new Color(70, 61, 50, 156); }
    return ComponentConstants.__f_STANDARD_BACKGROUND_COLOR;
  }
  static set STANDARD_BACKGROUND_COLOR(v) { ComponentConstants.__f_STANDARD_BACKGROUND_COLOR = v; ComponentConstants.__f_STANDARD_BACKGROUND_COLOR_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ComponentConstants.__clinitDone) return;
    ComponentConstants.__clinitDone = true;
  }

}

