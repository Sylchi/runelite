import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';

export class LocationsDefinition {
  regionX = 0;
  regionY = 0;
  locations = new ArrayList();

  getRegionX() {
    return this.regionX;
  }

  setRegionX(v) {
    this.regionX = v;
  }

  getRegionY() {
    return this.regionY;
  }

  setRegionY(v) {
    this.regionY = v;
  }

  getLocations() {
    return this.locations;
  }

  setLocations(v) {
    this.locations = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LocationsDefinition.__clinitDone) return;
    LocationsDefinition.__clinitDone = true;
  }

}

