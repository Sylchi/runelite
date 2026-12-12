import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class WikiConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WikiConfig.__clinitDone) return;
    WikiConfig.__clinitDone = true;
  }

  leftClickSearch() {
    return false;
  }

  showWikiMinimapButton() {
    return true;
  }

}

