import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { SpriteManager } from './SpriteManager.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class SpriteManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!SpriteManagerTest.__f_logger_done) { SpriteManagerTest.__f_logger_done = true; SpriteManagerTest.__f_logger = LoggerFactory.getLogger((SpriteManagerTest).class); }
    return SpriteManagerTest.__f_logger;
  }
  static set logger(v) { SpriteManagerTest.__f_logger = v; SpriteManagerTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SpriteManagerTest.__clinitDone) return;
    SpriteManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let dumper = new SpriteManager(store);
        dumper.load();
        dumper.export_(dumpDir);
      }
      finally
      {
        store.close();
      }
    }
    SpriteManagerTest.logger.info("Dumped to {}", dumpDir);
  }

}

