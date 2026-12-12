import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Store } from './Store.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { StoreLocation } from '../StoreLocation.js';
import { FileData } from '../index/FileData.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Archive } from './Archive.js';
import { Index } from './Index.js';

export class StoreTest {
  static __f_NUMBER_OF_FILES_done = false;
  static get NUMBER_OF_FILES() {
    if (!StoreTest.__f_NUMBER_OF_FILES_done) { StoreTest.__f_NUMBER_OF_FILES_done = true; StoreTest.__f_NUMBER_OF_FILES = 1024; }
    return StoreTest.__f_NUMBER_OF_FILES;
  }
  static set NUMBER_OF_FILES(v) { StoreTest.__f_NUMBER_OF_FILES = v; StoreTest.__f_NUMBER_OF_FILES_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (StoreTest.__clinitDone) return;
    StoreTest.__clinitDone = true;
  }

  testOneFile() {
    {
      const store = new Store(this.folder.getRoot());
      try {
        let index = store.addIndex(0);
        let archive = index.addArchive(0);
        archive.setFileData(new Array(1));
        let fileData = (archive.getFileData()[0] = new FileData());
        fileData.setId(42);
        fileData.setNameHash(7);
        store.save();
        {
          const store2 = new Store(this.folder.getRoot());
          try {
            store2.load();
            Assert.assertEquals(store, store2);
          }
          finally
          {
            store2.close();
          }
        }
      }
      finally
      {
        store.close();
      }
    }
  }

  testManyFiles() {
    let random = new Random(42);
    let root = this.folder.newFolder();
    {
      const store = new Store(root);
      try {
        let index = store.addIndex(0);
        let archive = index.addArchive(0);
        archive.setNameHash(random.nextInt());
        archive.setFileData(new Array(StoreTest.NUMBER_OF_FILES));
        for (let i = 0; (i < StoreTest.NUMBER_OF_FILES); (i++))
        {
          let fileData = archive.getFileData();
          let file = (fileData[i] = new FileData());
          file.setId(i);
          file.setNameHash(random.nextInt());
        }
        store.save();
        {
          const store2 = new Store(root);
          try {
            store2.load();
            Assert.assertEquals(store, store2);
          }
          finally
          {
            store2.close();
          }
        }
      }
      finally
      {
        store.close();
      }
    }
  }

  testMultipleArchives() {
    let random = new Random(43);
    let root = this.folder.newFolder();
    {
      const store = new Store(root);
      try {
        let index = store.addIndex(0);
        let index2 = store.addIndex(1);
        let archive = index.addArchive(0);
        archive.setNameHash(random.nextInt(Integer.MAX_VALUE));
        archive.setFileData(new Array(StoreTest.NUMBER_OF_FILES));
        let archive2 = index.addArchive(1);
        archive2.setFileData(new Array(StoreTest.NUMBER_OF_FILES));
        let archive3 = index2.addArchive(0);
        archive3.setFileData(new Array(StoreTest.NUMBER_OF_FILES));
        for (let i = 0; (i < StoreTest.NUMBER_OF_FILES); (i++))
        {
          let fileData = archive.getFileData();
          let file = (fileData[i] = new FileData());
          file.setId(i);
          file.setNameHash(random.nextInt(Integer.MAX_VALUE));
        }
        for (let i = 0; (i < StoreTest.NUMBER_OF_FILES); (i++))
        {
          let fileData = archive2.getFileData();
          let file = (fileData[i] = new FileData());
          file.setId(i);
          file.setNameHash(random.nextInt(Integer.MAX_VALUE));
        }
        for (let i = 0; (i < StoreTest.NUMBER_OF_FILES); (i++))
        {
          let fileData = archive3.getFileData();
          let file = (fileData[i] = new FileData());
          file.setId(i);
          file.setNameHash(random.nextInt(Integer.MAX_VALUE));
        }
        store.save();
        {
          const store2 = new Store(root);
          try {
            store2.load();
            Assert.assertEquals(store, store2);
          }
          finally
          {
            store2.close();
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

