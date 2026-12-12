import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { StructManager } from './StructManager.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { StructDefinition } from './definitions/StructDefinition.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class StructManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!StructManagerTest.__f_logger_done) { StructManagerTest.__f_logger_done = true; StructManagerTest.__f_logger = LoggerFactory.getLogger((StructManagerTest).class); }
    return StructManagerTest.__f_logger;
  }
  static set logger(v) { StructManagerTest.__f_logger = v; StructManagerTest.__f_logger_done = true; }
  gson = new GsonBuilder().setPrettyPrinting().create();
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (StructManagerTest.__clinitDone) return;
    StructManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let loader = new StructManager(store);
        loader.load();
        for (const struct of loader.getStructs().entrySet())
        {
          let def = struct.getValue();
          Files.asCharSink(new File(dumpDir, (struct.getKey() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(def));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    StructManagerTest.logger.info("Dumped {} structs to {}", count, dumpDir);
  }

}

