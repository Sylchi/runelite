import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class MTAConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MTAConfig.__clinitDone) return;
    MTAConfig.__clinitDone = true;
  }

  alchemy() {
    return true;
  }

  graveyard() {
    return true;
  }

  telekinetic() {
    return true;
  }

  enchantment() {
    return true;
  }

}

