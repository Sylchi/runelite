import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SoundEffect2Loader } from './SoundEffect2Loader.js';
import { SoundEffect3Loader } from './SoundEffect3Loader.js';
import { SoundEffect1Definition } from '../../sound/SoundEffect1Definition.js';
import { SoundEffect2Definition } from '../../sound/SoundEffect2Definition.js';
import { InputStream } from '../../../io/InputStream.js';

export class SoundEffect1Loader {
  se2Loader = new SoundEffect2Loader();
  se3Loader = new SoundEffect3Loader();

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffect1Loader.__clinitDone) return;
    SoundEffect1Loader.__clinitDone = true;
  }

  load(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof InputStream) return this.load$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof SoundEffect1Definition && __args[1] instanceof InputStream) return this.load$2(...__args);
    }
  }

  load$1(in_) {
    let se = new SoundEffect1Definition();
    this.load(se, in_);
    return se;
  }

  load$2(se, var1) {
    (se.field1181 = this.se2Loader.load(var1));
    (se.field1173 = this.se2Loader.load(var1));
    let var2 = var1.readUnsignedByte();
    if ((var2 != 0))
    {
      var1.setOffset((var1.getOffset() - 1));
      (se.field1174 = this.se2Loader.load(var1));
      (se.field1193 = this.se2Loader.load(var1));
    }
    (var2 = var1.readUnsignedByte());
    if ((var2 != 0))
    {
      var1.setOffset((var1.getOffset() - 1));
      (se.field1183 = this.se2Loader.load(var1));
      (se.field1192 = this.se2Loader.load(var1));
    }
    (var2 = var1.readUnsignedByte());
    if ((var2 != 0))
    {
      var1.setOffset((var1.getOffset() - 1));
      (se.field1178 = this.se2Loader.load(var1));
      (se.field1175 = this.se2Loader.load(var1));
    }
    for (let var3 = 0; (var3 < 10); (var3++))
    {
      let var4 = var1.readUnsignedShortSmart();
      if ((var4 == 0))
      {
        break;
      }
      (se.field1180[var3] = var4);
      (se.field1179[var3] = var1.readShortSmart());
      (se.field1177[var3] = var1.readUnsignedShortSmart());
    }
    (se.field1187 = var1.readUnsignedShortSmart());
    (se.field1184 = var1.readUnsignedShortSmart());
    (se.field1176 = var1.readUnsignedShort());
    (se.field1188 = var1.readUnsignedShort());
    (se.field1186 = new SoundEffect2Definition());
    (se.field1182 = this.se3Loader.load(var1, se.field1186));
  }

}

