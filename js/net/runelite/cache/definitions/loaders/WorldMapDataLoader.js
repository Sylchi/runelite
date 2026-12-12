import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MapSquareDefinition } from '../MapSquareDefinition.js';
import { ZoneDefinition } from '../ZoneDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class WorldMapDataLoader {
  rev238;

  static __ctorParams = {
    0: [],
    1: [{ type: "boolean" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'boolean') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0() {
    this.__ctor1(true);
  }

  __ctor1(rev238) {
    (this.rev238 = rev238);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapDataLoader.__clinitDone) return;
    WorldMapDataLoader.__clinitDone = true;
  }

  loadMapSquare(in_) {
    let worldMapDataType = in_.readUnsignedByte();
    if ((worldMapDataType != 0))
    {
      throw new RuntimeException(("Expected worldMapDataType 0 got " + worldMapDataType));
    }
    let mapSquareDefinition = new MapSquareDefinition();
    (mapSquareDefinition.minLevel = in_.readUnsignedByte());
    (mapSquareDefinition.levels = in_.readUnsignedByte());
    (mapSquareDefinition.sourceSquareX = in_.readUnsignedShort());
    (mapSquareDefinition.sourceSquareZ = in_.readUnsignedShort());
    (mapSquareDefinition.displaySquareX = in_.readUnsignedShort());
    (mapSquareDefinition.displaySquareZ = in_.readUnsignedShort());
    if ((!this.rev238))
    {
      (mapSquareDefinition.groupId = in_.readBigSmart2());
      (mapSquareDefinition.fileId = in_.readBigSmart2());
    }
    return mapSquareDefinition;
  }

  loadZone(in_) {
    let worldMapDataType = in_.readUnsignedByte();
    if ((worldMapDataType != 1))
    {
      throw new RuntimeException(("Expected worldMapDataType 1 got " + worldMapDataType));
    }
    let zoneDefinition = new ZoneDefinition();
    (zoneDefinition.minLevel = in_.readUnsignedByte());
    (zoneDefinition.levels = in_.readUnsignedByte());
    (zoneDefinition.sourceSquareX = in_.readUnsignedShort());
    (zoneDefinition.sourceSquareZ = in_.readUnsignedShort());
    (zoneDefinition.sourceZoneX = in_.readUnsignedByte());
    (zoneDefinition.sourceZoneZ = in_.readUnsignedByte());
    (zoneDefinition.displaySquareX = in_.readUnsignedShort());
    (zoneDefinition.displaySquareZ = in_.readUnsignedShort());
    (zoneDefinition.displayZoneX = in_.readUnsignedByte());
    (zoneDefinition.displayZoneZ = in_.readUnsignedByte());
    if ((!this.rev238))
    {
      (zoneDefinition.groupId = in_.readBigSmart2());
      (zoneDefinition.fileId = in_.readBigSmart2());
    }
    return zoneDefinition;
  }

}

