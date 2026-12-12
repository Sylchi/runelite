import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DiskStorage } from './DiskStorage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { StoreLocation } from '../../StoreLocation.js';
import { Archive } from '../Archive.js';
import { Container } from '../Container.js';
import { Index } from '../Index.js';
import { Store } from '../Store.js';
import { FileData } from '../../index/FileData.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertArrayEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';

export class DiskStorageTest {
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (DiskStorageTest.__clinitDone) return;
    DiskStorageTest.__clinitDone = true;
  }

  testSaveArchive() {
    let file = this.folder.newFolder();
    let storage = new DiskStorage(file);
    let archive;
    let archive2;
    {
      const store = new Store(storage);
      try {
        let index = store.addIndex(0);
        (archive = index.addArchive(0));
        (archive2 = index.addArchive(1));
        let fileData = new Array(1);
        archive.setFileData(fileData);
        (fileData[0] = new FileData());
        let fileData2 = new Array(1);
        archive2.setFileData(fileData2);
        (fileData2[0] = new FileData());
        let data = __getBytes("test");
        let container = new Container(archive.getCompression(), (-1));
        container.compress(data, null);
        let compressedData = container.data;
        archive.setCrc(container.crc);
        storage.saveArchive(archive, compressedData);
        (container = new Container(archive.getCompression(), 42));
        container.compress(data, null);
        (compressedData = container.data);
        archive2.setRevision(42);
        archive2.setCrc(container.crc);
        storage.saveArchive(archive2, compressedData);
        store.save();
      }
      finally
      {
        store.close();
      }
    }
    (storage = new DiskStorage(file));
    {
      const store = new Store(storage);
      try {
        store.load();
        let index = store.findIndex(0);
        let archive2_1 = index.getArchive(0);
        let archive2_2 = index.getArchive(1);
        let comprsesedData = storage.loadArchive(archive2_1);
        let data = archive2_1.decompress(comprsesedData);
        assertArrayEquals(__getBytes("test"), data);
        assertEquals(archive.getCrc(), archive2_1.getCrc());
        assertEquals(archive.getRevision(), archive2_1.getRevision());
        (comprsesedData = storage.loadArchive(archive2_2));
        (data = archive2_2.decompress(comprsesedData));
        assertArrayEquals(__getBytes("test"), data);
        assertEquals(archive2.getCrc(), archive2_2.getCrc());
        assertEquals(archive2.getRevision(), archive2_2.getRevision());
      }
      finally
      {
        store.close();
      }
    }
  }

}

