import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemChargePlugin } from './ItemChargePlugin.js';

export class ItemChargeInfobox extends Counter {
  plugin;
  item = 0;

  getPlugin() {
    return this.plugin;
  }

  setPlugin(v) {
    this.plugin = v;
  }

  getItem() {
    return this.item;
  }

  setItem(v) {
    this.item = v;
  }

  static __ctorParams = {
    5: [{ type: "ItemChargePlugin", ctor: () => ItemChargePlugin }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "String", ctor: () => String }, { type: "int" }, { type: "int" }],
  };

  constructor(plugin, image, name, charges, item) {
    super(image, this.plugin, charges);
    setTooltip(name);
    (this.plugin = plugin);
    (this.item = item);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargeInfobox.__clinitDone) return;
    ItemChargeInfobox.__clinitDone = true;
  }

  getTextColor() {
    return getPlugin().getColor(getCount());
  }

}

