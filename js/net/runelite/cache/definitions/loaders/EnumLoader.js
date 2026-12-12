import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EnumDefinition } from '../EnumDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { ScriptVarType } from '../../util/ScriptVarType.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class EnumLoader {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (EnumLoader.__clinitDone) return;
    EnumLoader.__clinitDone = true;
  }

  load(id, b) {
    if (((b.length == 1) && (b[0] == 0)))
    {
      return null;
    }
    let def = new EnumDefinition();
    let is = new InputStream(b);
    def.setId(id);
    for (; ; )
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.processOp(opcode, def, is);
    }
    return def;
  }

  processOp(opcode, def, is) {
    switch (opcode) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
      default:
    }
  }

}

