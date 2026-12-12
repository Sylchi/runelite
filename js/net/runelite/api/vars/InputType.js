import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class InputType {
  static RUNELITE_CHATBOX_PANEL = Object.assign(new InputType(), { __enumName: "RUNELITE_CHATBOX_PANEL" });
  static RUNELITE = Object.assign(new InputType(), { __enumName: "RUNELITE" });
  static NONE = Object.assign(new InputType(), { __enumName: "NONE" });
  static PRIVATE_MESSAGE = Object.assign(new InputType(), { __enumName: "PRIVATE_MESSAGE" });
  static SEARCH = Object.assign(new InputType(), { __enumName: "SEARCH" });
  name() { return this.__enumName; }
  static values() { return [InputType.RUNELITE_CHATBOX_PANEL, InputType.RUNELITE, InputType.NONE, InputType.PRIVATE_MESSAGE, InputType.SEARCH]; }

  type = 0;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (InputType.__clinitDone) return;
    InputType.__clinitDone = true;
  }

}

