import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';

export class NpcInfoClient {
  client;
  staticBase;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    3: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "Gson" }],
  };

  constructor(client, staticBase, gson) {
    (this.client = client);
    (this.staticBase = staticBase);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcInfoClient.__clinitDone) return;
    NpcInfoClient.__clinitDone = true;
  }

  getNpcs() {
    let urlBuilder = this.staticBase.newBuilder().addPathSegment("npcs").addPathSegment("npcs.min.json");
    let url = urlBuilder.build();
    NpcInfoClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          throw new IOException(response.toString());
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

