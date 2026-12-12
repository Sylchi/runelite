/** java.io.FilterWriter — hand-written. */
import { Writer } from './Writer.js';
export class FilterWriter extends Writer {
  constructor(out) { super(); this.out = out; }
  write(c) { this.out.write(c); }
  flush() { this.out.flush(); }
  close() { this.out.close(); }
}
export default FilterWriter;
