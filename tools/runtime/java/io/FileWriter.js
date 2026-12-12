/** java.io.FileWriter — hand-written. */
import { FileOutputStream } from './FileOutputStream.js';
import { OutputStreamWriter } from './OutputStreamWriter.js';
export class FileWriter extends OutputStreamWriter {
  constructor(file, append) {
    super(new FileOutputStream(file, append));
    this.file = file;
  }
}
export default FileWriter;
