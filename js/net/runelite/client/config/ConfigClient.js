import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { RuneLiteAPI } from '../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ConfigClient {
  client;
  apiBase;
  gson;
  uuid;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    uuid: { type: "UUID", anns: ["Setter"] },
  };

  static __ctorParams = {
    3: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "Gson" }],
  };

  constructor(client, apiBase, gson) {
    (this.client = client);
    (this.apiBase = apiBase);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigClient.__clinitDone) return;
    ConfigClient.__clinitDone = true;
  }

  profiles() {
    let url = this.apiBase.newBuilder().addPathSegment("config").addPathSegment("v3").addPathSegment("list").build();
    ConfigClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          ConfigClient.log.error("non-successful response loading profiles: {}", response.code());
          return null;
        }
        let in_ = response.body().byteStream();
        let type = new TypeToken().getType();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), type);
      }
      catch (ex)
      {
        throw new IOException(ex);
      }
      finally
      {
        response.close();
      }
    }
  }

  get_(profile) {
    let url = this.apiBase.newBuilder().addPathSegment("config").addPathSegment("v3").addPathSegment(Long.toString(profile)).build();
    ConfigClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        let in_ = response.body().byteStream();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (Configuration).class);
      }
      catch (ex)
      {
        throw new IOException(ex);
      }
      finally
      {
        response.close();
      }
    }
  }

  patch(patch, profile) {
    let url = this.apiBase.newBuilder().addPathSegment("config").addPathSegment("v3").addPathSegment(Long.toString(profile)).build();
    ConfigClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().patch(RequestBody.create(RuneLiteAPI.JSON, this.gson.toJson(patch))).header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    let future = new CompletableFuture();
    this.client.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      ConfigClient.log.warn("Unable to synchronize configuration item", e);
      future.completeExceptionally(e);
}
onResponse(call, response) {
      {
        const response = response;
        try {
          if ((response.code() != 200))
          {
            let body = "bad response";
            try {
              (body = response.body().string());
            }
            catch (ignored)
            {
            }
            ConfigClient.log.warn("failed to synchronize some of {}/{} configuration values: {}", patch.getEdit().size(), patch.getUnset().size(), body);
            future.complete(null);
          }
          else
          {
            ConfigClient.log.debug("Synchronized {}/{} configuration values", patch.getEdit().size(), patch.getUnset().size());
            future.complete(this.gson.fromJson(new InputStreamReader(response.body().byteStream(), StandardCharsets.UTF_8), (ConfigPatchResult).class));
          }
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

  delete_(profile) {
    let url = this.apiBase.newBuilder().addPathSegment("config").addPathSegment("v3").addPathSegment(Long.toString(profile)).build();
    ConfigClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().delete_().header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    this.client.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      ConfigClient.log.warn("error deleting profile {}", profile, e);
}
onResponse(call, response) {
      ConfigClient.log.debug("deleted profile {}", profile);
      response.close();
}
 })());
  }

  rename(profile, name) {
    let url = this.apiBase.newBuilder().addPathSegment("config").addPathSegment("v3").addPathSegment(Long.toString(profile)).addPathSegment("name").build();
    ConfigClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().post(RequestBody.create(null, name)).header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    this.client.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      ConfigClient.log.warn("error renaming profile {}", profile, e);
}
onResponse(call, response) {
      if ((!response.isSuccessful()))
      {
        ConfigClient.log.debug("unable to rename profile {} to {}", profile, name);
      }
      else
      {
        ConfigClient.log.debug("renamed profile {} to {}", profile, name);
      }
      response.close();
}
 })());
  }

}

