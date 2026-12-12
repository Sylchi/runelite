import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StructDefinition } from '../StructDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class StructLoader {
  static __clinitDone = false;
  static __clinit() {
    if (StructLoader.__clinitDone) return;
    StructLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new StructDefinition(id);
    let is = new InputStream(b);
    while (true)
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.decodeValues(opcode, def, is);
    }
    return def;
  }

  decodeValues(opcode, def, stream) {
    if ((opcode == 249))
    {
      (def.params = stream.readParams());
    }
  }

}

