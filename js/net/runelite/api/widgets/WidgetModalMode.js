import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetModalMode {
  static __f_MODAL_NOCLICKTHROUGH_done = false;
  static get MODAL_NOCLICKTHROUGH() {
    if (!WidgetModalMode.__f_MODAL_NOCLICKTHROUGH_done) { WidgetModalMode.__f_MODAL_NOCLICKTHROUGH_done = true; WidgetModalMode.__f_MODAL_NOCLICKTHROUGH = 0; }
    return WidgetModalMode.__f_MODAL_NOCLICKTHROUGH;
  }
  static set MODAL_NOCLICKTHROUGH(v) { WidgetModalMode.__f_MODAL_NOCLICKTHROUGH = v; WidgetModalMode.__f_MODAL_NOCLICKTHROUGH_done = true; }
  static __f_NON_MODAL_done = false;
  static get NON_MODAL() {
    if (!WidgetModalMode.__f_NON_MODAL_done) { WidgetModalMode.__f_NON_MODAL_done = true; WidgetModalMode.__f_NON_MODAL = 1; }
    return WidgetModalMode.__f_NON_MODAL;
  }
  static set NON_MODAL(v) { WidgetModalMode.__f_NON_MODAL = v; WidgetModalMode.__f_NON_MODAL_done = true; }
  static __f_MODAL_CLICKTHROUGH_done = false;
  static get MODAL_CLICKTHROUGH() {
    if (!WidgetModalMode.__f_MODAL_CLICKTHROUGH_done) { WidgetModalMode.__f_MODAL_CLICKTHROUGH_done = true; WidgetModalMode.__f_MODAL_CLICKTHROUGH = 3; }
    return WidgetModalMode.__f_MODAL_CLICKTHROUGH;
  }
  static set MODAL_CLICKTHROUGH(v) { WidgetModalMode.__f_MODAL_CLICKTHROUGH = v; WidgetModalMode.__f_MODAL_CLICKTHROUGH_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetModalMode.__clinitDone) return;
    WidgetModalMode.__clinitDone = true;
  }

}

