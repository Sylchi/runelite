import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpClient {
  client;
  apiBase;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }],
  };

  constructor(client, apiBase) {
    (this.client = client);
    (this.apiBase = apiBase);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpClient.__clinitDone) return;
    XpClient.__clinitDone = true;
  }

  update(username) {
    let url = this.apiBase.newBuilder().addPathSegment("xp").addPathSegment("update").addQueryParameter("username", username).build();
    let request = new Request.Builder().url(url).build();
    this.client.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      XpClient.log.warn("Error submitting xp track", e);
}
onResponse(call, response) {
      response.close();
      XpClient.log.debug("Submitted xp track for {}", username);
}
 })());
  }

}

