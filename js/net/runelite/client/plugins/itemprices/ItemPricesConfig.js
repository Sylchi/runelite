import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class ItemPricesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemPricesConfig.__clinitDone) return;
    ItemPricesConfig.__clinitDone = true;
  }

  showGEPrice() {
    return true;
  }

  showHAValue() {
    return true;
  }

  showEA() {
    return true;
  }

  hideInventory() {
    return true;
  }

  showAlchProfit() {
    return false;
  }

  showWhileAlching() {
    return true;
  }

}

