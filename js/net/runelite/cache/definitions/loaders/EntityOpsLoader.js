import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityOpsDefinition } from '../../EntityOpsDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class EntityOpsLoader {
  static __clinitDone = false;
  static __clinit() {
    if (EntityOpsLoader.__clinitDone) return;
    EntityOpsLoader.__clinitDone = true;
  }

  decodeOp(ops, is, index) {
    let text = is.readString();
    if ((!__eqIgnoreCase(text, "Hidden")))
    {
      ops.setOp(index, text);
    }
  }

  decodeSubOp(ops, is) {
    let index = is.readUnsignedByte();
    let subID = is.readUnsignedByte();
    let text = is.readString();
    ops.setSubOp(index, subID, text);
  }

  decodeConditionalOp(ops, is) {
    let index = is.readUnsignedByte();
    let varp = is.readUnsignedShort();
    let varb = is.readUnsignedShort();
    let min = is.readInt();
    let max = is.readInt();
    let text = is.readString();
    ops.setConditionalOp(index, text, varp, varb, min, max);
  }

  decodeConditionalSubOp(ops, is) {
    let index = is.readUnsignedByte();
    let subID = is.readUnsignedShort();
    let varp = is.readUnsignedShort();
    let varb = is.readUnsignedShort();
    let min = is.readInt();
    let max = is.readInt();
    let text = is.readString();
    ops.setConditionalSubOp(index, subID, text, varp, varb, min, max);
  }

}

