import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SpotAnimDefinition } from '../SpotAnimDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class SpotAnimLoader {
  static __clinitDone = false;
  static __clinit() {
    if (SpotAnimLoader.__clinitDone) return;
    SpotAnimLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new SpotAnimDefinition();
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
      (def.modelId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 2))
    {
      (def.animationId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 3))
    {
      (def.modelId = stream.readInt());
    }
    else
    if ((opcode == 4))
    {
      (def.resizeX = stream.readUnsignedShort());
    }
    else
    if ((opcode == 5))
    {
      (def.resizeY = stream.readUnsignedShort());
    }
    else
    if ((opcode == 6))
    {
      (def.rotaton = stream.readUnsignedShort());
    }
    else
    if ((opcode == 7))
    {
      (def.ambient = stream.readUnsignedByte());
    }
    else
    if ((opcode == 8))
    {
      (def.contrast = stream.readUnsignedByte());
    }
    else
    if ((opcode == 9))
    {
      (def.debugName = stream.readString());
    }
    else
    if ((opcode == 10))
    {
      (def.clickable = false);
    }
    else
    if ((opcode == 40))
    {
      let var3 = stream.readUnsignedByte();
      (def.recolorToFind = new Int16Array(var3));
      (def.recolorToReplace = new Int16Array(var3));
      for (let var4 = 0; (var4 < var3); (var4++))
      {
        (def.recolorToFind[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.recolorToReplace[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 41))
    {
      let var3 = stream.readUnsignedByte();
      (def.textureToFind = new Int16Array(var3));
      (def.textureToReplace = new Int16Array(var3));
      for (let var4 = 0; (var4 < var3); (var4++))
      {
        (def.textureToFind[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.textureToReplace[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 42))
    {
      (def.fullRecolor = (((stream.readUnsignedShort()) << 16) >> 16));
    }
  }

}

