import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SoundEffect2Loader } from './SoundEffect2Loader.js';
import { SoundEffect2Definition } from '../../sound/SoundEffect2Definition.js';
import { SoundEffect3Definition } from '../../sound/SoundEffect3Definition.js';
import { InputStream } from '../../../io/InputStream.js';

export class SoundEffect3Loader {
  se2Loader = new SoundEffect2Loader();

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffect3Loader.__clinitDone) return;
    SoundEffect3Loader.__clinitDone = true;
  }

  load(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof InputStream && __args[1] instanceof SoundEffect2Definition) return this.load$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof SoundEffect3Definition && __args[1] instanceof InputStream && __args[2] instanceof SoundEffect2Definition) return this.load$3(...__args);
    }
  }

  load$2(in_, var2) {
    let se = new SoundEffect3Definition();
    this.load(se, in_, var2);
    return se;
  }

  load$3(se, var1, var2) {
    let var3 = var1.readUnsignedByte();
    (se.field1155[0] = (var3 >> 4));
    (se.field1155[1] = (var3 & 15));
    if ((var3 != 0))
    {
      (se.field1156[0] = var1.readUnsignedShort());
      (se.field1156[1] = var1.readUnsignedShort());
      let var4 = var1.readUnsignedByte();
      let var5;
      let var6;
      for ((var5 = 0); (var5 < 2); (var5++))
      {
        for ((var6 = 0); (var6 < se.field1155[var5]); (var6++))
        {
          (se.field1154[var5][0][var6] = var1.readUnsignedShort());
          (se.field1159[var5][0][var6] = var1.readUnsignedShort());
        }
      }
      for ((var5 = 0); (var5 < 2); (var5++))
      {
        for ((var6 = 0); (var6 < se.field1155[var5]); (var6++))
        {
          if (((var4 & ((1 << (var5 * 4)) << var6)) != 0))
          {
            (se.field1154[var5][1][var6] = var1.readUnsignedShort());
            (se.field1159[var5][1][var6] = var1.readUnsignedShort());
          }
          else
          {
            (se.field1154[var5][1][var6] = se.field1154[var5][0][var6]);
            (se.field1159[var5][1][var6] = se.field1159[var5][0][var6]);
          }
        }
      }
      if (((var4 != 0) || (se.field1156[1] != se.field1156[0])))
      {
        this.se2Loader.method1144(var2, var1);
      }
    }
    else
    {
      let var7 = se.field1156;
      (se.field1156[1] = 0);
      (var7[0] = 0);
    }
  }

}

