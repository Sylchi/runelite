import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TextureDefinition } from '../TextureDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class TextureLoader {
  rev233 = true;

  isRev233() {
    return this.rev233;
  }

  setRev233(v) {
    this.rev233 = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TextureLoader.__clinitDone) return;
    TextureLoader.__clinitDone = true;
  }

  load(id, b) {
    let is = new InputStream(b);
    let def = new TextureDefinition();
    def.setId(id);
    if (this.rev233)
    {
      def.setFileIds([is.readUnsignedShort()]);
      (def.missingColor = is.readUnsignedShort());
      (def.field1778 = (is.readUnsignedByte() == 1));
      (def.animationDirection = is.readUnsignedByte());
      (def.animationSpeed = is.readUnsignedByte());
    }
    else
    {
      (def.missingColor = is.readUnsignedShort());
      (def.field1778 = (is.readByte() != 0));
      let count = is.readUnsignedByte();
      let files = new Int32Array(count);
      for (let i = 0; (i < count); (i++))
      (files[i] = is.readUnsignedShort());
      def.setFileIds(files);
      if ((count > 1))
      {
        (def.field1780 = new Int32Array((count - 1)));
        for (let var3 = 0; (var3 < (count - 1)); (var3++))
        {
          (def.field1780[var3] = is.readUnsignedByte());
        }
      }
      if ((count > 1))
      {
        (def.field1781 = new Int32Array((count - 1)));
        for (let var3 = 0; (var3 < (count - 1)); (var3++))
        {
          (def.field1781[var3] = is.readUnsignedByte());
        }
      }
      (def.field1786 = new Int32Array(count));
      for (let var3 = 0; (var3 < count); (var3++))
      {
        (def.field1786[var3] = is.readInt());
      }
      (def.animationDirection = is.readUnsignedByte());
      (def.animationSpeed = is.readUnsignedByte());
    }
    return def;
  }

}

