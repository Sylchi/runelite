import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FontDefinition } from '../FontDefinition.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class FontLoader {
  static __clinitDone = false;
  static __clinit() {
    if (FontLoader.__clinitDone) return;
    FontLoader.__clinitDone = true;
  }

  load(buffer) {
    let fontDefinition = new FontDefinition();
    if ((buffer.length == 257))
    {
      for (let i = 0; (i < fontDefinition.advances.length); (i++))
      {
        (fontDefinition.advances[i] = (buffer[i] & 255));
      }
      (fontDefinition.ascent = (buffer[256] & 255));
    }
    else
    {
      throw new RuntimeException("Font data buffer is the wrong size");
    }
    return fontDefinition;
  }

}

