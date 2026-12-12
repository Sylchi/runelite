import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LinkedList } from '../../../../../../tools/runtime/java/util/LinkedList.js';
import { WorldMapDefinition } from '../WorldMapDefinition.js';
import { WorldMapType0 } from '../WorldMapType0.js';
import { WorldMapType1 } from '../WorldMapType1.js';
import { WorldMapType2 } from '../WorldMapType2.js';
import { WorldMapType3 } from '../WorldMapType3.js';
import { WorldMapTypeBase } from '../WorldMapTypeBase.js';
import { InputStream } from '../../io/InputStream.js';
import { Position } from '../../region/Position.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';

export class WorldMapLoader {
  static __clinitDone = false;
  static __clinit() {
    if (WorldMapLoader.__clinitDone) return;
    WorldMapLoader.__clinitDone = true;
  }

  load(b, fileId) {
    let def = new WorldMapDefinition();
    let in_ = new InputStream(b);
    (def.fileId = fileId);
    (def.safeName = in_.readString());
    (def.name = in_.readString());
    let packedPos = in_.readInt();
    (def.position = Position.fromPacked(packedPos));
    (def.emptyTileColor = in_.readInt());
    (def.backgroundColor = in_.readInt());
    in_.readUnsignedByte();
    (def.isSurface = (in_.readUnsignedByte() == 1));
    (def.defaultZoom = in_.readUnsignedByte());
    let var3 = in_.readUnsignedByte();
    (def.regionList = new LinkedList());
    for (let var4 = 0; (var4 < var3); (var4++))
    {
      def.regionList.add(this.loadType(in_));
    }
    return def;
  }

  loadType(var1) {
    let var2 = var1.readUnsignedByte();
    let base;
    switch (var2) {
      case 0:
      case 1:
      case 2:
      case 3:
      default:
    }
    return base;
  }

  load0(in_) {
    let wm = new WorldMapType0();
    (wm.plane = in_.readUnsignedByte());
    (wm.numberOfPlanes = in_.readUnsignedByte());
    (wm.xLow = in_.readUnsignedShort());
    (wm.chunk_xLow = in_.readUnsignedByte());
    (wm.yLow = in_.readUnsignedShort());
    (wm.chunk_yLow = in_.readUnsignedByte());
    (wm.xHigh = in_.readUnsignedShort());
    (wm.chunk_xHigh = in_.readUnsignedByte());
    (wm.yHigh = in_.readUnsignedShort());
    (wm.chunk_yHigh = in_.readUnsignedByte());
    return wm;
  }

  load1(in_) {
    let wm = new WorldMapType1();
    (wm.plane = in_.readUnsignedByte());
    (wm.numberOfPlanes = in_.readUnsignedByte());
    (wm.xLowerLeft = in_.readUnsignedShort());
    (wm.yLowerLeft = in_.readUnsignedShort());
    (wm.xLowerRight = in_.readUnsignedShort());
    (wm.yUpperLeft = in_.readUnsignedShort());
    (wm.xUpperLeft = in_.readUnsignedShort());
    (wm.yLowerRight = in_.readUnsignedShort());
    (wm.xUpperRight = in_.readUnsignedShort());
    (wm.yUpperRight = in_.readUnsignedShort());
    return wm;
  }

  load2(in_) {
    let wm = new WorldMapType2();
    (wm.plane = in_.readUnsignedByte());
    (wm.numberOfPlanes = in_.readUnsignedByte());
    (wm.xLow = in_.readUnsignedShort());
    (wm.yLow = in_.readUnsignedShort());
    (wm.xHigh = in_.readUnsignedShort());
    (wm.yHigh = in_.readUnsignedShort());
    return wm;
  }

  load3(in_) {
    let wm = new WorldMapType3();
    (wm.oldPlane = in_.readUnsignedByte());
    (wm.numberOfPlanes = in_.readUnsignedByte());
    (wm.oldX = in_.readUnsignedShort());
    (wm.chunk_oldXLow = in_.readUnsignedByte());
    (wm.chunk_oldXHigh = in_.readUnsignedByte());
    (wm.oldY = in_.readUnsignedShort());
    (wm.chunk_oldYLow = in_.readUnsignedByte());
    (wm.chunk_oldYHigh = in_.readUnsignedByte());
    (wm.newX = in_.readUnsignedShort());
    (wm.chunk_newXLow = in_.readUnsignedByte());
    (wm.chunk_newXHigh = in_.readUnsignedByte());
    (wm.newY = in_.readUnsignedShort());
    (wm.chunk_newYLow = in_.readUnsignedByte());
    (wm.chunk_newYHigh = in_.readUnsignedByte());
    return wm;
  }

}

