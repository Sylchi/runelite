import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FrameDefinition } from '../FrameDefinition.js';
import { FramemapDefinition } from '../FramemapDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class FrameLoader {
  static __clinitDone = false;
  static __clinit() {
    if (FrameLoader.__clinitDone) return;
    FrameLoader.__clinitDone = true;
  }

  load(framemap, id, b) {
    let def = new FrameDefinition();
    let in_ = new InputStream(b);
    let data = new InputStream(b);
    (def.id = id);
    (def.framemap = framemap);
    let framemapArchiveIndex = in_.readUnsignedShort();
    let length = in_.readUnsignedByte();
    data.skip((3 + length));
    let indexFrameIds = new Int32Array(500);
    let scratchTranslatorX = new Int32Array(500);
    let scratchTranslatorY = new Int32Array(500);
    let scratchTranslatorZ = new Int32Array(500);
    let lastI = (-1);
    let index = 0;
    for (let i = 0; (i < length); (i++))
    {
      let var9 = in_.readUnsignedByte();
      if ((var9 <= 0))
      {
        continue;
      }
      if ((def.framemap.types[i] != 0))
      {
        for (let var10 = (i - 1); (var10 > lastI); (var10--))
        {
          if ((def.framemap.types[var10] == 0))
          {
            (indexFrameIds[index] = var10);
            (scratchTranslatorX[index] = 0);
            (scratchTranslatorY[index] = 0);
            (scratchTranslatorZ[index] = 0);
            (index++);
            break;
          }
        }
      }
      (indexFrameIds[index] = i);
      let var11 = 0;
      if ((def.framemap.types[i] == 3))
      {
        (var11 = 128);
      }
      if (((var9 & 1) != 0))
      {
        (scratchTranslatorX[index] = data.readShortSmart());
      }
      else
      {
        (scratchTranslatorX[index] = var11);
      }
      if (((var9 & 2) != 0))
      {
        (scratchTranslatorY[index] = data.readShortSmart());
      }
      else
      {
        (scratchTranslatorY[index] = var11);
      }
      if (((var9 & 4) != 0))
      {
        (scratchTranslatorZ[index] = data.readShortSmart());
      }
      else
      {
        (scratchTranslatorZ[index] = var11);
      }
      (lastI = i);
      (index++);
      if ((def.framemap.types[i] == 5))
      {
        (def.showing = true);
      }
    }
    if ((data.getOffset() != b.length))
    {
      throw new RuntimeException();
    }
    (def.translatorCount = index);
    (def.indexFrameIds = new Int32Array(index));
    (def.translator_x = new Int32Array(index));
    (def.translator_y = new Int32Array(index));
    (def.translator_z = new Int32Array(index));
    for (let i = 0; (i < index); (i++))
    {
      (def.indexFrameIds[i] = indexFrameIds[i]);
      (def.translator_x[i] = scratchTranslatorX[i]);
      (def.translator_y[i] = scratchTranslatorY[i]);
      (def.translator_z[i] = scratchTranslatorZ[i]);
    }
    return def;
  }

}

