import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HealthBarDefinition } from '../HealthBarDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class HealthBarLoader {
  static __clinitDone = false;
  static __clinit() {
    if (HealthBarLoader.__clinitDone) return;
    HealthBarLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new HealthBarDefinition();
    let is = new InputStream(b);
    (def.id = id);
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
    if ((opcode == 1))
    {
      stream.readUnsignedShort();
    }
    else
    if ((opcode == 2))
    {
      (def.field3277 = stream.readUnsignedByte());
    }
    else
    if ((opcode == 3))
    {
      (def.field3278 = stream.readUnsignedByte());
    }
    else
    if ((opcode == 4))
    {
      (def.field3283 = 0);
    }
    else
    if ((opcode == 5))
    {
      (def.field3275 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 6))
    {
      stream.readUnsignedByte();
    }
    else
    if ((opcode == 7))
    {
      (def.healthBarFrontSpriteId = stream.readBigSmart2());
    }
    else
    if ((opcode == 8))
    {
      (def.healthBarBackSpriteId = stream.readBigSmart2());
    }
    else
    if ((opcode == 11))
    {
      (def.field3283 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 14))
    {
      (def.healthScale = stream.readUnsignedByte());
    }
    else
    if ((opcode == 15))
    {
      (def.healthBarPadding = stream.readUnsignedByte());
    }
  }

}

