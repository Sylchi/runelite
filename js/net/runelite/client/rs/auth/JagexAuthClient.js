import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Account } from './Account.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class JagexAuthClient {
  client;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }],
  };

  constructor(client, gson) {
    (this.client = client);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (JagexAuthClient.__clinitDone) return;
    JagexAuthClient.__clinitDone = true;
  }

  getSessionId(idToken) {
    let bodym = new HashMap();
    bodym.put("idToken", idToken);
    {
      const res = this.client.newCall(new Request.Builder().url("https://auth.jagex.com/game-session/v1/sessions").post(RequestBody.create(MediaType.get_("application/json"), this.gson.toJson(bodym))).build()).execute();
      try {
        if ((!res.isSuccessful()))
        {
          throw new IOException(("unable to get session: " + res.message()));
        }
        let in_ = res.body().byteStream();
        let resm = this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (Map).class);
        return resm.get_("sessionId");
      }
      finally
      {
        res.close();
      }
    }
  }

  getAccounts(sessionId) {
    {
      const res = this.client.newCall(new Request.Builder().url("https://auth.jagex.com/game-session/v1/accounts").header("Authorization", ("Bearer " + sessionId)).header("Accept", "application/json").get_().build()).execute();
      try {
        if ((!res.isSuccessful()))
        {
          throw new IOException(("unable to get accounts: " + res.message()));
        }
        let in_ = res.body().byteStream();
        return this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (Account).class);
      }
      finally
      {
        res.close();
      }
    }
  }

}

