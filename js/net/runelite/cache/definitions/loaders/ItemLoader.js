import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityOpsLoader } from './EntityOpsLoader.js';
import { ItemDefinition } from '../ItemDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemLoader {
  entityOpsLoader = new EntityOpsLoader();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemLoader.__clinitDone) return;
    ItemLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new ItemDefinition(id);
    let is = new InputStream(b);
    while (true)
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.decodeValues(opcode, def, is);
    }
    this.post(def);
    return def;
  }

  decodeValues(opcode, def, stream) {
    if ((opcode == 1))
    {
      (def.inventoryModel = stream.readUnsignedShort());
    }
    else
    if ((opcode == 2))
    {
      (def.name = stream.readString());
    }
    else
    if ((opcode == 3))
    {
      (def.examine = stream.readString());
    }
    else
    if ((opcode == 4))
    {
      (def.zoom2d = stream.readUnsignedShort());
    }
    else
    if ((opcode == 5))
    {
      (def.xan2d = stream.readUnsignedShort());
    }
    else
    if ((opcode == 6))
    {
      (def.yan2d = stream.readUnsignedShort());
    }
    else
    if ((opcode == 7))
    {
      (def.xOffset2d = stream.readUnsignedShort());
      if ((def.xOffset2d > 32767))
      {
        (def.xOffset2d -= 65536);
      }
    }
    else
    if ((opcode == 8))
    {
      (def.yOffset2d = stream.readUnsignedShort());
      if ((def.yOffset2d > 32767))
      {
        (def.yOffset2d -= 65536);
      }
    }
    else
    if ((opcode == 9))
    {
      (def.unknown1 = stream.readString());
    }
    else
    if ((opcode == 11))
    {
      (def.stackable = 1);
    }
    else
    if ((opcode == 12))
    {
      (def.cost = stream.readInt());
    }
    else
    if ((opcode == 13))
    {
      (def.wearPos1 = stream.readByte());
    }
    else
    if ((opcode == 14))
    {
      (def.wearPos2 = stream.readByte());
    }
    else
    if ((opcode == 15))
    {
      (def.tradeable = false);
    }
    else
    if ((opcode == 16))
    {
      (def.members = true);
    }
    else
    if ((opcode == 23))
    {
      (def.maleModel0 = stream.readUnsignedShort());
      (def.maleOffset = stream.readUnsignedByte());
    }
    else
    if ((opcode == 24))
    {
      (def.maleModel1 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 25))
    {
      (def.femaleModel0 = stream.readUnsignedShort());
      (def.femaleOffset = stream.readUnsignedByte());
    }
    else
    if ((opcode == 26))
    {
      (def.femaleModel1 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 27))
    {
      (def.wearPos3 = stream.readByte());
    }
    else
    if (((opcode >= 30) && (opcode < 35)))
    {
      this.entityOpsLoader.decodeOp(def.groundOps, stream, (opcode - 30));
    }
    else
    if (((opcode >= 35) && (opcode < 40)))
    {
      (def.interfaceOptions[(opcode - 35)] = stream.readString());
    }
    else
    if ((opcode == 40))
    {
      let var5 = stream.readUnsignedByte();
      (def.colorFind = new Int16Array(var5));
      (def.colorReplace = new Int16Array(var5));
      for (let var4 = 0; (var4 < var5); (var4++))
      {
        (def.colorFind[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.colorReplace[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 41))
    {
      let var5 = stream.readUnsignedByte();
      (def.textureFind = new Int16Array(var5));
      (def.textureReplace = new Int16Array(var5));
      for (let var4 = 0; (var4 < var5); (var4++))
      {
        (def.textureFind[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.textureReplace[var4] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 42))
    {
      (def.shiftClickDropIndex = stream.readByte());
    }
    else
    if ((opcode == 43))
    {
      let opId = stream.readUnsignedByte();
      if ((def.subops == null))
      {
        (def.subops = new Array(5));
      }
      let valid = ((opId >= 0) && (opId < 5));
      if ((valid && (def.subops[opId] == null)))
      {
        (def.subops[opId] = new Array(20));
      }
      while (true)
      {
        let subopId = (stream.readUnsignedByte() - 1);
        if ((subopId == (-1)))
        {
          break;
        }
        let op = stream.readString();
        if (((valid && (subopId >= 0)) && (subopId < 20)))
        {
          (def.subops[opId][subopId] = op);
        }
      }
    }
    else
    if ((opcode == 44))
    {
      (def.inventoryModel = stream.readInt());
    }
    else
    if ((opcode == 45))
    {
      (def.maleModel0 = stream.readInt());
      (def.maleOffset = stream.readUnsignedByte());
    }
    else
    if ((opcode == 46))
    {
      (def.maleModel1 = stream.readInt());
    }
    else
    if ((opcode == 47))
    {
      (def.maleModel2 = stream.readInt());
    }
    else
    if ((opcode == 48))
    {
      (def.femaleModel0 = stream.readInt());
      (def.femaleOffset = stream.readUnsignedByte());
    }
    else
    if ((opcode == 49))
    {
      (def.femaleModel1 = stream.readInt());
    }
    else
    if ((opcode == 50))
    {
      (def.femaleModel2 = stream.readInt());
    }
    else
    if ((opcode == 51))
    {
      (def.maleHeadModel = stream.readInt());
    }
    else
    if ((opcode == 52))
    {
      (def.maleHeadModel2 = stream.readInt());
    }
    else
    if ((opcode == 53))
    {
      (def.femaleHeadModel = stream.readInt());
    }
    else
    if ((opcode == 54))
    {
      (def.femaleHeadModel2 = stream.readInt());
    }
    else
    if ((opcode == 65))
    {
      (def.geTradeable = true);
    }
    else
    if ((opcode == 75))
    {
      (def.weight = stream.readShort());
    }
    else
    if ((opcode == 78))
    {
      (def.maleModel2 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 79))
    {
      (def.femaleModel2 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 90))
    {
      (def.maleHeadModel = stream.readUnsignedShort());
    }
    else
    if ((opcode == 91))
    {
      (def.femaleHeadModel = stream.readUnsignedShort());
    }
    else
    if ((opcode == 92))
    {
      (def.maleHeadModel2 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 93))
    {
      (def.femaleHeadModel2 = stream.readUnsignedShort());
    }
    else
    if ((opcode == 94))
    {
      (def.category = stream.readUnsignedShort());
    }
    else
    if ((opcode == 95))
    {
      (def.zan2d = stream.readUnsignedShort());
    }
    else
    if ((opcode == 97))
    {
      (def.notedID = stream.readUnsignedShort());
    }
    else
    if ((opcode == 98))
    {
      (def.notedTemplate = stream.readUnsignedShort());
    }
    else
    if ((opcode == 99))
    {
      (def.fullRecolor = (((stream.readUnsignedShort()) << 16) >> 16));
    }
    else
    if (((opcode >= 100) && (opcode < 110)))
    {
      if ((def.countObj == null))
      {
        (def.countObj = new Int32Array(10));
        (def.countCo = new Int32Array(10));
      }
      (def.countObj[(opcode - 100)] = stream.readUnsignedShort());
      (def.countCo[(opcode - 100)] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 110))
    {
      (def.resizeX = stream.readUnsignedShort());
    }
    else
    if ((opcode == 111))
    {
      (def.resizeY = stream.readUnsignedShort());
    }
    else
    if ((opcode == 112))
    {
      (def.resizeZ = stream.readUnsignedShort());
    }
    else
    if ((opcode == 113))
    {
      (def.ambient = stream.readByte());
    }
    else
    if ((opcode == 114))
    {
      (def.contrast = stream.readByte());
    }
    else
    if ((opcode == 115))
    {
      (def.team = stream.readUnsignedByte());
    }
    else
    if ((opcode == 139))
    {
      (def.boughtId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 140))
    {
      (def.boughtTemplateId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 148))
    {
      (def.placeholderId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 149))
    {
      (def.placeholderTemplateId = stream.readUnsignedShort());
    }
    else
    if ((opcode == 160))
    {
      (def.stackable = 2);
    }
    else
    if ((opcode == 161))
    {
      let len = stream.readUnsignedShort();
      (def.holdingWhitelist = new Int32Array(len));
      for (let i = 0; (i < len); (i++))
      {
        (def.holdingWhitelist[i] = stream.readUnsignedShort());
      }
    }
    else
    if ((opcode == 200))
    {
      this.entityOpsLoader.decodeSubOp(def.groundOps, stream);
    }
    else
    if ((opcode == 201))
    {
      this.entityOpsLoader.decodeConditionalOp(def.groundOps, stream);
    }
    else
    if ((opcode == 202))
    {
      this.entityOpsLoader.decodeConditionalSubOp(def.groundOps, stream);
    }
    else
    if ((opcode == 249))
    {
      (def.params = stream.readParams());
    }
    else
    if ((opcode == 251))
    {
      (def.bronzeman = true);
    }
    else
    {
      ItemLoader.log.warn("Unrecognized opcode {}", opcode);
    }
  }

  post(def) {
    if ((def.stackable == 1))
    {
      (def.weight = 0);
    }
  }

}

