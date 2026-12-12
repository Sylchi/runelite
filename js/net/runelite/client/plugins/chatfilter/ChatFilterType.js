import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class ChatFilterType {
  static CENSOR_WORDS = Object.assign(new ChatFilterType(), { __enumName: "CENSOR_WORDS" });
  static CENSOR_MESSAGE = Object.assign(new ChatFilterType(), { __enumName: "CENSOR_MESSAGE" });
  static REMOVE_MESSAGE = Object.assign(new ChatFilterType(), { __enumName: "REMOVE_MESSAGE" });
  name() { return this.__enumName; }
  static values() { return [ChatFilterType.CENSOR_WORDS, ChatFilterType.CENSOR_MESSAGE, ChatFilterType.REMOVE_MESSAGE]; }

  static __clinitDone = false;
  static __clinit() {
    if (ChatFilterType.__clinitDone) return;
    ChatFilterType.__clinitDone = true;
  }

}

