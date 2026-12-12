import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { OverlayDefinition } from './definitions/OverlayDefinition.js';
import { OverlayLoader } from './definitions/loaders/OverlayLoader.js';
import { OverlayProvider } from './definitions/providers/OverlayProvider.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class OverlayManager {
  store;
  overlays = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayManager.__clinitDone) return;
    OverlayManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.OVERLAY.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let loader = new OverlayLoader();
      let overlay = loader.load(file.getFileId(), file.getContents());
      this.overlays.put(overlay.getId(), overlay);
    }
  }

  getOverlays() {
    return Collections.unmodifiableCollection(this.overlays.values());
  }

  provide(overlayId) {
    return this.overlays.get_(overlayId);
  }

}

