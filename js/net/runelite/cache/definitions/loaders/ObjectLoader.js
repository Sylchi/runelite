import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityOpsLoader } from './EntityOpsLoader.js';
import { ObjectDefinition } from '../ObjectDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class ObjectLoader {
  static __f_REV_220_OBJ_ARCHIVE_REV_done = false;
  static get REV_220_OBJ_ARCHIVE_REV() {
    if (!ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV_done) { ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV_done = true; ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV = 1673; }
    return ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV;
  }
  static set REV_220_OBJ_ARCHIVE_REV(v) { ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV = v; ObjectLoader.__f_REV_220_OBJ_ARCHIVE_REV_done = true; }
  rev220SoundData = true;
  entityOpsLoader = new EntityOpsLoader();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  isRev220SoundData() {
    return this.rev220SoundData;
  }

  setRev220SoundData(v) {
    this.rev220SoundData = v;
  }

  getEntityOpsLoader() {
    return this.entityOpsLoader;
  }

  setEntityOpsLoader(v) {
    this.entityOpsLoader = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectLoader.__clinitDone) return;
    ObjectLoader.__clinitDone = true;
  }

  configureForRevision(rev) {
    (this.rev220SoundData = (rev >= ObjectLoader.REV_220_OBJ_ARCHIVE_REV));
    return this;
  }

  load(id, b) {
    let def = new ObjectDefinition();
    let is = new InputStream(b);
    def.setId(id);
    for (; ; )
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.processOp(opcode, def, is);
    }
    this.post(def);
    return def;
  }

  processOp(opcode, def, is) {
    if ((opcode == 1))
    {
      let length = is.readUnsignedByte();
      if ((length > 0))
      {
        let objectTypes = new Int32Array(length);
        let objectModels = new Int32Array(length);
        for (let index = 0; (index < length); (index++))
        {
          (objectModels[index] = is.readUnsignedShort());
          (objectTypes[index] = is.readUnsignedByte());
        }
        def.setObjectTypes(objectTypes);
        def.setObjectModels(objectModels);
      }
    }
    else
    if ((opcode == 2))
    {
      def.setName(is.readString());
    }
    else
    if ((opcode == 5))
    {
      let length = is.readUnsignedByte();
      if ((length > 0))
      {
        def.setObjectTypes(null);
        let objectModels = new Int32Array(length);
        for (let index = 0; (index < length); (index++))
        {
          (objectModels[index] = is.readUnsignedShort());
        }
        def.setObjectModels(objectModels);
      }
    }
    else
    if ((opcode == 6))
    {
      let length = is.readUnsignedByte();
      if ((length > 0))
      {
        let objectTypes = new Int32Array(length);
        let objectModels = new Int32Array(length);
        for (let index = 0; (index < length); (index++))
        {
          (objectModels[index] = is.readInt());
          (objectTypes[index] = is.readUnsignedByte());
        }
        def.setObjectTypes(objectTypes);
        def.setObjectModels(objectModels);
      }
    }
    else
    if ((opcode == 7))
    {
      let length = is.readUnsignedByte();
      if ((length > 0))
      {
        def.setObjectTypes(null);
        let objectModels = new Int32Array(length);
        for (let index = 0; (index < length); (index++))
        {
          (objectModels[index] = is.readInt());
        }
        def.setObjectModels(objectModels);
      }
    }
    else
    if ((opcode == 14))
    {
      def.setSizeX(is.readUnsignedByte());
    }
    else
    if ((opcode == 15))
    {
      def.setSizeY(is.readUnsignedByte());
    }
    else
    if ((opcode == 17))
    {
      def.setInteractType(0);
      def.setBlocksProjectile(false);
    }
    else
    if ((opcode == 18))
    {
      def.setBlocksProjectile(false);
    }
    else
    if ((opcode == 19))
    {
      def.setWallOrDoor(is.readUnsignedByte());
    }
    else
    if ((opcode == 21))
    {
      def.setContouredGround(0);
    }
    else
    if ((opcode == 22))
    {
      def.setMergeNormals(true);
    }
    else
    if ((opcode == 23))
    {
      def.setModelClipped(true);
    }
    else
    if ((opcode == 24))
    {
      def.setAnimationID(is.readUnsignedShort());
      if ((def.getAnimationID() == 65535))
      {
        def.setAnimationID((-1));
      }
    }
    else
    if ((opcode == 27))
    {
      def.setInteractType(1);
    }
    else
    if ((opcode == 28))
    {
      def.setDecorDisplacement(is.readUnsignedByte());
    }
    else
    if ((opcode == 29))
    {
      def.setAmbient(is.readByte());
    }
    else
    if (((opcode >= 30) && (opcode < 35)))
    {
      this.entityOpsLoader.decodeOp(def.getOps(), is, (opcode - 30));
    }
    else
    if ((opcode == 39))
    {
      def.setContrast((is.readByte() * 25));
    }
    else
    if ((opcode == 40))
    {
      let length = is.readUnsignedByte();
      let recolorToFind = new Int16Array(length);
      let recolorToReplace = new Int16Array(length);
      for (let index = 0; (index < length); (index++))
      {
        (recolorToFind[index] = is.readShort());
        (recolorToReplace[index] = is.readShort());
      }
      def.setRecolorToFind(recolorToFind);
      def.setRecolorToReplace(recolorToReplace);
    }
    else
    if ((opcode == 41))
    {
      let length = is.readUnsignedByte();
      let retextureToFind = new Int16Array(length);
      let textureToReplace = new Int16Array(length);
      for (let index = 0; (index < length); (index++))
      {
        (retextureToFind[index] = is.readShort());
        (textureToReplace[index] = is.readShort());
      }
      def.setRetextureToFind(retextureToFind);
      def.setTextureToReplace(textureToReplace);
    }
    else
    if ((opcode == 42))
    {
      def.setFullRecolor((((is.readUnsignedShort()) << 16) >> 16));
    }
    else
    if ((opcode == 61))
    {
      def.setCategory(is.readUnsignedShort());
    }
    else
    if ((opcode == 62))
    {
      def.setRotated(true);
    }
    else
    if ((opcode == 64))
    {
      def.setShadow(false);
    }
    else
    if ((opcode == 65))
    {
      def.setModelSizeX(is.readUnsignedShort());
    }
    else
    if ((opcode == 66))
    {
      def.setModelSizeHeight(is.readUnsignedShort());
    }
    else
    if ((opcode == 67))
    {
      def.setModelSizeY(is.readUnsignedShort());
    }
    else
    if ((opcode == 68))
    {
      def.setMapSceneID(is.readUnsignedShort());
    }
    else
    if ((opcode == 69))
    {
      def.setBlockingMask(is.readByte());
    }
    else
    if ((opcode == 70))
    {
      def.setOffsetX(is.readUnsignedShort());
    }
    else
    if ((opcode == 71))
    {
      def.setOffsetHeight(is.readUnsignedShort());
    }
    else
    if ((opcode == 72))
    {
      def.setOffsetY(is.readUnsignedShort());
    }
    else
    if ((opcode == 73))
    {
      def.setObstructsGround(true);
    }
    else
    if ((opcode == 74))
    {
      def.setHollow(true);
    }
    else
    if ((opcode == 75))
    {
      def.setSupportsItems(is.readUnsignedByte());
    }
    else
    if ((opcode == 78))
    {
      def.setAmbientSoundId(is.readUnsignedShort());
      def.setAmbientSoundDistance(is.readUnsignedByte());
      if (this.rev220SoundData)
      {
        def.setAmbientSoundRetain(is.readUnsignedByte());
      }
    }
    else
    if ((opcode == 79))
    {
      def.setAmbientSoundChangeTicksMin(is.readUnsignedShort());
      def.setAmbientSoundChangeTicksMax(is.readUnsignedShort());
      def.setAmbientSoundDistance(is.readUnsignedByte());
      if (this.rev220SoundData)
      {
        def.setAmbientSoundRetain(is.readUnsignedByte());
      }
      let length = is.readUnsignedByte();
      let ambientSoundIds = new Int32Array(length);
      for (let index = 0; (index < length); (index++))
      {
        (ambientSoundIds[index] = is.readUnsignedShort());
      }
      def.setAmbientSoundIds(ambientSoundIds);
    }
    else
    if ((opcode == 81))
    {
      def.setContouredGround((is.readUnsignedByte() * 256));
    }
    else
    if ((opcode == 82))
    {
      def.setMapAreaId(is.readUnsignedShort());
    }
    else
    if ((opcode == 89))
    {
      def.setRandomizeAnimStart(true);
    }
    else
    if ((opcode == 90))
    {
      def.setDeferAnimChange(true);
    }
    else
    if ((opcode == 91))
    {
      def.setSoundDistanceFadeCurve(is.readUnsignedByte());
    }
    else
    if (((opcode == 77) || (opcode == 92)))
    {
      let varpID = is.readUnsignedShort();
      if ((varpID == 65535))
      {
        (varpID = (-1));
      }
      def.setVarbitID(varpID);
      let configId = is.readUnsignedShort();
      if ((configId == 65535))
      {
        (configId = (-1));
      }
      def.setVarpID(configId);
      let var_ = (-1);
      if ((opcode == 92))
      {
        (var_ = is.readUnsignedShort());
        if ((var_ == 65535))
        {
          (var_ = (-1));
        }
      }
      let length = is.readUnsignedByte();
      let configChangeDest = new Int32Array((length + 2));
      for (let index = 0; (index <= length); (index++))
      {
        (configChangeDest[index] = is.readUnsignedShort());
        if ((65535 == configChangeDest[index]))
        {
          (configChangeDest[index] = (-1));
        }
      }
      (configChangeDest[(length + 1)] = var_);
      def.setConfigChangeDest(configChangeDest);
    }
    else
    if ((opcode == 93))
    {
      def.setSoundFadeInCurve(is.readUnsignedByte());
      def.setSoundFadeInDuration(is.readUnsignedShort());
      def.setSoundFadeOutCurve(is.readUnsignedByte());
      def.setSoundFadeOutDuration(is.readUnsignedShort());
    }
    else
    if ((opcode == 94))
    {
      def.setUnknown1(true);
    }
    else
    if ((opcode == 95))
    {
      def.setSoundVisibility(is.readUnsignedByte());
    }
    else
    if ((opcode == 96))
    {
      def.setRaise(is.readUnsignedByte());
    }
    else
    if (((opcode == 97) || (opcode == 98)))
    {
      let varpID = is.readUnsignedShort();
      if ((varpID == 65535))
      {
        (varpID = (-1));
      }
      def.setVarbitID(varpID);
      let configId = is.readUnsignedShort();
      if ((configId == 65535))
      {
        (configId = (-1));
      }
      def.setVarpID(configId);
      let var_ = (-1);
      if ((opcode == 98))
      {
        (var_ = is.readSigned24BitInt());
      }
      let length = is.readUnsignedByte();
      let configChangeDest = new Int32Array((length + 2));
      for (let index = 0; (index <= length); (index++))
      {
        (configChangeDest[index] = is.readSigned24BitInt());
      }
      (configChangeDest[(length + 1)] = var_);
      def.setConfigChangeDest(configChangeDest);
    }
    else
    if ((opcode == 100))
    {
      this.entityOpsLoader.decodeSubOp(def.getOps(), is);
    }
    else
    if ((opcode == 101))
    {
      this.entityOpsLoader.decodeConditionalOp(def.getOps(), is);
    }
    else
    if ((opcode == 102))
    {
      this.entityOpsLoader.decodeConditionalSubOp(def.getOps(), is);
    }
    else
    if ((opcode == 249))
    {
      def.setParams(is.readParams());
    }
    else
    {
      ObjectLoader.log.warn("Unrecognized opcode {}", opcode);
    }
  }

  post(def) {
    if ((def.getWallOrDoor() == (-1)))
    {
      def.setWallOrDoor(0);
      if (((def.getObjectModels() != null) && ((def.getObjectTypes() == null) || (def.getObjectTypes()[0] == 10))))
      {
        def.setWallOrDoor(1);
      }
      if (def.getOps().ops.stream().anyMatch((op) => ((op != null) && (op.text != null))))
      {
        def.setWallOrDoor(1);
      }
    }
    if ((def.getSupportsItems() == (-1)))
    {
      def.setSupportsItems(((def.getInteractType() != 0) ? 1 : 0));
    }
  }

}

