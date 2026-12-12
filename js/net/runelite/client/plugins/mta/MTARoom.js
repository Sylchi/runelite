import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { MTAConfig } from './MTAConfig.js';

export class MTARoom {
  config;

  static __fieldAnns = {
    config: { type: "MTAConfig", anns: ["Getter(AccessLevel.PROTECTED)"], ctor: () => MTAConfig },
  };

  static __ctorParams = {
    1: [{ type: "MTAConfig", ctor: () => MTAConfig }],
  };

  constructor(config) {
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MTARoom.__clinitDone) return;
    MTARoom.__clinitDone = true;
  }

  inside() {
  }

  under(graphics2D) {
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
  }

}

