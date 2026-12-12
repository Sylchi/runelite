import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KitDefinition } from '../KitDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class KitLoader {
  static __clinitDone = false;
  static __clinit() {
    if (KitLoader.__clinitDone) return;
    KitLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new KitDefinition(id);
    let is = new InputStream(b);
    for (; ; )
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      if ((opcode == 1))
      {
        (def.bodyPartId = is.readUnsignedByte());
      }
      else
      if ((opcode == 2))
      {
        let length = is.readUnsignedByte();
        (def.models = new Int32Array(length));
        for (let index = 0; (index < length); (index++))
        {
          (def.models[index] = is.readUnsignedShort());
        }
      }
      else
      if ((opcode == 3))
      {
        (def.nonSelectable = true);
      }
      else
      if ((opcode == 5))
      {
        let length = is.readUnsignedByte();
        (def.models = new Int32Array(length));
        for (let index = 0; (index < length); (index++))
        {
          (def.models[index] = is.readInt());
        }
      }
      else
      if ((opcode == 40))
      {
        let length = is.readUnsignedByte();
        (def.recolorToFind = new Int16Array(length));
        (def.recolorToReplace = new Int16Array(length));
        for (let index = 0; (index < length); (index++))
        {
          (def.recolorToFind[index] = is.readShort());
          (def.recolorToReplace[index] = is.readShort());
        }
      }
      else
      if ((opcode == 41))
      {
        let length = is.readUnsignedByte();
        (def.retextureToFind = new Int16Array(length));
        (def.retextureToReplace = new Int16Array(length));
        for (let index = 0; (index < length); (index++))
        {
          (def.retextureToFind[index] = is.readShort());
          (def.retextureToReplace[index] = is.readShort());
        }
      }
      else
      if (((opcode >= 60) && (opcode < 70)))
      {
        (def.chatheadModels[(opcode - 60)] = is.readUnsignedShort());
      }
      else
      if (((opcode >= 70) && (opcode < 80)))
      {
        (def.chatheadModels[(opcode - 70)] = is.readInt());
      }
    }
    return def;
  }

}

