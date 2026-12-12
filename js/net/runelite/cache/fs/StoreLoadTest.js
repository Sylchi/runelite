import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Store } from './Store.js';
import { Files } from '../../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { StoreLocation } from '../StoreLocation.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';

export class StoreLoadTest {
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (StoreLoadTest.__clinitDone) return;
    StoreLoadTest.__clinitDone = true;
  }

  testLoad() {
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
      }
      finally
      {
        store.close();
      }
    }
  }

  testSave() {
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let testStoreFile = this.folder.newFolder();
        for (const f of StoreLocation.LOCATION.listFiles())
        {
          Files.copy(f, new File(testStoreFile, f.getName()));
        }
        {
          const testStore = new Store(testStoreFile);
          try {
            testStore.load();
            Assert.assertTrue(__eq(store, testStore));
            testStore.save();
          }
          finally
          {
            testStore.close();
          }
        }
        {
          const testStore = new Store(testStoreFile);
          try {
            testStore.load();
            Assert.assertTrue(__eq(store, testStore));
          }
          finally
          {
            testStore.close();
          }
        }
      }
      finally
      {
        store.close();
      }
    }
  }

}

