import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SoundEffect1Loader } from './SoundEffect1Loader.js';
import { SoundEffectDefinition } from '../../sound/SoundEffectDefinition.js';
import { SoundEffect1Definition } from '../../sound/SoundEffect1Definition.js';
import { InputStream } from '../../../io/InputStream.js';

export class SoundEffectLoader {
  static __clinitDone = false;
  static __clinit() {
    if (SoundEffectLoader.__clinitDone) return;
    SoundEffectLoader.__clinitDone = true;
  }

  load(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.load$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof SoundEffectDefinition && __args[1] instanceof InputStream) return this.load$2(...__args);
    }
  }

  load$1(b) {
    let se = new SoundEffectDefinition();
    let in_ = new InputStream(b);
    this.load(se, in_);
    return se;
  }

  load$2(se, var1) {
    for (let var2 = 0; (var2 < 10); (var2++))
    {
      let var3 = var1.readUnsignedByte();
      if ((var3 != 0))
      {
        var1.setOffset((var1.getOffset() - 1));
        let se1Loader = new SoundEffect1Loader();
        let se1 = se1Loader.load(var1);
        (se.field1008[var2] = se1);
      }
    }
    (se.field1006 = var1.readUnsignedShort());
    (se.field1009 = var1.readUnsignedShort());
  }

}

