import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { AreaDefinition } from './definitions/AreaDefinition.js';
import { AreaLoader } from './definitions/loaders/AreaLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class AreaManager {
  store;
  areas = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AreaManager.__clinitDone) return;
    AreaManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.AREA.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let loader = new AreaLoader();
      let area = loader.load(file.getContents(), file.getFileId());
      this.areas.put(area.id, area);
    }
  }

  getAreas() {
    return Collections.unmodifiableCollection(this.areas.values());
  }

  getArea(areaId) {
    return this.areas.get_(areaId);
  }

}

