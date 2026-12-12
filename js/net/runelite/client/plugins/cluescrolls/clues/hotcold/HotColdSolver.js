import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { Rectangle } from '../../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { WorldPoint } from '../../../../../api/coords/WorldPoint.js';
import { HotColdTemperature } from './HotColdTemperature.js';
import { HotColdTemperatureChange } from './HotColdTemperatureChange.js';

export class HotColdSolver {
  possibleLocations;
  lastWorldPoint;

  getPossibleLocations() {
    return this.possibleLocations;
  }

  setPossibleLocations(v) {
    this.possibleLocations = v;
  }

  getLastWorldPoint() {
    return this.lastWorldPoint;
  }

  setLastWorldPoint(v) {
    this.lastWorldPoint = v;
  }

  static __fieldAnns = {
    lastWorldPoint: { type: "WorldPoint", anns: ["Nullable"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    1: [{ type: "Set" }],
  };

  constructor(possibleLocations) {
    (this.possibleLocations = possibleLocations);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdSolver.__clinitDone) return;
    HotColdSolver.__clinitDone = true;
  }

  signal(worldPoint, temperature, temperatureChange) {
    let maxSquaresAway = temperature.getMaxDistance();
    let minSquaresAway = temperature.getMinDistance();
    let maxDistanceArea = new Rectangle((worldPoint.getX() - maxSquaresAway), (worldPoint.getY() - maxSquaresAway), ((2 * maxSquaresAway) + 1), ((2 * maxSquaresAway) + 1));
    let minDistanceArea = new Rectangle((worldPoint.getX() - minSquaresAway), (worldPoint.getY() - minSquaresAway), ((2 * minSquaresAway) + 1), ((2 * minSquaresAway) + 1));
    this.possibleLocations.removeIf((entry) => (minDistanceArea.contains(entry.getRect()) || (!maxDistanceArea.intersects(entry.getRect()))));
    if (((this.lastWorldPoint != null) && (temperatureChange != null)))
    {
      switch (temperatureChange) {
        case (typeof COLDER === 'undefined' ? null : COLDER):
        case (typeof WARMER === 'undefined' ? null : WARMER):
        case (typeof SAME === 'undefined' ? null : SAME):
      }
    }
    (this.lastWorldPoint = worldPoint);
    return getPossibleLocations();
  }

}

