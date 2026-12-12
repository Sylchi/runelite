import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Position } from './Position.js';

export class Location {
  id = 0;
  type = 0;
  orientation = 0;
  position;

  static __clinitDone = false;
  static __clinit() {
    if (Location.__clinitDone) return;
    Location.__clinitDone = true;
  }

}

