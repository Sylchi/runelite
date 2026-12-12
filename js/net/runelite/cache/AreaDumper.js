import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { AreaManager } from './AreaManager.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { AreaDefinition } from './definitions/AreaDefinition.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class AreaDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!AreaDumper.__f_logger_done) { AreaDumper.__f_logger_done = true; AreaDumper.__f_logger = LoggerFactory.getLogger((AreaDumper).class); }
    return AreaDumper.__f_logger;
  }
  static set logger(v) { AreaDumper.__f_logger = v; AreaDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (AreaDumper.__clinitDone) return;
    AreaDumper.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(base);
      try {
        store.load();
        let areaManager = new AreaManager(store);
        areaManager.load();
        for (const area of areaManager.getAreas())
        {
          Files.asCharSink(new File(outDir, (area.id + ".json")), Charset.defaultCharset()).write(this.gson.toJson(area));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    AreaDumper.logger.info("Dumped {} areas to {}", count, outDir);
  }

}

