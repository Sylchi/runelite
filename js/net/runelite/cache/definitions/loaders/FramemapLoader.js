import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FramemapDefinition } from '../FramemapDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class FramemapLoader {
  static __clinitDone = false;
  static __clinit() {
    if (FramemapLoader.__clinitDone) return;
    FramemapLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new FramemapDefinition();
    let in_ = new InputStream(b);
    (def.id = id);
    (def.length = in_.readUnsignedByte());
    (def.types = new Int32Array(def.length));
    (def.frameMaps = new Int32Array(def.length));
    for (let i = 0; (i < def.length); (i++))
    {
      (def.types[i] = in_.readUnsignedByte());
    }
    for (let i = 0; (i < def.length); (i++))
    {
      (def.frameMaps[i] = new Int32Array(in_.readUnsignedByte()));
    }
    for (let i = 0; (i < def.length); (i++))
    {
      for (let j = 0; (j < def.frameMaps[i].length); (j++))
      {
        (def.frameMaps[i][j] = in_.readUnsignedByte());
      }
    }
    return def;
  }

}

