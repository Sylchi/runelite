import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';

export class ItemClient {
  client;
  apiBase;
  apiBase;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "Gson" }],
  };

  constructor(client, apiBase, staticBase, gson) {
    (this.client = client);
    (this.apiBase = apiBase);
    (this.staticBase = staticBase);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemClient.__clinitDone) return;
    ItemClient.__clinitDone = true;
  }

  getPrices() {
    let urlBuilder = this.apiBase.newBuilder().addPathSegment("item").addPathSegment("prices.js");
    let url = urlBuilder.build();
    ItemClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          ItemClient.log.warn("Error looking up prices: {}", response);
          return null;
        }
        let in_ = response.body().byteStream();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (ItemPrice).class);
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

  getStats() {
    let urlBuilder = staticBase.newBuilder().addPathSegment("item").addPathSegment("stats.ids.min.json");
    let url = urlBuilder.build();
    ItemClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          ItemClient.log.warn("Error looking up item stats: {}", response);
          return null;
        }
        let in_ = response.body().byteStream();
        let typeToken = new TypeToken().getType();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), typeToken);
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

}

