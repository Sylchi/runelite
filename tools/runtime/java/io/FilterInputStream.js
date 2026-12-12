/** java.io.FilterInputStream — decorator base. */
import { InputStream } from './InputStream.js';

export class FilterInputStream extends InputStream {
  constructor(in_) {
    super();
    this.in = in_;
  }
  read() { return this.in.read(); }
  readBytes(off, len) { return this.in.readBytes ? this.in.readBytes(off, len) : this.in.readAll().slice(off, off + len); }
  readAt(off, b, roff, len) { return this.in.readAt(off, b, roff, len); }
  skip(n) { return this.in.skip ? this.in.skip(n) : 0; }
  available() { return this.in.available ? this.in.available() : 0; }
  close() { return this.in.close ? this.in.close() : undefined; }
}
export default FilterInputStream;
