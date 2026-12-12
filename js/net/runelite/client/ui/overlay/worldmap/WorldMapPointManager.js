import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { WorldMapPoint } from './WorldMapPoint.js';

export class WorldMapPointManager {
  worldMapPoints = new CopyOnWriteArrayList();

  static __fieldAnns = {
    worldMapPoints: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapPointManager.__clinitDone) return;
    WorldMapPointManager.__clinitDone = true;
  }

  add(worldMapPoint) {
    this.worldMapPoints.add(worldMapPoint);
  }

  remove(worldMapPoint) {
    this.worldMapPoints.remove(worldMapPoint);
  }

  removeIf(filter) {
    this.worldMapPoints.removeIf(filter);
  }

}

