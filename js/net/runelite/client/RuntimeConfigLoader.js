import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { RuntimeConfig } from './RuntimeConfig.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Paths } from '../../../../tools/runtime/java/nio/file/Paths.js';
import { RuneLiteAPI } from '../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { RuntimeException } from '../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class RuntimeConfigLoader {
  okHttpClient;
  configFuture;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "OkHttpClient", ctor: () => OkHttpClient }],
  };

  constructor(okHttpClient) {
    (this.okHttpClient = okHttpClient);
    (this.configFuture = this.fetch());
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuntimeConfigLoader.__clinitDone) return;
    RuntimeConfigLoader.__clinitDone = true;
  }

  get_() {
    try {
      return this.configFuture.get_();
    }
    catch (__e)
    {
      RuntimeConfigLoader.log.error("error fetching runtime config", e);
      return null;
    }
  }

  tryGet() {
    try {
      return this.configFuture.get_(0, TimeUnit.SECONDS);
    }
    catch (__e)
    {
      return null;
    }
  }

  fetch() {
    let future = new CompletableFuture();
    let prop = System.getProperty("runelite.rtconf");
    if ((!Strings.isNullOrEmpty(prop)))
    {
      try {
        let strConf = new String(Files.readAllBytes(Paths.get_(prop)), StandardCharsets.UTF_8);
        let conf = RuneLiteAPI.GSON.fromJson(strConf, (RuntimeConfig).class);
        RuntimeConfigLoader.log.info("Using local runtime config: {}", conf);
        future.complete(conf);
        return future;
      }
      catch (e)
      {
        throw new RuntimeException("failed to load override runtime config", e);
      }
    }
    let request = new Request.Builder().url(RuneLiteProperties.getRuneLiteConfig()).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      future.completeExceptionally(e);
}
onResponse(call, response) {
      {
        const response = response;
        try {
          let config = RuneLiteAPI.GSON.fromJson(response.body().charStream(), (RuntimeConfig).class);
          future.complete(config);
        }
        catch (ex)
        {
          future.completeExceptionally(ex);
        }
        finally
        {
          response.close();
        }
      }
}
 })());
    return future;
  }

}

