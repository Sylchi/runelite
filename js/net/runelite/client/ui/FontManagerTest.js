import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FontManager } from './FontManager.js';
import { assertNotNull } from '../../../../../tools/runtime/org/junit/Assert.js';

export class FontManagerTest {
  static __clinitDone = false;
  static __clinit() {
    if (FontManagerTest.__clinitDone) return;
    FontManagerTest.__clinitDone = true;
  }

  getRunescapeFont() {
    assertNotNull(FontManager.getRunescapeFont());
  }

  getRunescapeSmallFont() {
    assertNotNull(FontManager.getRunescapeSmallFont());
  }

}

