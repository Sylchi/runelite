import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CustomCursor } from './CustomCursor.js';
import { Config } from '../../config/Config.js';

export class CustomCursorConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CustomCursorConfig.__clinitDone) return;
    CustomCursorConfig.__clinitDone = true;
  }

  selectedCursor() {
    return CustomCursor.RS3_GOLD;
  }

}

