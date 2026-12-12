import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { Properties } from '../../../../../tools/runtime/java/util/Properties.js';
import { Logger } from '../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Djb2Manager {
  static __f_logger_done = false;
  static get logger() {
    if (!Djb2Manager.__f_logger_done) { Djb2Manager.__f_logger_done = true; Djb2Manager.__f_logger = LoggerFactory.getLogger((Djb2Manager).class); }
    return Djb2Manager.__f_logger;
  }
  static set logger(v) { Djb2Manager.__f_logger = v; Djb2Manager.__f_logger_done = true; }
  hashes = new HashMap();

  static __clinitDone = false;
  static __clinit() {
    if (Djb2Manager.__clinitDone) return;
    Djb2Manager.__clinitDone = true;
  }

  load() {
    let properties = new Properties();
    properties.load((Djb2Manager).class.getResourceAsStream("/djb2.properties"));
    for (const key of properties.keySet())
    {
      let hash = Integer.parseInt(key);
      let value_ = properties.getProperty(key);
      this.hashes.put(hash, value_);
    }
    Djb2Manager.logger.info("Loaded {} djb2 hashes", this.hashes.size());
  }

  getName(hash) {
    return this.hashes.get_(hash);
  }

}

