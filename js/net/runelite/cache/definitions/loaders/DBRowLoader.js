import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DBTableLoader } from './DBTableLoader.js';
import { DBRowDefinition } from '../DBRowDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { ScriptVarType } from '../../util/ScriptVarType.js';

export class DBRowLoader {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (DBRowLoader.__clinitDone) return;
    DBRowLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new DBRowDefinition(id);
    let is = new InputStream(b);
    while (true)
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.decode(opcode, def, is);
    }
    return def;
  }

  decode(opcode, def, stream) {
    switch (opcode) {
      case 3:
      case 4:
      default:
    }
  }

}

