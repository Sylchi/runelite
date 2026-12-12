import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetClosed {
  groupId = 0;
  modalMode = 0;
  unload;

  static __fieldAnns = {
    groupId: { type: "int", anns: ["Interface"] },
    modalMode: { type: "int", anns: ["MagicConstant(valuesFromClass=WidgetModalMode.class)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WidgetClosed.__clinitDone) return;
    WidgetClosed.__clinitDone = true;
  }

}

