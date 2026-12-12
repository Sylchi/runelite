import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { NpcManager } from './NpcManager.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class NpcManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!NpcManagerTest.__f_logger_done) { NpcManagerTest.__f_logger_done = true; NpcManagerTest.__f_logger = LoggerFactory.getLogger((NpcManagerTest).class); }
    return NpcManagerTest.__f_logger;
  }
  static set logger(v) { NpcManagerTest.__f_logger = v; NpcManagerTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (NpcManagerTest.__clinitDone) return;
    NpcManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let javaDir = this.folder.newFolder();
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let dumper = new NpcManager(store);
        dumper.load();
        dumper.dump(dumpDir);
        dumper.java(javaDir);
      }
      finally
      {
        store.close();
      }
    }
    NpcManagerTest.logger.info("Dumped to {}, java {}", dumpDir, javaDir);
  }

}

