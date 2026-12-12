import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ObjectManager } from './ObjectManager.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class ObjectManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!ObjectManagerTest.__f_logger_done) { ObjectManagerTest.__f_logger_done = true; ObjectManagerTest.__f_logger = LoggerFactory.getLogger((ObjectManagerTest).class); }
    return ObjectManagerTest.__f_logger;
  }
  static set logger(v) { ObjectManagerTest.__f_logger = v; ObjectManagerTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ObjectManagerTest.__clinitDone) return;
    ObjectManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let javaDir = this.folder.newFolder();
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let dumper = new ObjectManager(store);
        dumper.load();
        dumper.dump(dumpDir);
        dumper.java(javaDir);
      }
      finally
      {
        store.close();
      }
    }
    ObjectManagerTest.logger.info("Dumped to {}, java {}", dumpDir, javaDir);
  }

}

