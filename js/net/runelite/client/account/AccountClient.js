import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { RuneLiteAPI } from '../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class AccountClient {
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
    if (AccountClient.__clinitDone) return;
    AccountClient.__clinitDone = true;
  }

  login(port) {
    let url = this.apiBase.newBuilder().addPathSegment("account").addPathSegment("login").addQueryParameter("port", Integer.toString(port)).build();
    AccountClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        let in_ = response.body().byteStream();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (OAuthResponse).class);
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

  logout() {
    let url = this.apiBase.newBuilder().addPathSegment("account").addPathSegment("logout").build();
    AccountClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    {
      const ignored = this.client.newCall(request).execute();
      try {
        AccountClient.log.debug("Sent logout request");
      }
      finally
      {
        ignored.close();
      }
    }
  }

  sessionCheck() {
    let url = this.apiBase.newBuilder().addPathSegment("account").addPathSegment("session-check").build();
    AccountClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().header(RuneLiteAPI.RUNELITE_AUTH, this.uuid.toString()).url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        return response.isSuccessful();
      }
      catch (ex)
      {
        AccountClient.log.debug("Unable to verify session", ex);
        return true;
      }
      finally
      {
        response.close();
      }
    }
  }

}

