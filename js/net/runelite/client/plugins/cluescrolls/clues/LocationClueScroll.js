import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';

export class LocationClueScroll {
  static __clinitDone = false;
  static __clinit() {
    if (LocationClueScroll.__clinitDone) return;
    LocationClueScroll.__clinitDone = true;
  }

  getLocation(plugin) {
  }

  getLocations(plugin) {
    let location = this.getLocation(plugin);
    return ((location == null) ? new Array(0) : [location]);
  }

}

