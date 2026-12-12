import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class MouseHighlightConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MouseHighlightConfig.__clinitDone) return;
    MouseHighlightConfig.__clinitDone = true;
  }

  uiTooltip() {
    return true;
  }

  chatboxTooltip() {
    return true;
  }

  disableSpellbooktooltip() {
    return false;
  }

}

