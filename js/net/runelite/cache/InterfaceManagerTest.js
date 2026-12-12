import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { InterfaceManager } from './InterfaceManager.js';
import { StoreLocation } from './StoreLocation.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class InterfaceManagerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!InterfaceManagerTest.__f_logger_done) { InterfaceManagerTest.__f_logger_done = true; InterfaceManagerTest.__f_logger = LoggerFactory.getLogger((InterfaceManagerTest).class); }
    return InterfaceManagerTest.__f_logger;
  }
  static set logger(v) { InterfaceManagerTest.__f_logger = v; InterfaceManagerTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (InterfaceManagerTest.__clinitDone) return;
    InterfaceManagerTest.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder();
    let javaDir = this.folder.newFolder();
    let store = new Store(StoreLocation.LOCATION);
    store.load();
    let dumper = new InterfaceManager(store);
    dumper.load();
    dumper.export_(dumpDir);
    dumper.java(javaDir);
    InterfaceManagerTest.logger.info("Dumped to {}, java {}", dumpDir, javaDir);
  }

}

