import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class TitheFarmPluginConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TitheFarmPluginConfig.__clinitDone) return;
    TitheFarmPluginConfig.__clinitDone = true;
  }

  getColorUnwatered() {
    return new Color(255, 187, 0);
  }

  getColorWatered() {
    return new Color(0, 153, 255);
  }

}

