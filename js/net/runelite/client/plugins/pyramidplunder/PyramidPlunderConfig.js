import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class PyramidPlunderConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PyramidPlunderConfig.__clinitDone) return;
    PyramidPlunderConfig.__clinitDone = true;
  }

  hideTimer() {
    return true;
  }

  showExactTimer() {
    return true;
  }

  timerLowWarning() {
    return 30;
  }

  highlightDoorsColor() {
    return Color.green;
  }

  highlightDoors() {
    return true;
  }

  highlightSpeartrapsColor() {
    return Color.orange;
  }

  highlightSpeartraps() {
    return true;
  }

  highlightContainersColor() {
    return Color.yellow;
  }

  highlightUrnsFloor() {
    return 9;
  }

  highlightChestFloor() {
    return 9;
  }

  highlightSarcophagusFloor() {
    return 9;
  }

}

