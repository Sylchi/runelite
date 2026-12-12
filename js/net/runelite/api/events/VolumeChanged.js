import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class VolumeChanged {
  type;

  static __clinitDone = false;
  static __clinit() {
    if (VolumeChanged.__clinitDone) return;
    VolumeChanged.__clinitDone = true;
  }

}


export class Type {
  static MUSIC = Object.assign(new Type(), { __enumName: "MUSIC" });
  static EFFECTS = Object.assign(new Type(), { __enumName: "EFFECTS" });
  static AREA = Object.assign(new Type(), { __enumName: "AREA" });
  name() { return this.__enumName; }
  static values() { return [Type.MUSIC, Type.EFFECTS, Type.AREA]; }

  static __clinitDone = false;
  static __clinit() {
    if (Type.__clinitDone) return;
    Type.__clinitDone = true;
  }

}

