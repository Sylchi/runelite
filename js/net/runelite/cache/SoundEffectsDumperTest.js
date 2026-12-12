import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { SoundEffectLoader } from './definitions/loaders/sound/SoundEffectLoader.js';
import { SoundEffectDefinition } from './definitions/sound/SoundEffectDefinition.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class SoundEffectsDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!SoundEffectsDumperTest.__f_logger_done) { SoundEffectsDumperTest.__f_logger_done = true; SoundEffectsDumperTest.__f_logger = LoggerFactory.getLogger((SoundEffectsDumperTest).class); }
    return SoundEffectsDumperTest.__f_logger;
  }
  static set logger(v) { SoundEffectsDumperTest.__f_logger = v; SoundEffectsDumperTest.__f_logger_done = true; }
  gson = new GsonBuilder().setPrettyPrinting().create();
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffectsDumperTest.__clinitDone) return;
    SoundEffectsDumperTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.SOUNDEFFECTS);
        for (const archive of index.getArchives())
        {
          let contents = archive.decompress(storage.loadArchive(archive));
          let soundEffectLoader = new SoundEffectLoader();
          let soundEffect = soundEffectLoader.load(contents);
          Files.asCharSink(new File(dumpDir, (archive.getArchiveId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(soundEffect));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    SoundEffectsDumperTest.logger.info("Dumped {} sound effects to {}", count, dumpDir);
  }

}

