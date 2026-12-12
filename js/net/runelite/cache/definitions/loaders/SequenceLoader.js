import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SequenceDefinition } from '../SequenceDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class SequenceLoader {
  static __f_REV_220_SEQ_ARCHIVE_REV_done = false;
  static get REV_220_SEQ_ARCHIVE_REV() {
    if (!SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV_done) { SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV_done = true; SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV = 1141; }
    return SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV;
  }
  static set REV_220_SEQ_ARCHIVE_REV(v) { SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV = v; SequenceLoader.__f_REV_220_SEQ_ARCHIVE_REV_done = true; }
  static __f_REV_226_SEQ_ARCHIVE_REV_done = false;
  static get REV_226_SEQ_ARCHIVE_REV() {
    if (!SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV_done) { SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV_done = true; SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV = 1268; }
    return SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV;
  }
  static set REV_226_SEQ_ARCHIVE_REV(v) { SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV = v; SequenceLoader.__f_REV_226_SEQ_ARCHIVE_REV_done = true; }
  rev220FrameSounds = true;
  rev226 = true;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  isRev220FrameSounds() {
    return this.rev220FrameSounds;
  }

  setRev220FrameSounds(v) {
    this.rev220FrameSounds = v;
  }

  isRev226() {
    return this.rev226;
  }

  setRev226(v) {
    this.rev226 = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SequenceLoader.__clinitDone) return;
    SequenceLoader.__clinitDone = true;
  }

  configureForRevision(rev) {
    (this.rev220FrameSounds = (rev > SequenceLoader.REV_220_SEQ_ARCHIVE_REV));
    (this.rev226 = (rev > SequenceLoader.REV_226_SEQ_ARCHIVE_REV));
    return this;
  }

  load(id, b) {
    let def = new SequenceDefinition(id);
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
    return def;
  }

  decodeValues(opcode, def, stream) {
    let var3;
    let var4;
    if ((opcode == 1))
    {
      (var3 = stream.readUnsignedShort());
      (def.frameLengths = new Int32Array(var3));
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.frameLengths[var4] = stream.readUnsignedShort());
      }
      (def.frameIDs = new Int32Array(var3));
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.frameIDs[var4] = stream.readUnsignedShort());
      }
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.frameIDs[var4] += (stream.readUnsignedShort() << 16));
      }
    }
    else
    if ((opcode == 2))
    {
      (def.frameStep = stream.readUnsignedShort());
    }
    else
    if ((opcode == 3))
    {
      (var3 = stream.readUnsignedByte());
      (def.interleaveLeave = new Int32Array((1 + var3)));
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.interleaveLeave[var4] = stream.readUnsignedByte());
      }
      (def.interleaveLeave[var3] = 9999999);
    }
    else
    if ((opcode == 4))
    {
      (def.stretches = true);
    }
    else
    if ((opcode == 5))
    {
      (def.forcedPriority = stream.readUnsignedByte());
    }
    else
    if ((opcode == 6))
    {
      (def.leftHandItem = stream.readUnsignedShort());
    }
    else
    if ((opcode == 7))
    {
      (def.rightHandItem = stream.readUnsignedShort());
    }
    else
    if ((opcode == 8))
    {
      (def.maxLoops = stream.readUnsignedByte());
    }
    else
    if ((opcode == 9))
    {
      (def.precedenceAnimating = stream.readUnsignedByte());
    }
    else
    if ((opcode == 10))
    {
      (def.priority = stream.readUnsignedByte());
    }
    else
    if ((opcode == 11))
    {
      (def.replyMode = stream.readUnsignedByte());
    }
    else
    if ((opcode == 12))
    {
      (var3 = stream.readUnsignedByte());
      (def.chatFrameIds = new Int32Array(var3));
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.chatFrameIds[var4] = stream.readUnsignedShort());
      }
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.chatFrameIds[var4] += (stream.readUnsignedShort() << 16));
      }
    }
    else
    if (((opcode == 13) && (!this.rev226)))
    {
      (var3 = stream.readUnsignedByte());
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        def.frameSounds.put(var4, this.readFrameSound(stream));
      }
    }
    else
    if ((opcode == (this.rev226 ? 13 : 14)))
    {
      (def.animMayaID = stream.readInt());
    }
    else
    if ((opcode == (this.rev226 ? 14 : 15)))
    {
      (var3 = stream.readUnsignedShort());
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        let frame = stream.readUnsignedShort();
        def.frameSounds.put(frame, this.readFrameSound(stream));
      }
    }
    else
    if ((opcode == (this.rev226 ? 15 : 16)))
    {
      (def.animMayaStart = stream.readUnsignedShort());
      (def.animMayaEnd = stream.readUnsignedShort());
    }
    else
    if ((opcode == 16))
    {
      (def.verticalOffset = stream.readByte());
    }
    else
    if ((opcode == 17))
    {
      (def.animMayaMasks = new Array(256));
      (var3 = stream.readUnsignedByte());
      for ((var4 = 0); (var4 < var3); (var4++))
      {
        (def.animMayaMasks[stream.readUnsignedByte()] = true);
      }
    }
    else
    if ((opcode == 18))
    {
      (def.debugName = stream.readString());
    }
    else
    if ((opcode == 19))
    {
      (def.soundsCrossWorldView = true);
    }
    else
    {
      SequenceLoader.log.warn("Unrecognized opcode {}", opcode);
    }
  }

  readFrameSound(stream) {
    let id;
    let loops;
    let location;
    let retain;
    let weight = (-1);
    if ((!this.rev220FrameSounds))
    {
      let bits = stream.readUnsigned24BitInt();
      (location = (bits & 15));
      (id = (bits >> 8));
      (loops = ((bits >> 4) & 7));
      (retain = 0);
    }
    else
    {
      (id = stream.readUnsignedShort());
      if (this.rev226)
      {
        (weight = stream.readUnsignedByte());
      }
      (loops = stream.readUnsignedByte());
      (location = stream.readUnsignedByte());
      (retain = stream.readUnsignedByte());
    }
    if (((((id >= 1) && (loops >= 1)) && (location >= 0)) && (retain >= 0)))
    {
      return new SequenceDefinition.Sound(id, loops, location, retain, weight);
    }
    else
    {
      return null;
    }
  }

}

