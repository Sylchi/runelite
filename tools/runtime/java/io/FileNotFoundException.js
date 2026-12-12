/** java.io.FileNotFoundException — hand-written. */
import { IOException } from './IOException.js';
export class FileNotFoundException extends IOException {
  constructor(message) { super(message); this.name = 'FileNotFoundException'; }
}
export default FileNotFoundException;
