/** java.io.BufferedInputStream — pass-through buffering subset. */
import { FilterInputStream } from './FilterInputStream.js';

export class BufferedInputStream extends FilterInputStream {
  constructor(in_, size = 8192) {
    super(in_);
    this.size = size;
  }
  mark(readlimit) {}
  reset() {}
  markSupported() { return true; }
}
export default BufferedInputStream;
