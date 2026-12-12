import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { InventoryDefinition } from './definitions/InventoryDefinition.js';
import { InventoryLoader } from './definitions/loaders/InventoryLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class InventoryManager {
  store;
  inventories = new ArrayList();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryManager.__clinitDone) return;
    InventoryManager.__clinitDone = true;
  }

  load() {
    let loader = new InventoryLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.INV.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let inv = loader.load(file.getFileId(), file.getContents());
      this.inventories.add(inv);
    }
  }

  getInventories() {
    return Collections.unmodifiableList(this.inventories);
  }

  findInventory(id) {
    for (const def of this.inventories)
    {
      if ((def.id == id))
      {
        return def;
      }
    }
    return null;
  }

}

