import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IndexEntry } from './IndexEntry.js';
import { IndexFile } from './IndexFile.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { StoreLocation } from '../../StoreLocation.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';

export class IndexFileTest {
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (IndexFileTest.__clinitDone) return;
    IndexFileTest.__clinitDone = true;
  }

  test() {
    let file = this.folder.newFile();
    let index = new IndexFile(5, file);
    let entry = new IndexEntry(index, 7, 8, 9);
    index.write(entry);
    let entry2 = index.read(7);
    Assert.assertEquals(entry, entry2);
  }

}

