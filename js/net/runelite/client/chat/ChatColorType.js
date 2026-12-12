import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ChatColorType {
  static NORMAL = Object.assign(new ChatColorType(), { __enumName: "NORMAL" });
  static HIGHLIGHT = Object.assign(new ChatColorType(), { __enumName: "HIGHLIGHT" });
  name() { return this.__enumName; }
  static values() { return [ChatColorType.NORMAL, ChatColorType.HIGHLIGHT]; }

  static __clinitDone = false;
  static __clinit() {
    if (ChatColorType.__clinitDone) return;
    ChatColorType.__clinitDone = true;
  }

}

