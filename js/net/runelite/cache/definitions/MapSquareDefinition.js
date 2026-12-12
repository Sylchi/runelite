import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AbstractWorldMapDataDefinition } from './AbstractWorldMapDataDefinition.js';

export class MapSquareDefinition extends AbstractWorldMapDataDefinition {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MapSquareDefinition.__clinitDone) return;
    MapSquareDefinition.__clinitDone = true;
  }

  equals(obj) {
    if ((!(obj instanceof MapSquareDefinition)))
    {
      return false;
    }
    else
    {
      let other = obj;
      return ((other.displaySquareX == this.displaySquareX) && (other.displaySquareZ == this.displaySquareZ));
    }
  }

  hashCode() {
    return (this.displaySquareX | (this.displaySquareZ << 8));
  }

}

