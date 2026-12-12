import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { StructDefinition } from './definitions/StructDefinition.js';
import { StructLoader } from './definitions/loaders/StructLoader.js';
import { StructProvider } from './definitions/providers/StructProvider.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class StructManager {
  store;
  structs = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StructManager.__clinitDone) return;
    StructManager.__clinitDone = true;
  }

  load() {
    let loader = new StructLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.STRUCT.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let def = loader.load(f.getFileId(), f.getContents());
      this.structs.put(f.getFileId(), def);
    }
  }

  getStructs() {
    return Collections.unmodifiableMap(this.structs);
  }

  getStruct(structId) {
    return this.structs.get_(structId);
  }

  provide(structId) {
    return this.getStruct(structId);
  }

}

