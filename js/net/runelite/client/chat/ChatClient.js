import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { RuneLiteAPI } from '../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatClient {
  client;
  apiBase;
  gson;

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
    if (ChatClient.__clinitDone) return;
    ChatClient.__clinitDone = true;
  }

  submit(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'number') return this.submit$3(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.submit$3(...__args);
    }
  }

  submit$3(username, key, value_) {
    return this.submit(username, key, Map.of_("value", value_));
  }

  submit$3(username, key, value_) {
    let url = this.apiBase.newBuilder().addPathSegment("chat").addPathSegment("submit").addQueryParameter("player", username).addQueryParameter("key", key).build();
    let request = new Request.Builder().post(RequestBody.create(RuneLiteAPI.JSON, this.gson.toJson(value_))).url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        return response.isSuccessful();
      }
      finally
      {
        response.close();
      }
    }
  }

  get_(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.get_$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && __args[2] instanceof Class) return this.get_$3(...__args);
    }
  }

  get_$2(username, key) {
    let m = this.get_(username, key, (Map).class);
    return m.get_("value").doubleValue();
  }

  get_$3(username, key, clazz) {
    let url = this.apiBase.newBuilder().addPathSegment("chat").addPathSegment("get").addQueryParameter("player", username).addQueryParameter("key", key).build();
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if (((!response.isSuccessful()) || (response.body() == null)))
        {
          throw new IOException(("Unable to look up chat: " + url));
        }
        return this.gson.fromJson(new InputStreamReader(response.body().byteStream(), StandardCharsets.UTF_8), clazz);
      }
      finally
      {
        response.close();
      }
    }
  }

}

