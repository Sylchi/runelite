import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { DBRowDefinition } from './definitions/DBRowDefinition.js';
import { DBRowLoader } from './definitions/loaders/DBRowLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class DBRowManager {
  store;
  rows = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBRowManager.__clinitDone) return;
    DBRowManager.__clinitDone = true;
  }

  load() {
    let loader = new DBRowLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.DBROW.getId());
    if ((archive == null))
    {
      return;
    }
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let row = loader.load(f.getFileId(), f.getContents());
      this.rows.put(f.getFileId(), row);
    }
  }

  getRows() {
    return Collections.unmodifiableCollection(this.rows.values());
  }

  get_(rowId) {
    return this.rows.get_(rowId);
  }

}

