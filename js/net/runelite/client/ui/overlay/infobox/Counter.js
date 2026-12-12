import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { InfoBox } from './InfoBox.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../../../plugins/Plugin.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';

export class Counter extends InfoBox {
  count = 0;

  static __fieldAnns = {
    count: { type: "int", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    3: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }, { type: "int" }],
  };

  constructor(image, plugin, count) {
    super(image, plugin);
    (this.count = count);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Counter.__clinitDone) return;
    Counter.__clinitDone = true;
  }

  getText() {
    return Integer.toString(getCount());
  }

  getTextColor() {
    return Color.WHITE;
  }

}

