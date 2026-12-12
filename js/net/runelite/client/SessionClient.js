import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { HttpUrl } from '../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class SessionClient {
  client;
  sessionUrl;

  static __ctorParams = {
    2: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }],
  };

  constructor(client, sessionUrl) {
    (this.client = client);
    (this.sessionUrl = sessionUrl);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SessionClient.__clinitDone) return;
    SessionClient.__clinitDone = true;
  }

  ping(uuid, loggedIn) {
    let url = this.sessionUrl.newBuilder().addPathSegment("ping").addQueryParameter("session", uuid.toString()).addQueryParameter("logged-in", String.valueOf(loggedIn)).build();
    let request = new Request.Builder().post(RequestBody.create(null, new Int8Array(0))).url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          throw new IOException("Unsuccessful ping");
        }
      }
      finally
      {
        response.close();
      }
    }
  }

}

