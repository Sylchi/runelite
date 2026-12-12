import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { VarbitDefinition } from '../VarbitDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class VarbitLoader {
  static __clinitDone = false;
  static __clinit() {
    if (VarbitLoader.__clinitDone) return;
    VarbitLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new VarbitDefinition();
    let is = new InputStream(b);
    def.setId(id);
    for (; ; )
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      if ((opcode == 1))
      {
        def.setIndex(is.readUnsignedShort());
        def.setLeastSignificantBit(is.readUnsignedByte());
        def.setMostSignificantBit(is.readUnsignedByte());
      }
    }
    return def;
  }

}

