import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { FontDefinition } from './definitions/FontDefinition.js';
import { FontLoader } from './definitions/loaders/FontLoader.js';
import { Archive } from './fs/Archive.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { Djb2 } from './util/Djb2.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class FontManager {
  store;
  fonts = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontManager.__clinitDone) return;
    FontManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.FONTS);
    let fontLoader = new FontLoader();
    for (const archive of index.getArchives())
    {
      let data = storage.loadArchive(archive);
      let file = archive.getFiles(data).findFile(0);
      let fontDefinition = fontLoader.load(file.getContents());
      this.fonts.put(archive.getNameHash(), fontDefinition);
    }
  }

  getFont(nameHash) {
    return this.fonts.get_(nameHash);
  }

  findFontByName(name) {
    let nameHash = Djb2.hash(name);
    return this.getFont(nameHash);
  }

}

