import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AreaDefinition } from '../AreaDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class AreaLoader {
  static __clinitDone = false;
  static __clinit() {
    if (AreaLoader.__clinitDone) return;
    AreaLoader.__clinitDone = true;
  }

  load(b, id) {
    let in_ = new InputStream(b);
    let def = new AreaDefinition();
    (def.id = id);
    for (; ; )
    {
      let opcode = in_.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.processOpcode(def, in_, opcode);
    }
    return def;
  }

  processOpcode(def, in_, opcode) {
    if ((opcode == 1))
    {
      (def.spriteId = in_.readBigSmart2());
    }
    else
    if ((opcode == 2))
    {
      (def.field3294 = in_.readBigSmart2());
    }
    else
    if ((opcode == 3))
    {
      (def.name = in_.readString());
    }
    else
    if ((opcode == 4))
    {
      (def.textColor = in_.readUnsigned24BitInt());
    }
    else
    if ((opcode == 5))
    {
      in_.readUnsigned24BitInt();
    }
    else
    if ((opcode == 6))
    {
      (def.textScale = in_.readUnsignedByte());
    }
    else
    if ((opcode == 7))
    {
      let var3 = in_.readUnsignedByte();
      if (((var3 & 1) == 0))
      {
      }
      if (((var3 & 2) == 2))
      {
      }
    }
    else
    if ((opcode == 8))
    {
      in_.readUnsignedByte();
    }
    else
    if (((opcode >= 10) && (opcode <= 14)))
    {
      (def.field3298[(opcode - 10)] = in_.readString());
    }
    else
    if ((opcode == 15))
    {
      let var3 = in_.readUnsignedByte();
      (def.field3300 = new Int32Array((var3 * 2)));
      let var4;
      for ((var4 = 0); (var4 < (var3 * 2)); (var4++))
      {
        (def.field3300[var4] = in_.readShort());
      }
      in_.readInt();
      (var4 = in_.readUnsignedByte());
      (def.field3292 = new Int32Array(var4));
      let var5;
      for ((var5 = 0); (var5 < def.field3292.length); (var5++))
      {
        (def.field3292[var5] = in_.readInt());
      }
      (def.field3309 = new Int8Array(var3));
      for ((var5 = 0); (var5 < var3); (var5++))
      {
        (def.field3309[var5] = in_.readByte());
      }
    }
    else
    if ((opcode == 16))
    {
    }
    else
    if ((opcode == 17))
    {
      (def.field3308 = in_.readString());
    }
    else
    if ((opcode == 18))
    {
      in_.readBigSmart2();
    }
    else
    if ((opcode == 19))
    {
      (def.category = in_.readUnsignedShort());
    }
    else
    if ((opcode == 21))
    {
      in_.readInt();
    }
    else
    if ((opcode == 22))
    {
      in_.readInt();
    }
    else
    if ((opcode == 23))
    {
      in_.readUnsignedByte();
      in_.readUnsignedByte();
      in_.readUnsignedByte();
    }
    else
    if ((opcode == 24))
    {
      in_.readShort();
      in_.readShort();
    }
    else
    if ((opcode == 25))
    {
      in_.readBigSmart2();
    }
    else
    if ((opcode == 28))
    {
      in_.readUnsignedByte();
    }
    else
    if ((opcode == 29))
    {
      in_.skip(1);
    }
    else
    if ((opcode == 30))
    {
      in_.skip(1);
    }
  }

}

