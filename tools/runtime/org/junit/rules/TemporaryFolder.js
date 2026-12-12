/** org.junit.rules.TemporaryFolder — hand-written JUnit 4 rule.
 *  Creates a temporary directory on first use, removes it on close().
 *  Backed by the Mongo VFS. */
import { mkdtemp, remove, write, mkdirs } from '../../../java/io/vfs.js';
import { join } from 'node:path';
import { File } from '../../../java/io/File.js';

export class TemporaryFolder {
  constructor() { this.__root = null; }
  __ensure() {
    if (!this.__root) this.__root = mkdtemp('junit');
    return this.__root;
  }
  getRoot() { return new File(this.__ensure()); }
  newFolder() { return this.newFolder('folder'); }
  newFolder(name) {
    const p = join(this.__ensure(), name || ('folder' + Date.now()));
    mkdirs(p);
    return new File(p);
  }
  newFile() { return this.newFile('file' + Date.now()); }
  newFile(name) {
    const p = join(this.__ensure(), name);
    write(p, '');
    return new File(p);
  }
  close() { if (this.__root) { remove(this.__root, { recursive: true }); this.__root = null; } }
}
export default TemporaryFolder;