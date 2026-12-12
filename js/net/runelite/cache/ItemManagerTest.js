import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ItemManager } from './ItemManager.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class ItemManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!ItemManagerTest.__f_logger_done) { ItemManagerTest.__f_logger_done = true; ItemManagerTest.__f_logger = LoggerFactory.getLogger((ItemManagerTest).class); }
    return ItemManagerTest.__f_logger;
  }
  static set logger(v) { ItemManagerTest.__f_logger = v; ItemManagerTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemManagerTest.__clinitDone) return;
    ItemManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let javaDir = this.folder.newFolder();
    let store = new Store(StoreLocation.LOCATION);
    store.load();
    let dumper = new ItemManager(store);
    dumper.load();
    dumper.export_(dumpDir);
    dumper.java(javaDir);
    ItemManagerTest.logger.info("Dumped to {}, java {}", dumpDir, javaDir);
  }

}

