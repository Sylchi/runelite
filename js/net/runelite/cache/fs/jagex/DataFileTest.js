import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CompressionType } from './CompressionType.js';
import { DataFile } from './DataFile.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { StoreLocation } from '../../StoreLocation.js';
import { Container } from '../Container.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DataFileWriteResult } from './DataFileWriteResult.js';

export class DataFileTest {
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (DataFileTest.__clinitDone) return;
    DataFileTest.__clinitDone = true;
  }

  test1() {
    let file = this.folder.newFile();
    let df = new DataFile(file);
    let container = new Container(CompressionType.NONE, 0);
    container.compress(__getBytes("test"), null);
    let compressedData = container.data;
    let res = df.write(42, 3, compressedData);
    (compressedData = df.read(42, 3, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, null);
    let buf = res2.data;
    let str = new String(buf);
    Assert.assertEquals("test", str);
  }

  test2() {
    let b = new Int8Array(1024);
    for (let i = 0; (i < 1024); (i++))
    {
      (b[i] = (((i) << 24) >> 24));
    }
    let file = this.folder.newFile();
    let df = new DataFile(file);
    let container = new Container(CompressionType.BZ2, 42);
    container.compress(b, null);
    let compressedData = container.data;
    let res = df.write(42, 131071, compressedData);
    (compressedData = df.read(42, 131071, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, null);
    let buf = res2.data;
    Assert.assertArrayEquals(b, buf);
  }

  testGZipCompression() {
    let df = new DataFile(this.folder.newFile());
    let container = new Container(CompressionType.GZ, 0);
    container.compress(__getBytes("test"), null);
    let compressedData = container.data;
    let res = df.write(41, 4, compressedData);
    (compressedData = df.read(41, 4, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, null);
    let buf = res2.data;
    let str = new String(buf);
    Assert.assertEquals("test", str);
  }

  testBZip2Compression() {
    let df = new DataFile(this.folder.newFile());
    let container = new Container(CompressionType.BZ2, 5);
    container.compress(__getBytes("test"), null);
    let compressedData = container.data;
    let res = df.write(41, 4, compressedData);
    (compressedData = df.read(41, 4, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, null);
    let buf = res2.data;
    let str = new String(buf);
    Assert.assertEquals("test", str);
  }

  testEnc() {
    let file = this.folder.newFile();
    let keys = [4, 8, 15, 16];
    let df = new DataFile(file);
    let container = new Container(CompressionType.NONE, 42);
    container.compress(__getBytes("testtesttesttest1"), keys);
    let compressedData = container.data;
    let res = df.write(42, 3, compressedData);
    (compressedData = df.read(42, 3, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, keys);
    let buf = res2.data;
    let str = new String(buf);
    Assert.assertEquals("testtesttesttest1", str);
    Assert.assertEquals(42, res2.revision);
  }

  testEncGz() {
    let file = this.folder.newFile();
    let keys = [4, 8, 15, 16];
    let df = new DataFile(file);
    let container = new Container(CompressionType.GZ, 42);
    container.compress(__getBytes("testtesttesttest1"), keys);
    let compressedData = container.data;
    let res = df.write(42, 3, compressedData);
    (compressedData = df.read(42, 3, res.sector, res.compressedLength));
    let res2 = Container.decompress(compressedData, keys);
    let buf = res2.data;
    let str = new String(buf);
    Assert.assertEquals("testtesttesttest1", str);
    Assert.assertEquals(42, res2.revision);
  }

}

