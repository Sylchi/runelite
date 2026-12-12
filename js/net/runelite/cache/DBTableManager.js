import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { DBTableDefinition } from './definitions/DBTableDefinition.js';
import { DBTableLoader } from './definitions/loaders/DBTableLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class DBTableManager {
  store;
  tables = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBTableManager.__clinitDone) return;
    DBTableManager.__clinitDone = true;
  }

  load() {
    let loader = new DBTableLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.DBTABLE.getId());
    if ((archive == null))
    {
      return;
    }
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let table = loader.load(f.getFileId(), f.getContents());
      this.tables.put(f.getFileId(), table);
    }
  }

  getTables() {
    return Collections.unmodifiableCollection(this.tables.values());
  }

  get_(tableId) {
    return this.tables.get_(tableId);
  }

}

