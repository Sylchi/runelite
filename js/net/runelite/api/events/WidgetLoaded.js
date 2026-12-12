import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetLoaded {
  groupId = 0;

  getGroupId() {
    return this.groupId;
  }

  setGroupId(v) {
    this.groupId = v;
  }

  static __fieldAnns = {
    groupId: { type: "int", anns: ["Interface","Getter(onMethod_=@Interface)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WidgetLoaded.__clinitDone) return;
    WidgetLoaded.__clinitDone = true;
  }

}

