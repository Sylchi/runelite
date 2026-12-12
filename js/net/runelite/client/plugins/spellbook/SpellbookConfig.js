import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class SpellbookConfig extends Config {
  GROUP = "spellbook";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpellbookConfig.__clinitDone) return;
    SpellbookConfig.__clinitDone = true;
  }

}

