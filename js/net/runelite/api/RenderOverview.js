import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { WorldMap } from './worldmap/WorldMap.js';

export class RenderOverview extends WorldMap {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RenderOverview.__clinitDone) return;
    RenderOverview.__clinitDone = true;
  }

  getWorldMapData() {
  }

}

