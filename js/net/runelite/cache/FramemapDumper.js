import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { FramemapDefinition } from './definitions/FramemapDefinition.js';
import { FramemapLoader } from './definitions/loaders/FramemapLoader.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class FramemapDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!FramemapDumper.__f_logger_done) { FramemapDumper.__f_logger_done = true; FramemapDumper.__f_logger = LoggerFactory.getLogger((FramemapDumper).class); }
    return FramemapDumper.__f_logger;
  }
  static set logger(v) { FramemapDumper.__f_logger = v; FramemapDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FramemapDumper.__clinitDone) return;
    FramemapDumper.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(base);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.SKELETONS);
        for (const archive of index.getArchives())
        {
          let archiveData = storage.loadArchive(archive);
          let contents = archive.decompress(archiveData);
          let loader = new FramemapLoader();
          let framemap = loader.load(0, contents);
          Files.asCharSink(new File(outDir, (archive.getArchiveId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(framemap));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    FramemapDumper.logger.info("Dumped {} framemaps to {}", count, outDir);
  }

}

