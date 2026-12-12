import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class TitleDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!TitleDumper.__f_logger_done) { TitleDumper.__f_logger_done = true; TitleDumper.__f_logger = LoggerFactory.getLogger((TitleDumper).class); }
    return TitleDumper.__f_logger;
  }
  static set logger(v) { TitleDumper.__f_logger = v; TitleDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TitleDumper.__clinitDone) return;
    TitleDumper.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outFile = this.folder.newFile();
    {
      const store = new Store(base);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.BINARY);
        let archive = index.findArchiveByName("title.jpg");
        let contents = archive.decompress(storage.loadArchive(archive));
        Files.write(outFile.toPath(), contents);
      }
      finally
      {
        store.close();
      }
    }
    TitleDumper.logger.info("Dumped to {}", outFile);
  }

}

