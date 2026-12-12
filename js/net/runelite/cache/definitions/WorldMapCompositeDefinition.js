import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Position } from '../region/Position.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { MapSquareDefinition } from './MapSquareDefinition.js';
import { ZoneDefinition } from './ZoneDefinition.js';

export class WorldMapCompositeDefinition {
  mapSquareDefinitions = new HashSet();
  zoneDefinitions = new HashSet();
  worldMapElementDefinitions = new ArrayList();

  getMapSquareDefinitions() {
    return this.mapSquareDefinitions;
  }

  setMapSquareDefinitions(v) {
    this.mapSquareDefinitions = v;
  }

  getZoneDefinitions() {
    return this.zoneDefinitions;
  }

  setZoneDefinitions(v) {
    this.zoneDefinitions = v;
  }

  getWorldMapElementDefinitions() {
    return this.worldMapElementDefinitions;
  }

  setWorldMapElementDefinitions(v) {
    this.worldMapElementDefinitions = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapCompositeDefinition.__clinitDone) return;
    WorldMapCompositeDefinition.__clinitDone = true;
  }

  calculateWorldOffset(position) {
    let squareX = (Math.trunc(position.getX() / 64));
    let squareZ = (Math.trunc(position.getY() / 64));
    let zoneX = (Math.trunc((position.getX() & 63) / 8));
    let zoneZ = (Math.trunc((position.getY() & 63) / 8));
    let offset = null;
    for (const mapSquare of this.mapSquareDefinitions)
    {
      if (((squareX == mapSquare.displaySquareX) && (squareZ == mapSquare.displaySquareZ)))
      {
        let shiftX = ((mapSquare.sourceSquareX - mapSquare.displaySquareX) * 64);
        let shiftZ = ((mapSquare.sourceSquareZ - mapSquare.displaySquareZ) * 64);
        (offset = new Position(shiftX, shiftZ, mapSquare.getMinLevel()));
      }
    }
    for (const zone of this.zoneDefinitions)
    {
      if (((((squareX == zone.displaySquareX) && (squareZ == zone.displaySquareZ)) && (zoneX == zone.displayZoneX)) && (zoneZ == zone.displayZoneZ)))
      {
        let shiftX = (((zone.sourceSquareX - zone.displaySquareX) * 64) + ((zone.sourceZoneX - zone.displayZoneX) * 8));
        let shiftZ = (((zone.sourceSquareZ - zone.displaySquareZ) * 64) + ((zone.sourceZoneZ - zone.displayZoneZ) * 8));
        (offset = new Position(shiftX, shiftZ, zone.getMinLevel()));
      }
    }
    return offset;
  }

}

