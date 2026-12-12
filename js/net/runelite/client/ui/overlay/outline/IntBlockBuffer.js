import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class IntBlockBuffer {
  static __f_BLOCK_BITS_done = false;
  static get BLOCK_BITS() {
    if (!IntBlockBuffer.__f_BLOCK_BITS_done) { IntBlockBuffer.__f_BLOCK_BITS_done = true; IntBlockBuffer.__f_BLOCK_BITS = 10; }
    return IntBlockBuffer.__f_BLOCK_BITS;
  }
  static set BLOCK_BITS(v) { IntBlockBuffer.__f_BLOCK_BITS = v; IntBlockBuffer.__f_BLOCK_BITS_done = true; }
  static __f_BLOCK_SIZE_done = false;
  static get BLOCK_SIZE() {
    if (!IntBlockBuffer.__f_BLOCK_SIZE_done) { IntBlockBuffer.__f_BLOCK_SIZE_done = true; IntBlockBuffer.__f_BLOCK_SIZE = (1 << IntBlockBuffer.BLOCK_BITS); }
    return IntBlockBuffer.__f_BLOCK_SIZE;
  }
  static set BLOCK_SIZE(v) { IntBlockBuffer.__f_BLOCK_SIZE = v; IntBlockBuffer.__f_BLOCK_SIZE_done = true; }
  memory = new Int32Array(0);
  unusedBlockIndices = new Int32Array(0);
  unusedBlockIndicesLength = 0;

  static __clinitDone = false;
  static __clinit() {
    if (IntBlockBuffer.__clinitDone) return;
    IntBlockBuffer.__clinitDone = true;
  }

  increaseBlockCount() {
    let currBlockCount = (this.memory.length >> IntBlockBuffer.BLOCK_BITS);
    let newBlockCount = Math.max(1, (currBlockCount * 2));
    (this.memory = Arrays.copyOf(this.memory, (newBlockCount * IntBlockBuffer.BLOCK_SIZE)));
    (this.unusedBlockIndices = Arrays.copyOf(this.unusedBlockIndices, newBlockCount));
    for (let i = currBlockCount; (i < newBlockCount); (i++))
    {
      (this.unusedBlockIndices[(this.unusedBlockIndicesLength++)] = i);
    }
  }

  getMemory() {
    return this.memory;
  }

  useNewBlock() {
    if ((this.unusedBlockIndicesLength == 0))
    {
      this.increaseBlockCount();
    }
    return this.unusedBlockIndices[(this.unusedBlockIndicesLength--)];
  }

  freeBlock(index) {
    (this.unusedBlockIndices[(this.unusedBlockIndicesLength++)] = index);
  }

}

