import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class Crc32 {
  crc32 = new CRC32();

  static __clinitDone = false;
  static __clinit() {
    if (Crc32.__clinitDone) return;
    Crc32.__clinitDone = true;
  }

  update(data, offset, length) {
    this.crc32.update(data, offset, length);
  }

  getHash() {
    return ((this.crc32.getValue()) | 0);
  }

}

