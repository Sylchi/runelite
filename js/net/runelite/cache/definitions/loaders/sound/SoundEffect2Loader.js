import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SoundEffect2Definition } from '../../sound/SoundEffect2Definition.js';
import { InputStream } from '../../../io/InputStream.js';

export class SoundEffect2Loader {
  static __clinitDone = false;
  static __clinit() {
    if (SoundEffect2Loader.__clinitDone) return;
    SoundEffect2Loader.__clinitDone = true;
  }

  load(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof InputStream) return this.load$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof SoundEffect2Definition && __args[1] instanceof InputStream) return this.load$2(...__args);
    }
  }

  load$1(in_) {
    let se = new SoundEffect2Definition();
    this.load(se, in_);
    return se;
  }

  load$2(se, var1) {
    (se.field1087 = var1.readUnsignedByte());
    (se.field1088 = var1.readInt());
    (se.field1089 = var1.readInt());
    this.method1144(se, var1);
  }

  method1144(se, var1) {
    (se.field1092 = var1.readUnsignedByte());
    (se.field1086 = new Int32Array(se.field1092));
    (se.field1090 = new Int32Array(se.field1092));
    for (let var2 = 0; (var2 < se.field1092); (var2++))
    {
      (se.field1086[var2] = var1.readUnsignedShort());
      (se.field1090[var2] = var1.readUnsignedShort());
    }
  }

}

