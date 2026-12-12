import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KingdomPlugin } from './KingdomPlugin.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';

export class KingdomCounter extends Counter {
  plugin;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "KingdomPlugin", ctor: () => KingdomPlugin }],
  };

  constructor(image, plugin) {
    super(image, this.plugin, this.plugin.getApproval());
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (KingdomCounter.__clinitDone) return;
    KingdomCounter.__clinitDone = true;
  }

  getText() {
    return (KingdomPlugin.getApprovalPercent(this.plugin.getApproval()) + "%");
  }

  getTooltip() {
    return (((("Approval: " + this.plugin.getApproval()) + "/") + KingdomPlugin.MAX_APPROVAL) + "</br>");
    ("Coffer: " + QuantityFormatter.quantityToStackSize(this.plugin.getCoffer()));
  }

}

