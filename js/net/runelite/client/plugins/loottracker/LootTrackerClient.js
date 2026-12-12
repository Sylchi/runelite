import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { RuneLiteAPI } from '../../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { JSON } from '../../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';

export class LootTrackerClient {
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
    uuid: { type: "UUID", anns: ["Getter","Setter"] },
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
    if (LootTrackerClient.__clinitDone) return;
    LootTrackerClient.__clinitDone = true;
  }

  submit(lootRecords) {
    let future = new CompletableFuture();
    let url = this.apiBase.newBuilder().addPathSegment("loottracker").build();
    let requestBuilder = new Request.Builder();
    if ((this.uuid != null))
    {
      requestBuilder.header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString());
    }
    requestBuilder.post(RequestBody.create(JSON, this.gson.toJson(lootRecords))).url(url).build();
    this.client.newCall(requestBuilder.build()).enqueue(new (class extends Callback { onFailure(call, e) {
      LootTrackerClient.log.warn("unable to submit loot", e);
      future.completeExceptionally(e);
}
onResponse(call, response) {
      if (response.isSuccessful())
      {
        LootTrackerClient.log.debug("Submitted loot");
      }
      else
      {
        LootTrackerClient.log.warn("Error submitting loot: {} - {}", response.code(), response.message());
      }
      response.close();
      future.complete(null);
}
 })());
    return future;
  }

}

