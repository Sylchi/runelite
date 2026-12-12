import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityOpsLoader } from './EntityOpsLoader.js';
import { NpcDefinition } from '../NpcDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class NpcLoader {
  static __f_REV_210_NPC_ARCHIVE_REV_done = false;
  static get REV_210_NPC_ARCHIVE_REV() {
    if (!NpcLoader.__f_REV_210_NPC_ARCHIVE_REV_done) { NpcLoader.__f_REV_210_NPC_ARCHIVE_REV_done = true; NpcLoader.__f_REV_210_NPC_ARCHIVE_REV = 1493; }
    return NpcLoader.__f_REV_210_NPC_ARCHIVE_REV;
  }
  static set REV_210_NPC_ARCHIVE_REV(v) { NpcLoader.__f_REV_210_NPC_ARCHIVE_REV = v; NpcLoader.__f_REV_210_NPC_ARCHIVE_REV_done = true; }
  defaultHeadIconArchive = (-1);
  rev210HeadIcons = true;
  rev233 = true;
  entityOpsLoader = new EntityOpsLoader();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  getDefaultHeadIconArchive() {
    return this.defaultHeadIconArchive;
  }

  setDefaultHeadIconArchive(v) {
    this.defaultHeadIconArchive = v;
  }

  isRev210HeadIcons() {
    return this.rev210HeadIcons;
  }

  setRev210HeadIcons(v) {
    this.rev210HeadIcons = v;
  }

  isRev233() {
    return this.rev233;
  }

  setRev233(v) {
    this.rev233 = v;
  }

  getEntityOpsLoader() {
    return this.entityOpsLoader;
  }

  setEntityOpsLoader(v) {
    this.entityOpsLoader = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcLoader.__clinitDone) return;
    NpcLoader.__clinitDone = true;
  }

  configureForRevision(rev) {
    (this.rev210HeadIcons = (rev >= NpcLoader.REV_210_NPC_ARCHIVE_REV));
    return this;
  }

  load(id, b) {
    let def = new NpcDefinition(id);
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

  post(def) {
    if ((def.footprintSize == (-1)))
    {
      (def.footprintSize = (((0.4 * (def.size * 128))) | 0));
    }
  }

  decodeValues(opcode, def, stream) {
    let length;
    let index;
    if ((opcode == 1))
    {
      (length = stream.readUnsignedByte());
      (def.models = new Int32Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.models[index] = stream.readUnsignedShort());
      }
    }
    else
    if ((opcode == 2))
    {
      (def.name = stream.readString());
    }
    else
    if ((opcode == 12))
    {
      (def.size = stream.readUnsignedByte());
    }
    else
    if ((opcode == 13))
    {
      (def.standingAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 14))
    {
      (def.walkingAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 15))
    {
      (def.idleRotateLeftAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 16))
    {
      (def.idleRotateRightAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 17))
    {
      (def.walkingAnimation = stream.readUnsignedShort());
      (def.rotate180Animation = stream.readUnsignedShort());
      (def.rotateLeftAnimation = stream.readUnsignedShort());
      (def.rotateRightAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 18))
    {
      (def.category = stream.readUnsignedShort());
    }
    else
    if (((opcode >= 30) && (opcode < 35)))
    {
      this.entityOpsLoader.decodeOp(def.ops, stream, (opcode - 30));
    }
    else
    if ((opcode == 40))
    {
      (length = stream.readUnsignedByte());
      (def.recolorToFind = new Int16Array(length));
      (def.recolorToReplace = new Int16Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.recolorToFind[index] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.recolorToReplace[index] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 41))
    {
      (length = stream.readUnsignedByte());
      (def.retextureToFind = new Int16Array(length));
      (def.retextureToReplace = new Int16Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.retextureToFind[index] = (((stream.readUnsignedShort()) << 16) >> 16));
        (def.retextureToReplace[index] = (((stream.readUnsignedShort()) << 16) >> 16));
      }
    }
    else
    if ((opcode == 42))
    {
      (def.fullRecolor = (((stream.readUnsignedShort()) << 16) >> 16));
    }
    else
    if ((opcode == 60))
    {
      (length = stream.readUnsignedByte());
      (def.chatheadModels = new Int32Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.chatheadModels[index] = stream.readUnsignedShort());
      }
    }
    else
    if ((opcode == 61))
    {
      (length = stream.readUnsignedByte());
      (def.models = new Int32Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.models[index] = stream.readInt());
      }
    }
    else
    if ((opcode == 62))
    {
      (length = stream.readUnsignedByte());
      (def.chatheadModels = new Int32Array(length));
      for ((index = 0); (index < length); (index++))
      {
        (def.chatheadModels[index] = stream.readInt());
      }
    }
    else
    if ((opcode == 74))
    {
      (def.stats[0] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 75))
    {
      (def.stats[1] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 76))
    {
      (def.stats[2] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 77))
    {
      (def.stats[3] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 78))
    {
      (def.stats[4] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 79))
    {
      (def.stats[5] = stream.readUnsignedShort());
    }
    else
    if ((opcode == 93))
    {
      (def.isMinimapVisible = false);
    }
    else
    if ((opcode == 95))
    {
      (def.combatLevel = stream.readUnsignedShort());
    }
    else
    if ((opcode == 97))
    {
      (def.widthScale = stream.readUnsignedShort());
    }
    else
    if ((opcode == 98))
    {
      (def.heightScale = stream.readUnsignedShort());
    }
    else
    if ((opcode == 99))
    {
      (def.renderPriority = 1);
    }
    else
    if ((opcode == 100))
    {
      (def.ambient = stream.readByte());
    }
    else
    if ((opcode == 101))
    {
      (def.contrast = stream.readByte());
    }
    else
    if ((opcode == 102))
    {
      if ((!this.rev210HeadIcons))
      {
        (def.headIconArchiveIds = [this.defaultHeadIconArchive]);
        (def.headIconSpriteIndex = [(((stream.readUnsignedShort()) << 16) >> 16)]);
      }
      else
      {
        let bitfield = stream.readUnsignedByte();
        let len = 0;
        for (let var5 = bitfield; (var5 != 0); (var5 >>= 1))
        {
          (len++);
        }
        (def.headIconArchiveIds = new Int32Array(len));
        (def.headIconSpriteIndex = new Int16Array(len));
        for (let i = 0; (i < len); (i++))
        {
          if (((bitfield & (1 << i)) == 0))
          {
            (def.headIconArchiveIds[i] = (-1));
            (def.headIconSpriteIndex[i] = (-1));
          }
          else
          {
            (def.headIconArchiveIds[i] = stream.readBigSmart2());
            (def.headIconSpriteIndex[i] = (((stream.readUnsignedShortSmartMinusOne()) << 16) >> 16));
          }
        }
      }
    }
    else
    if ((opcode == 103))
    {
      (def.rotationSpeed = stream.readUnsignedShort());
    }
    else
    if ((opcode == 106))
    {
      (def.varbitId = stream.readUnsignedShort());
      if ((def.varbitId == 65535))
      {
        (def.varbitId = (-1));
      }
      (def.varpIndex = stream.readUnsignedShort());
      if ((def.varpIndex == 65535))
      {
        (def.varpIndex = (-1));
      }
      (length = stream.readUnsignedByte());
      (def.configs = new Int32Array((length + 2)));
      for ((index = 0); (index <= length); (index++))
      {
        (def.configs[index] = stream.readUnsignedShort());
        if ((def.configs[index] == 65535))
        {
          (def.configs[index] = (-1));
        }
      }
      (def.configs[(length + 1)] = (-1));
    }
    else
    if ((opcode == 107))
    {
      (def.isInteractable = false);
    }
    else
    if ((opcode == 109))
    {
      (def.rotationFlag = false);
    }
    else
    if (((opcode == 111) && (!this.rev233)))
    {
      (def.isFollower = true);
      (def.lowPriorityFollowerOps = true);
    }
    else
    if (((opcode == 111) && this.rev233))
    {
      (def.renderPriority = 2);
    }
    else
    if ((opcode == 114))
    {
      (def.runAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 115))
    {
      (def.runAnimation = stream.readUnsignedShort());
      (def.runRotate180Animation = stream.readUnsignedShort());
      (def.runRotateLeftAnimation = stream.readUnsignedShort());
      (def.runRotateRightAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 116))
    {
      (def.crawlAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 117))
    {
      (def.crawlAnimation = stream.readUnsignedShort());
      (def.crawlRotate180Animation = stream.readUnsignedShort());
      (def.crawlRotateLeftAnimation = stream.readUnsignedShort());
      (def.crawlRotateRightAnimation = stream.readUnsignedShort());
    }
    else
    if ((opcode == 118))
    {
      (def.varbitId = stream.readUnsignedShort());
      if ((def.varbitId == 65535))
      {
        (def.varbitId = (-1));
      }
      (def.varpIndex = stream.readUnsignedShort());
      if ((def.varpIndex == 65535))
      {
        (def.varpIndex = (-1));
      }
      let var_ = stream.readUnsignedShort();
      if ((var_ == 65535))
      {
        (var_ = (-1));
      }
      (length = stream.readUnsignedByte());
      (def.configs = new Int32Array((length + 2)));
      for ((index = 0); (index <= length); (index++))
      {
        (def.configs[index] = stream.readUnsignedShort());
        if ((def.configs[index] == 65535))
        {
          (def.configs[index] = (-1));
        }
      }
      (def.configs[(length + 1)] = var_);
    }
    else
    if ((opcode == 122))
    {
      (def.isFollower = true);
    }
    else
    if ((opcode == 123))
    {
      (def.lowPriorityFollowerOps = true);
    }
    else
    if ((opcode == 124))
    {
      (def.height = stream.readUnsignedShort());
    }
    else
    if ((opcode == 126))
    {
      (def.footprintSize = stream.readUnsignedShort());
    }
    else
    if ((opcode == 129))
    {
      (def.unknown1 = true);
    }
    else
    if ((opcode == 130))
    {
      (def.idleAnimRestart = true);
    }
    else
    if ((opcode == 145))
    {
      (def.canHideForOverlap = true);
    }
    else
    if ((opcode == 146))
    {
      (def.overlapTintHSL = stream.readUnsignedShort());
    }
    else
    if ((opcode == 147))
    {
      (def.zbuf = false);
    }
    else
    if ((opcode == 249))
    {
      (def.params = stream.readParams());
    }
    else
    if ((opcode == 251))
    {
      this.entityOpsLoader.decodeSubOp(def.ops, stream);
    }
    else
    if ((opcode == 252))
    {
      this.entityOpsLoader.decodeConditionalOp(def.ops, stream);
    }
    else
    if ((opcode == 253))
    {
      this.entityOpsLoader.decodeConditionalSubOp(def.ops, stream);
    }
    else
    {
      NpcLoader.log.warn("Unrecognized opcode {}", opcode);
    }
  }

}

