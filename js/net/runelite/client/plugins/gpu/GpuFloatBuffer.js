import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { Float } from '../../../../../../tools/runtime/java/lang/Float.js';

export class GpuFloatBuffer {
  buffer;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(size) {
    (this.buffer = GpuFloatBuffer.allocateDirect(size));
  }

  static __clinitDone = false;
  static __clinit() {
    if (GpuFloatBuffer.__clinitDone) return;
    GpuFloatBuffer.__clinitDone = true;
  }

  put(f) {
    this.buffer.put(f);
    return this;
  }

  flip() {
    this.buffer.flip();
  }

  clear() {
    this.buffer.clear();
  }

  getBuffer() {
    return this.buffer;
  }

  static allocateDirect(size) {
    GpuFloatBuffer.__clinit();
    return ByteBuffer.allocateDirect((size * Float.BYTES)).order(ByteOrder.nativeOrder()).asFloatBuffer();
  }

}

