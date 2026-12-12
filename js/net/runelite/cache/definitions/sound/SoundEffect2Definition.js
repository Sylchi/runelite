import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SoundEffect2Definition {
  field1085 = 0;
  field1086 = new Int32Array(2);
  field1087 = 0;
  field1088 = 0;
  field1089 = 0;
  field1090 = new Int32Array(2);
  field1091 = 0;
  field1092 = 2;
  field1093 = 0;
  field1094 = 0;
  field1095 = 0;

  static __ctorParams = {
    0: [],
  };

  constructor() {
    (this.field1086[0] = 0);
    (this.field1086[1] = 65535);
    (this.field1090[0] = 0);
    (this.field1090[1] = 65535);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffect2Definition.__clinitDone) return;
    SoundEffect2Definition.__clinitDone = true;
  }

}

