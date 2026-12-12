import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class GameTimerImageType {
  static ITEM = Object.assign(new GameTimerImageType(), { __enumName: "ITEM" });
  static SPRITE = Object.assign(new GameTimerImageType(), { __enumName: "SPRITE" });
  name() { return this.__enumName; }
  static values() { return [GameTimerImageType.ITEM, GameTimerImageType.SPRITE]; }

  static __clinitDone = false;
  static __clinit() {
    if (GameTimerImageType.__clinitDone) return;
    GameTimerImageType.__clinitDone = true;
  }

}

