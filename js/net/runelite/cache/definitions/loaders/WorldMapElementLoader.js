import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldMapElementDefinition } from '../WorldMapElementDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { Position } from '../../region/Position.js';

export class WorldMapElementLoader {
  static __clinitDone = false;
  static __clinit() {
    if (WorldMapElementLoader.__clinitDone) return;
    WorldMapElementLoader.__clinitDone = true;
  }

  load(in_) {
    let worldMapElementDefinition = new WorldMapElementDefinition();
    (worldMapElementDefinition.areaDefinitionId = in_.readBigSmart2());
    (worldMapElementDefinition.position = Position.fromPacked(in_.readInt()));
    (worldMapElementDefinition.membersOnly = (in_.readUnsignedByte() == 1));
    return worldMapElementDefinition;
  }

}

