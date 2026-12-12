import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TeleportLocationData } from './TeleportLocationData.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TeleportLocationDataTest {
  static __clinitDone = false;
  static __clinit() {
    if (TeleportLocationDataTest.__clinitDone) return;
    TeleportLocationDataTest.__clinitDone = true;
  }

  testResources() {
    for (const data of TeleportLocationData.values())
    {
      let path = data.getIconPath();
      assertNotNull(path);
      {
        const in_ = getClass().getResourceAsStream(path);
        try {
          assertNotNull(in_);
        }
        finally
        {
          in_.close();
        }
      }
    }
  }

}

