import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class ItemStatConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatConfig.__clinitDone) return;
    ItemStatConfig.__clinitDone = true;
  }

  consumableStats() {
    return true;
  }

  equipmentStats() {
    return true;
  }

  geStats() {
    return true;
  }

  relative() {
    return true;
  }

  absolute() {
    return true;
  }

  theoretical() {
    return false;
  }

  showWeight() {
    return true;
  }

  showStatsInBank() {
    return true;
  }

  alwaysShowBaseStats() {
    return false;
  }

  colorBetterUncapped() {
    return new Color(3403315);
  }

  colorBetterSomeCapped() {
    return new Color(10284595);
  }

  colorBetterCapped() {
    return new Color(15658547);
  }

  colorNoChange() {
    return new Color(15658734);
  }

  colorWorse() {
    return new Color(15610675);
  }

}

