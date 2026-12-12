import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { UnderlayDefinition } from './definitions/UnderlayDefinition.js';
import { UnderlayLoader } from './definitions/loaders/UnderlayLoader.js';
import { UnderlayProvider } from './definitions/providers/UnderlayProvider.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class UnderlayManager {
  store;
  underlays = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UnderlayManager.__clinitDone) return;
    UnderlayManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.UNDERLAY.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let loader = new UnderlayLoader();
      let underlay = loader.load(file.getFileId(), file.getContents());
      this.underlays.put(underlay.getId(), underlay);
    }
  }

  getUnderlays() {
    return Collections.unmodifiableCollection(this.underlays.values());
  }

  provide(underlayId) {
    return this.underlays.get_(underlayId);
  }

}

