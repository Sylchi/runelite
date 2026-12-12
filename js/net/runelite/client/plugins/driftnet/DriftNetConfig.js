import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class DriftNetConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DriftNetConfig.__clinitDone) return;
    DriftNetConfig.__clinitDone = true;
  }

  showNetStatus() {
    return true;
  }

  countColor() {
    return Color.WHITE;
  }

  highlightUntaggedFish() {
    return true;
  }

  timeoutDelay() {
    return 60;
  }

  untaggedFishColor() {
    return Color.CYAN;
  }

  tagAnnetteWhenNoNets() {
    return true;
  }

  annetteTagColor() {
    return Color.RED;
  }

}

