import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { DBTableIndex } from './definitions/DBTableIndex.js';
import { DBTableIndexLoader } from './definitions/loaders/DBTableIndexLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class DBTableIndexManager {
  store;
  indexes = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBTableIndexManager.__clinitDone) return;
    DBTableIndexManager.__clinitDone = true;
  }

  load() {
    let loader = new DBTableIndexLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.DBTABLEINDEX);
    if ((index == null))
    {
      return;
    }
    for (const archive of index.getArchives())
    {
      let archiveData = storage.loadArchive(archive);
      let files = archive.getFiles(archiveData);
      for (const f of files.getFiles())
      {
        let row = loader.load(archive.getArchiveId(), (f.getFileId() - 1), f.getContents());
        this.indexes.put(((archive.getArchiveId() << 16) | f.getFileId()), row);
      }
    }
  }

  getIndexes() {
    return Collections.unmodifiableCollection(this.indexes.values());
  }

  getMaster(tableId) {
    return this.indexes.get_((tableId << 16));
  }

  get_(tableId, columnId) {
    return this.indexes.get_(((tableId << 16) | (columnId + 1)));
  }

}

