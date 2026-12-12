import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CannonPlugin } from './CannonPlugin.js';

export class CannonCounter extends InfoBox {
  plugin;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "CannonPlugin", ctor: () => CannonPlugin }],
  };

  constructor(img, plugin) {
    super(img, this.plugin);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonCounter.__clinitDone) return;
    CannonCounter.__clinitDone = true;
  }

  getText() {
    return String.valueOf(this.plugin.getCballsLeft());
  }

  getTextColor() {
    return this.plugin.getStateColor();
  }

}

