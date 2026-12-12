import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Tooltip } from './Tooltip.js';

export class TooltipManager {
  tooltips = new ArrayList();

  static __fieldAnns = {
    tooltips: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TooltipManager.__clinitDone) return;
    TooltipManager.__clinitDone = true;
  }

  add(tooltip) {
    this.tooltips.add(tooltip);
  }

  addFront(tooltip) {
    this.tooltips.add(0, tooltip);
  }

  clear() {
    this.tooltips.clear();
  }

}

