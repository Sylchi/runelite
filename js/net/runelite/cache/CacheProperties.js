import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { StoreLocation } from './StoreLocation.js';
import { InputStream } from '../../../../tools/runtime/java/io/InputStream.js';
import { Properties } from '../../../../tools/runtime/java/util/Properties.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';

export class CacheProperties {
  static __clinitDone = false;
  static __clinit() {
    if (CacheProperties.__clinitDone) return;
    CacheProperties.__clinitDone = true;
  }

  static getProperties() {
    CacheProperties.__clinit();
    let properties = new Properties();
    let resourceAsStream = (StoreLocation).class.getResourceAsStream("/cache.properties");
    properties.load(resourceAsStream);
    return properties;
  }

  static getCacheVersion() {
    CacheProperties.__clinit();
    return Integer.parseInt(CacheProperties.getProperties().getProperty("cache.version"));
  }

}

