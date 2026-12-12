import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { KeyProvider } from './KeyProvider.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Logger } from '../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { XteaKey } from './XteaKey.js';

export class XteaKeyManager {
  static __f_logger_done = false;
  static get logger() {
    if (!XteaKeyManager.__f_logger_done) { XteaKeyManager.__f_logger_done = true; XteaKeyManager.__f_logger = LoggerFactory.getLogger((XteaKeyManager).class); }
    return XteaKeyManager.__f_logger;
  }
  static set logger(v) { XteaKeyManager.__f_logger = v; XteaKeyManager.__f_logger_done = true; }
  keys = new HashMap();

  static __clinitDone = false;
  static __clinit() {
    if (XteaKeyManager.__clinitDone) return;
    XteaKeyManager.__clinitDone = true;
  }

  loadKeys(in_) {
    let k = new Gson().fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), new TypeToken().getType());
    for (const key of k)
    {
      this.keys.put(key.getRegion(), key.getKeys());
    }
    XteaKeyManager.logger.info("Loaded {} keys", this.keys.size());
  }

  getKey(region) {
    return this.keys.get_(region);
  }

}

