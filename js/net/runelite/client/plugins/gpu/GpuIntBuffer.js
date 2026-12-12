import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class GpuIntBuffer {
  buffer;

  static __ctorParams = {
    1: [{ type: "IntBuffer" }],
  };

  constructor(ib) {
    (this.buffer = ib);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GpuIntBuffer.__clinitDone) return;
    GpuIntBuffer.__clinitDone = true;
  }

  put22224(x, y, z, w) {
    this.buffer.put((((y & 65535) << 16) | (x & 65535)));
    this.buffer.put((z & 65535));
    this.buffer.put(w);
  }

  put2222(x, y, z, w) {
    this.buffer.put((((y & 65535) << 16) | (x & 65535)));
    this.buffer.put((((w & 65535) << 16) | (z & 65535)));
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
    GpuIntBuffer.__clinit();
    return ByteBuffer.allocateDirect((size * Integer.BYTES)).order(ByteOrder.nativeOrder()).asIntBuffer();
  }

}

