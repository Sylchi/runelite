import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { TextureDefinition } from './definitions/TextureDefinition.js';
import { TextureLoader } from './definitions/loaders/TextureLoader.js';
import { TextureProvider } from './definitions/providers/TextureProvider.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';

export class TextureManager {
  store;
  textures = new ArrayList();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TextureManager.__clinitDone) return;
    TextureManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.TEXTURES);
    let archive = index.getArchive(0);
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    let loader = new TextureLoader();
    for (const file of files.getFiles())
    {
      let texture = loader.load(file.getFileId(), file.getContents());
      this.textures.add(texture);
    }
  }

  getTextures() {
    return this.textures;
  }

  findTexture(id) {
    for (const td of this.textures)
    {
      if ((td.getId() == id))
      {
        return td;
      }
    }
    return null;
  }

  provide() {
    return this.textures.toArray(new Array(this.textures.size()));
  }

}

