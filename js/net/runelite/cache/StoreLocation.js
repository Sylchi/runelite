import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { CacheProperties } from './CacheProperties.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../tools/runtime/java/io/InputStream.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class StoreLocation {
  static __f_logger_done = false;
  static get logger() {
    if (!StoreLocation.__f_logger_done) { StoreLocation.__f_logger_done = true; StoreLocation.__f_logger = LoggerFactory.getLogger((StoreLocation).class); }
    return StoreLocation.__f_logger;
  }
  static set logger(v) { StoreLocation.__f_logger = v; StoreLocation.__f_logger_done = true; }
  static __f_NUM_INDEXES_done = false;
  static get NUM_INDEXES() {
    if (!StoreLocation.__f_NUM_INDEXES_done) { StoreLocation.__f_NUM_INDEXES_done = true; StoreLocation.__f_NUM_INDEXES = 16; }
    return StoreLocation.__f_NUM_INDEXES;
  }
  static set NUM_INDEXES(v) { StoreLocation.__f_NUM_INDEXES = v; StoreLocation.__f_NUM_INDEXES_done = true; }
  static __f_LOCATION;
  static get LOCATION() {
    StoreLocation.__clinit();
    return StoreLocation.__f_LOCATION;
  }
  static set LOCATION(v) { StoreLocation.__clinit(); StoreLocation.__f_LOCATION = v; }
  static __f_TMP;
  static get TMP() {
    StoreLocation.__clinit();
    return StoreLocation.__f_TMP;
  }
  static set TMP(v) { StoreLocation.__clinit(); StoreLocation.__f_TMP = v; }

  static __clinitDone = false;
  static __clinit() {
    if (StoreLocation.__clinitDone) return;
    StoreLocation.__clinitDone = true;
    let cacheTmpDir = System.getProperty("cache.tmpdir");
    if ((!Strings.isNullOrEmpty(cacheTmpDir)))
    {
      System.setProperty("java.io.tmpdir", cacheTmpDir);
      (StoreLocation.TMP = new File(cacheTmpDir));
    }
    try {
      (StoreLocation.LOCATION = StoreLocation.setupCacheDir());
    }
    catch (ex)
    {
      throw new RuntimeException(ex);
    }
  }

  static setupCacheDir() {
    StoreLocation.__clinit();
    let file = new File(System.getProperty("java.io.tmpdir"), ("cache-" + CacheProperties.getCacheVersion()));
    if (file.exists())
    {
      StoreLocation.logger.info("Using preexisting cache working directory {}", file);
      return file;
    }
    try {
      file.mkdir();
      let in_ = (StoreLocation).class.getResourceAsStream("/main_file_cache.dat2");
      Files.copy(in_, new File(file, "main_file_cache.dat2").toPath());
      (in_ = (StoreLocation).class.getResourceAsStream("/main_file_cache.idx255"));
      Files.copy(in_, new File(file, "main_file_cache.idx255").toPath());
      for (let i = 0; (i <= StoreLocation.NUM_INDEXES); (i++))
      {
        (in_ = (StoreLocation).class.getResourceAsStream(("/main_file_cache.idx" + i)));
        Files.copy(in_, new File(file, ("main_file_cache.idx" + i)).toPath());
      }
      StoreLocation.logger.info("Set up cache working directory to {}", file);
    }
    catch (ex)
    {
      file.delete_();
      throw ex;
    }
    return file;
  }

  static getTemporaryFolder() {
    StoreLocation.__clinit();
    return new (class extends TemporaryFolder { after() {
      if ((StoreLocation.TMP == null))
      {
        super.after();
      }
}
 })();
  }

}

