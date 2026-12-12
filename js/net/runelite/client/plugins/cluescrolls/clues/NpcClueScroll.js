import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';

export class NpcClueScroll {
  static __clinitDone = false;
  static __clinit() {
    if (NpcClueScroll.__clinitDone) return;
    NpcClueScroll.__clinitDone = true;
  }

  getNpcs(plugin) {
  }

  getNpcRegions() {
    return Collections.emptyList();
  }

}

