import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { KitDefinition } from './definitions/KitDefinition.js';
import { KitLoader } from './definitions/loaders/KitLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class KitDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!KitDumperTest.__f_logger_done) { KitDumperTest.__f_logger_done = true; KitDumperTest.__f_logger = LoggerFactory.getLogger((KitDumperTest).class); }
    return KitDumperTest.__f_logger;
  }
  static set logger(v) { KitDumperTest.__f_logger = v; KitDumperTest.__f_logger_done = true; }
  gson = new GsonBuilder().setPrettyPrinting().create();
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (KitDumperTest.__clinitDone) return;
    KitDumperTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.CONFIGS);
        let archive = index.getArchive(ConfigType.IDENTKIT.getId());
        let loader = new KitLoader();
        let archiveData = storage.loadArchive(archive);
        let files = archive.getFiles(archiveData);
        for (const file of files.getFiles())
        {
          let b = file.getContents();
          let def = loader.load(file.getFileId(), b);
          Files.asCharSink(new File(dumpDir, (file.getFileId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(def));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    KitDumperTest.logger.info("Dumped {} kits to {}", count, dumpDir);
  }

}

