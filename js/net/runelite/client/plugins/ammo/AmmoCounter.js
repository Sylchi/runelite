import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../Plugin.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AmmoCounter extends Counter {
  itemID = 0;
  name;

  static __fieldAnns = {
    itemID: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    5: [{ type: "Plugin", ctor: () => Plugin }, { type: "int" }, { type: "int" }, { type: "String", ctor: () => String }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(plugin, itemID, count, name, image) {
    super(image, plugin, count);
    (this.itemID = itemID);
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AmmoCounter.__clinitDone) return;
    AmmoCounter.__clinitDone = true;
  }

  getText() {
    return QuantityFormatter.quantityToRSDecimalStack(getCount());
  }

  getTooltip() {
    return this.name;
  }

}

