import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { WorldMapManager } from './WorldMapManager.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { WorldMapDefinition } from './definitions/WorldMapDefinition.js';
import { WorldMapLoader } from './definitions/loaders/WorldMapLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class WorldMapDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!WorldMapDumperTest.__f_logger_done) { WorldMapDumperTest.__f_logger_done = true; WorldMapDumperTest.__f_logger = LoggerFactory.getLogger((WorldMapDumperTest).class); }
    return WorldMapDumperTest.__f_logger;
  }
  static set logger(v) { WorldMapDumperTest.__f_logger = v; WorldMapDumperTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapDumperTest.__clinitDone) return;
    WorldMapDumperTest.__clinitDone = true;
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
        let index = store.getIndex(IndexType.WORLDMAP);
        let archive = (index.isNamed() ? index.findArchiveByName("details") : index.getArchive(WorldMapManager.DETAILS_ID));
        let archiveData = storage.loadArchive(archive);
        let files = archive.getFiles(archiveData);
        for (const file of files.getFiles())
        {
          let loader = new WorldMapLoader();
          let def = loader.load(file.getContents(), file.getFileId());
          Files.asCharSink(new File(outDir, (file.getFileId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(def));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    WorldMapDumperTest.logger.info("Dumped {} world map data to {}", count, outDir);
  }

}

