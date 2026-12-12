import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldMapDataLoader } from './WorldMapDataLoader.js';
import { WorldMapElementLoader } from './WorldMapElementLoader.js';
import { WorldMapCompositeDefinition } from '../WorldMapCompositeDefinition.js';
import { WorldMapElementDefinition } from '../WorldMapElementDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { Position } from '../../region/Position.js';

export class WorldMapCompositeLoader {
  rev238 = true;

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapCompositeLoader.__clinitDone) return;
    WorldMapCompositeLoader.__clinitDone = true;
  }

  configureForRevision(rev) {
    (this.rev238 = (rev > 425));
    return this;
  }

  load(buffer) {
    let worldMapDataLoader = new WorldMapDataLoader(this.rev238);
    let worldMapElementLoader = new WorldMapElementLoader();
    let worldMapCompositeDefinition = new WorldMapCompositeDefinition();
    let in_ = new InputStream(buffer);
    let worldData0Count = in_.readUnsignedShort();
    for (let i = 0; (i < worldData0Count); (i++))
    {
      worldMapCompositeDefinition.mapSquareDefinitions.add(worldMapDataLoader.loadMapSquare(in_));
    }
    let worldData1Amount = in_.readUnsignedShort();
    for (let i = 0; (i < worldData1Amount); (i++))
    {
      worldMapCompositeDefinition.zoneDefinitions.add(worldMapDataLoader.loadZone(in_));
    }
    let iconAmount = in_.readUnsignedShort();
    for (let i = 0; (i < iconAmount); (i++))
    {
      worldMapCompositeDefinition.worldMapElementDefinitions.add(worldMapElementLoader.load(in_));
    }
    for (const element of worldMapCompositeDefinition.worldMapElementDefinitions)
    {
      let position = element.getPosition();
      element.setOffset(worldMapCompositeDefinition.calculateWorldOffset(position));
    }
    return worldMapCompositeDefinition;
  }

}

