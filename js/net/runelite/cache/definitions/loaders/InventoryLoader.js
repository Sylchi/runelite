import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InventoryDefinition } from '../InventoryDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class InventoryLoader {
  static __clinitDone = false;
  static __clinit() {
    if (InventoryLoader.__clinitDone) return;
    InventoryLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new InventoryDefinition();
    (def.id = id);
    let is = new InputStream(b);
    while (true)
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      if ((opcode == 2))
      {
        (def.size = is.readUnsignedShort());
      }
      else
      if ((opcode == 249))
      {
        (def.params = is.readParams());
      }
    }
    return def;
  }

}

