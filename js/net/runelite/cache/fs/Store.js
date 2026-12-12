import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Index } from './Index.js';
import { Closeable } from '../../../../../tools/runtime/java/io/Closeable.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { IndexType } from '../IndexType.js';
import { DiskStorage } from './jagex/DiskStorage.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Storage } from './Storage.js';

export class Store {
  storage;
  indexes = new ArrayList();

  static __ctorParams = {
    1: [{ type: "File", ctor: () => File }],
    1: [{ type: "Storage", ctor: () => Storage }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof File) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Storage) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(folder) {
    (this.storage = new DiskStorage(folder));
    this.storage.init(this);
  }

  __ctor1(storage) {
    (this.storage = storage);
    storage.init(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Store.__clinitDone) return;
    Store.__clinitDone = true;
  }

  getStorage() {
    return this.storage;
  }

  close() {
    this.storage.close();
  }

  addIndex(id) {
    for (const i of this.indexes)
    {
      if ((i.getId() == id))
      {
        throw new IllegalArgumentException((("index " + id) + " already exists"));
      }
    }
    let index = new Index(id);
    this.indexes.add(index);
    return index;
  }

  removeIndex(index) {
    this.indexes.contains(index);
    this.indexes.remove(index);
  }

  load() {
    this.storage.load(this);
  }

  save() {
    this.storage.save(this);
  }

  getIndexes() {
    return this.indexes;
  }

  getIndex(type) {
    return this.findIndex(type.getNumber());
  }

  findIndex(id) {
    for (const i of this.indexes)
    {
      if ((i.getId() == id))
      {
        return i;
      }
    }
    return null;
  }

}

