import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../Plugin.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';

export class MembersIndicator extends InfoBox {
  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(image, plugin) {
    super(image, plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MembersIndicator.__clinitDone) return;
    MembersIndicator.__clinitDone = true;
  }

  getTextColor() {
    return Color.WHITE;
  }

}

