import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { ModelLoader } from './definitions/loaders/ModelLoader.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class ModelDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!ModelDumperTest.__f_logger_done) { ModelDumperTest.__f_logger_done = true; ModelDumperTest.__f_logger = LoggerFactory.getLogger((ModelDumperTest).class); }
    return ModelDumperTest.__f_logger;
  }
  static set logger(v) { ModelDumperTest.__f_logger = v; ModelDumperTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ModelDumperTest.__clinitDone) return;
    ModelDumperTest.__clinitDone = true;
  }

  test() {
    let modelDir = this.folder.newFolder("models");
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.MODELS);
        for (const archive of index.getArchives())
        {
          let contents = archive.decompress(storage.loadArchive(archive));
          let loader = new ModelLoader();
          loader.load(archive.getArchiveId(), contents);
          Files.write(contents, new File(modelDir, (archive.getArchiveId() + ".model")));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    ModelDumperTest.logger.info("Dumped {} models to {}", count, modelDir);
  }

}

